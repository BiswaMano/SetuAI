// workspace.jsx — the main agentic workspace artboard
// Query composer → router decision graph → streamed answer with citations →
// agent thought stream + consent strip.

function Workspace({ role, setRole, preset, showReasoning = true }) {
  const [query, setQuery]   = React.useState(window.SAMPLE_QUERY);
  const [phase, setPhase]   = React.useState('idle');   // idle | route | retrieve | guard | stream | done
  const [step, setStep]     = React.useState(0);
  const [streamN, setStreamN]= React.useState(0);
  const [consent, setConsent] = React.useState(true);

  // preset injection from Tweaks
  React.useEffect(() => {
    if (preset && preset.text) setQuery(preset.text);
  }, [preset]);

  // simple state machine for the demo run
  const stages = [
    { id: 'parse',     ttl: 'Parse intent + extract entities',     sub: 'NER · ABHA + name' },
    { id: 'consent',   ttl: 'Verify consent artefact (HIE-CM)',    sub: 'CM gateway · ABDM' },
    { id: 'route',     ttl: 'Route to source indices',             sub: 'router-v4 · 5 candidates' },
    { id: 'retrieve',  ttl: 'Retrieve & rank (FHIR + HIS + Rx)',   sub: 'k=24 · rerank top-8' },
    { id: 'guard',     ttl: 'PII guardrail · purpose check',       sub: 'DPDP §8 · purpose=clinical' },
    { id: 'compose',   ttl: 'Compose grounded answer',             sub: 'claude · streaming' },
  ];

  const runQuery = () => {
    setPhase('route'); setStep(0); setStreamN(0);
  };

  // advance through stages, then stream tokens
  React.useEffect(() => {
    if (phase === 'idle' || phase === 'done') return;
    if (step < stages.length) {
      const t = setTimeout(() => setStep(step + 1), 480);
      return () => clearTimeout(t);
    }
    setPhase('stream');
  }, [phase, step]);

  React.useEffect(() => {
    if (phase !== 'stream') return;
    if (streamN >= STREAM_TOKENS) { setPhase('done'); return;}
    const t = setTimeout(() => setStreamN(streamN + 1), 35);
    return () => clearTimeout(t);
  }, [phase, streamN]);

  const STREAM_TOKENS = 100;
  const fullyStreamed = phase === 'done';
  const streaming     = phase === 'stream';
  const showAnswer    = phase === 'stream' || phase === 'done';

  return (
    <div className="ab">
      <Rail active="workspace" role={role} setRole={setRole} />
      <div className="main">
        <TopBar
          crumbs={['Setu AI', 'Workspace', 'Patient query']}
          env="PROD · mum-1"
          status={{ dot: 'g', text: 'Router healthy · p50 312ms' }}
        />
        <div className="ws-body">
          <div className="ws-main">
            <Composer
              value={query}
              onChange={setQuery}
              onRun={runQuery}
              phase={phase}
            />

            <ConsentStrip consent={consent} setConsent={setConsent} />

            {phase === 'idle' && <EmptyState onRun={runQuery} />}

            {phase !== 'idle' && (
              <RouterTrace stages={stages} step={step} phase={phase} />
            )}

            {showAnswer && (
              <AnswerCard streamN={streamN} totalTokens={STREAM_TOKENS} done={fullyStreamed} streaming={streaming} consent={consent}/>
            )}
          </div>

          {showReasoning && (
            <div className="ws-side">
              <DecisionGraph phase={phase} step={step} />
              <ThoughtStream phase={phase} step={step} streamN={streamN}/>
              <GuardrailCard />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── composer ────────────────────────────────────────────────────────
function Composer({ value, onChange, onRun, phase }) {
  const running = phase !== 'idle' && phase !== 'done';
  return (
    <div className="composer">
      <div className="row">
        <div className="icn">M</div>
        <div className="field">
          <textarea
            value={value}
            onChange={e=>onChange(e.target.value)}
            placeholder="Ask anything about a patient, claim, network capacity, or clinical guideline…"
          />
          <div className="meta">
            <span className="chip"><span className="dot"></span>scope: my patients</span>
            <span className="chip navy">purpose: clinical decision</span>
            <span className="chip green">consent: granted</span>
            <span className="kbd">⌘ + ↵</span>
            <button className="btn primary send" onClick={onRun} disabled={running}>
              {Ic.send}{running ? 'Routing…' : 'Run query'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConsentStrip({ consent, setConsent }) {
  return (
    <div className="consent">
      <div className={`ic ${consent ? '' : 'warn'}`}>{consent ? Ic.check : Ic.warn}</div>
      <div className="bd">
        <div className="a">
          {consent
            ? 'ABDM Consent Artefact CM-892341 · valid for clinical purpose'
            : 'Consent revoked — answers will exclude FHIR identifiers and prescriptions'}
        </div>
        <div className="b">
          patient=14-3344-2902-1180 · scope=Encounter,MedicationRequest,Observation · expires 06-Jun-2026 · CM=NDHM-CM-PROD
        </div>
      </div>
      <button
        className={`switch ${consent ? '' : 'off'}`}
        onClick={()=>setConsent(!consent)}
        title="Toggle data principal consent"
      ></button>
    </div>
  );
}

function EmptyState({ onRun }) {
  return (
    <div className="card" style={{ flex: 1 }}>
      <div className="bd" style={{ padding: '34px 28px' }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--mute)' }}>READY · ROUTER IDLE</div>
        <div style={{ fontSize: 22, fontWeight: 600, margin: '6px 0 8px', maxWidth: 480 }}>
          Ask Setu — it routes through your hospitals, EHRs, claims and guidelines.
        </div>
        <p className="muted" style={{ maxWidth: 540, fontSize: 13 }}>
          Every query is consent-checked against ABDM, scoped to your role,
          and every claim in the answer is grounded in a citation from a registered source.
        </p>
        <button className="btn primary" onClick={onRun} style={{ marginTop: 14 }}>{Ic.send}Run sample query</button>
      </div>
    </div>
  );
}

// ─── router trace (top-line stages) ─────────────────────────────────
function RouterTrace({ stages, step, phase }) {
  return (
    <div className="card">
      <div className="hd">
        <div className="ttl">Agent trace</div>
        <div className="sub mono">query-q.4f81a · {phase}</div>
        <div className="actions">
          <span className="chip mono">trace_id 4f81a‑2902</span>
        </div>
      </div>
      <div className="router">
        {stages.map((s, i) => {
          const state = i < step ? 'done' : i === step ? 'active' : 'pending';
          return (
            <div key={s.id} className={`stage ${state}`}>
              <span className="b"></span>
              <span className="ttl">{s.ttl}</span>
              <span className="sub">{s.sub}{state==='done' && ' · ✓ ' + (40 + i*22) + 'ms'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── answer card with streamed body + citations ──────────────────────
function AnswerCard({ streamN, totalTokens, done, streaming, consent }) {
  // We render the static content, then mask it by % to simulate streaming.
  const pct = Math.min(1, streamN / totalTokens);
  return (
    <div className="answer">
      <div className="ahd">
        <span className="sdot g"></span>
        <span className="ttl">Treatment & drug history · Aarav Sharma</span>
        <span className="meta">grounded in 7 sources · {done ? '1.84s' : 'streaming…'}</span>
        <div style={{ marginLeft: 'auto' }}>
          <button className="btn sm">Export FHIR</button>
        </div>
      </div>
      <div className="bd" style={{ position: 'relative' }}>
        <div style={{ filter: pct < 0.05 ? 'blur(3px)' : 'none', transition: 'filter 0.2s' }}>
          <p>
            <b>Aarav Sharma</b>, 54M, ABHA <span className="mono">14‑3344‑2902‑1180</span>,
            primary care at <b>Apollo Andheri</b>. Active diagnoses: T2DM (E11.9),
            hypertension (I10), dyslipidemia (E78.5)<span className="cite">1</span>.
            Two cardiac encounters at Lilavati in the last 18 months
            <span className="cite">2</span>.
          </p>

          <h4>Active prescriptions (last refilled · adherence)</h4>
          <table className="med">
            <thead><tr><th>Drug</th><th>Dose · route</th><th>Started</th><th>Adherence</th></tr></thead>
            <tbody>
              <tr><td>Metformin SR</td><td className="mono">1000 mg · PO BD</td><td className="mono">04‑Mar‑2023</td><td><span className="chip green">94%</span></td></tr>
              <tr><td>Telmisartan + Amlodipine</td><td className="mono">40/5 mg · OD</td><td className="mono">11‑Aug‑2023</td><td><span className="chip green">88%</span></td></tr>
              <tr><td>Atorvastatin</td><td className="mono">20 mg · HS</td><td className="mono">11‑Aug‑2023</td><td><span className="chip amber">61%</span></td></tr>
              <tr><td>Empagliflozin</td><td className="mono">10 mg · OD</td><td className="mono">02‑Feb‑2026</td><td><span className="chip green">100%</span></td></tr>
            </tbody>
          </table>

          <h4>Recent treatments</h4>
          <ul>
            <li>NSTEMI Jul‑2024, treated medically; LVEF 48% on echo<span className="cite">3</span>.</li>
            <li>Coronary angiography Aug‑2024 — 70% LAD stenosis, deferred PCI<span className="cite">4</span>.</li>
            <li>Outpatient cardiac rehab × 12 sessions, completed Dec‑2024<span className="cite">5</span>.</li>
          </ul>

          <h4>Flags</h4>
          <ul>
            <li><span className="tag red">interaction</span> Atorvastatin + Clarithromycin (last Rx 12‑Apr‑2026) — increased myopathy risk; consider azithromycin per ICMR 2024<span className="cite">6</span>.</li>
            <li><span className="tag saffron">adherence</span> Statin adherence trending down — last refill skipped 19 days.</li>
            <li><span className="tag navy">coverage</span> PMJAY active; HbA1c due 14 days (last 8.2%, 09‑Feb‑2026)<span className="cite">7</span>.</li>
          </ul>

          {!consent && (
            <div style={{
              marginTop: 10, padding: '10px 12px',
              background: 'var(--red-soft)', border: '1px solid #E0B6AD',
              borderRadius: 8, color: 'var(--red)', fontSize: 12,
            }}>
              ⚠ Consent revoked mid-session. ABHA identifiers and prescriptions
              above would be redacted in a real session. Showing for design preview only.
            </div>
          )}
        </div>

        {streaming && (
          <div style={{ marginTop: 8, color: 'var(--mute)', fontFamily: 'var(--mono)', fontSize: 10.5 }}>
            ▸ streaming token {streamN}/{totalTokens} · top-p 0.4 · temp 0.2 <span className="tstream" style={{ display:'inline-block', padding: 0, background: 'transparent' }}><span className="cursor"/></span>
          </div>
        )}
      </div>
      {done && <Citations />}
    </div>
  );
}

function Citations() {
  const cites = [
    { n: 1, src: 'FHIR R4 · Condition', ttl: 'Patient/14-3344… · conditions bundle (3 active)' },
    { n: 2, src: 'Lilavati HIS · encounters', ttl: 'Encounter 2024-07-14 NSTEMI · Encounter 2024-08-02 angiography' },
    { n: 3, src: 'FHIR · Observation', ttl: 'Echocardiogram report · LVEF 48% · 2024-07-15' },
    { n: 4, src: 'Lilavati cathlab · PDF', ttl: 'Cath report 02-Aug-2024 · LAD 70%, LCX 30%, RCA clean' },
    { n: 5, src: 'Apollo OPD · note', ttl: 'Cardiac rehab discharge summary · 22-Dec-2024' },
    { n: 6, src: 'ICMR formulary · 2024', ttl: 'CYP3A4 macrolide interactions · §4.2 statin co-prescription' },
    { n: 7, src: 'PMJAY · TMS', ttl: 'Beneficiary 14-3344… active · Pkg 9.1 cardiology · valid 2027' },
  ];
  return (
    <div className="cites">
      <div className="lbl">7 grounded sources</div>
      <div className="grid">
        {cites.map(c => (
          <div className="cite-card" key={c.n}>
            <div className="n">{c.n}</div>
            <div>
              <div className="src">{c.src}</div>
              <div className="ttl">{c.ttl}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── decision graph ──────────────────────────────────────────────────
function DecisionGraph({ phase, step }) {
  // populated once the router stage has run (step >= 3)
  const ready = step >= 3 || phase === 'stream' || phase === 'done';
  const sources = [
    { nm: 'FHIR R4 · EHR (ABDM)',     conf: 0.94, pick: true,  why: 'patient identifier match + recency'},
    { nm: 'Lilavati HIS · encounters', conf: 0.88, pick: true,  why: 'encounter + medication overlap'},
    { nm: 'Drug Formulary · ICMR',    conf: 0.76, pick: true,  why: 'interaction lookup required'},
    { nm: 'PMJAY · TMS claims',       conf: 0.58, pick: true,  why: 'coverage flag in intent'},
    { nm: 'Public · IDSP bulletins',  conf: 0.11, pick: false, why: 'no epidemiological intent'},
  ];
  return (
    <div className="card">
      <div className="hd">
        <div className="ttl">Router decision · top-k</div>
        <div className="sub mono">router-v4</div>
      </div>
      <div className="dgraph">
        {!ready && (
          <div className="muted mono" style={{ fontSize: 11, padding: '14px 0' }}>
            ▸ awaiting router stage…
          </div>
        )}
        {ready && sources.map((s, i) => (
          <div key={i} className={`node ${s.pick ? 'pick' : ''}`}>
            <div className="top">
              <span className={`sdot ${s.pick ? 'g' : 'm'}`}></span>
              <span className="nm">{s.nm}</span>
              <span className="conf">{s.conf.toFixed(2)}</span>
            </div>
            <div className="meter"><i style={{ width: `${s.conf*100}%`, background: s.pick ? 'var(--green)' : 'var(--mute-2)' }}/></div>
            <div className="muted" style={{ fontSize: 10.5, marginTop: 5, fontFamily: 'var(--mono)' }}>↳ {s.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── thought stream ──────────────────────────────────────────────────
function ThoughtStream({ phase, step, streamN }) {
  // build a list of log lines based on current state
  const baseLines = [
    { t: '00.000', k: 'sys',  m: 'router_v4 ▸ session sess_4f81a · role=clinician · scope=my_patients' },
    { t: '00.041', k: 'thk',  m: 'extract entities → patient.name="Aarav Sharma", patient.abha="14-3344-2902-1180", intent=history+drug_interaction' },
    { t: '00.087', k: 'tool', m: 'abdm.consent.lookup(abha=14-3344-2902-1180) → CM-892341 ✓ scope satisfies request' },
    { t: '00.142', k: 'thk',  m: 'plan: parallel pull FHIR/Encounter, FHIR/MedicationRequest, HIS.Lilavati, Formulary' },
    { t: '00.198', k: 'tool', m: 'fhir.search(patient=14-3344, _include=[Condition,MedicationRequest,Observation]) → 38 resources' },
    { t: '00.231', k: 'tool', m: 'his.lilavati.encounters(patient_match) → 4 encounters · 2 of cardiac relevance' },
    { t: '00.276', k: 'tool', m: 'formulary.interactions([Atorvastatin, Clarithromycin]) → severity=major · evidence=high' },
    { t: '00.310', k: 'guard',m: 'pii_guard: redacting raw aadhaar mention in HIS note #2 → tokenised ⟨IDX:a92⟩' },
    { t: '00.342', k: 'guard',m: 'purpose_check(clinical): allow MedicationRequest disclosure (DPDP §8.3(a))' },
    { t: '00.388', k: 'thk',  m: 'rerank top-8 chunks by query relevance · 7 retained ≥0.62' },
    { t: '00.421', k: 'ok',   m: 'compose → grounded answer · 7 citations · streaming…' },
  ];
  // gating: only show lines up to current phase progress
  let cutoff = 0;
  if (phase === 'route' || phase === 'retrieve') cutoff = Math.min(step + 2, 6);
  else if (phase === 'guard') cutoff = 9;
  else if (phase === 'stream') cutoff = 10 + Math.floor(streamN/50);
  else if (phase === 'done') cutoff = baseLines.length;

  const shown = baseLines.slice(0, cutoff);

  return (
    <div className="card">
      <div className="hd">
        <div className="ttl">Chain-of-thought</div>
        <div className="sub mono">live · trace 4f81a</div>
        <div className="actions"><button className="btn sm ghost">Copy</button></div>
      </div>
      <div className="bd" style={{ padding: 10 }}>
        <div className="tstream">
          {shown.map((l, i) => (
            <div key={i} className={`ln ${l.k}`}>
              <span className="t">{l.t}</span>
              <span>{l.m}</span>
            </div>
          ))}
          {(phase !== 'idle' && phase !== 'done') && (
            <div className="ln"><span className="t"> </span><span className="cursor"/></div>
          )}
        </div>
      </div>
    </div>
  );
}

function GuardrailCard() {
  return (
    <div className="card">
      <div className="hd">
        <div className="ttl">Guardrails this run</div>
        <div className="sub mono">3 events</div>
      </div>
      <div className="bd" style={{ display:'flex', flexDirection:'column', gap: 8, padding: 12 }}>
        <div style={{ display:'flex', gap: 10, alignItems:'flex-start' }}>
          <span className="tag red">PII</span>
          <div style={{ fontSize: 11.5, lineHeight: 1.5 }}>
            Aadhaar number found in HIS free-text note · tokenised before retrieval
            <div className="muted mono" style={{fontSize:10.5}}>↳ ⟨IDX:a92⟩ · reversible by DPO only</div>
          </div>
        </div>
        <div style={{ display:'flex', gap: 10, alignItems:'flex-start' }}>
          <span className="tag navy">PURPOSE</span>
          <div style={{ fontSize: 11.5, lineHeight: 1.5 }}>
            Purpose check passed · clinical decision support (DPDP §8.3)
          </div>
        </div>
        <div style={{ display:'flex', gap: 10, alignItems:'flex-start' }}>
          <span className="tag saffron">JURISDICTION</span>
          <div style={{ fontSize: 11.5, lineHeight: 1.5 }}>
            All retrieval served from <span className="mono">ap-south-1</span> · no cross-border egress
          </div>
        </div>
      </div>
    </div>
  );
}

window.Workspace = Workspace;

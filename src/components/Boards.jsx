import { Rail, TopBar } from './Shared';

// ── Sources ──────────────────────────────────────────────────────────────────
export function SourcesBoard({ role, setRole }) {
  const sources = [
    { c: 'navy',    in: 'EHR', nm: 'ABDM · HIE-CM (FHIR R4)', sub: 'gateway.abdm.gov.in',   status: 'g', records: '847,210',   latency: 'p50 312 ms', sync: 'live · 2s ago',  auth: 'PKCE + mTLS',             schema: 'FHIR R4',         region: 'ap-south-1' },
    { c: 'saffron', in: 'HIS', nm: 'Apollo Andheri · HIS',    sub: 'apollo-mum-his-01',     status: 'g', records: '1,204,901', latency: 'p50 144 ms', sync: 'cdc · 12s',      auth: 'OAuth2 client_creds',     schema: 'HL7v2 → FHIR',    region: 'ap-south-1' },
    { c: 'saffron', in: 'HIS', nm: 'Lilavati · HIS',          sub: 'lilavati-his-prod',     status: 'g', records: '612,440',   latency: 'p50 188 ms', sync: 'cdc · 4s',       auth: 'OAuth2 client_creds',     schema: 'HL7v2 → FHIR',    region: 'ap-south-1' },
    { c: 'saffron', in: 'LIS', nm: 'Metropolis · LIS',        sub: 'lis.metropolis.in',     status: 'g', records: '288,114',   latency: 'p50 96 ms',  sync: 'webhook',        auth: 'API key (rotated 14d)',   schema: 'LOINC',           region: 'ap-south-1' },
    { c: 'saffron', in: 'PAC', nm: 'Vue PACS · imaging',      sub: 'pacs-mum-01.local',     status: 'a', records: '48,022',    latency: 'p50 612 ms', sync: 'lag 4m 12s',     auth: 'DICOMweb',               schema: 'DICOM + meta',    region: 'ap-south-1' },
    { c: 'green',   in: 'CL',  nm: 'PMJAY · TMS claims',      sub: 'tms.pmjay.gov.in',      status: 'g', records: '94,310',    latency: 'p50 220 ms', sync: 'hourly',         auth: 'mTLS + Aadhaar Vault',   schema: 'PMJAY v3.2',      region: 'ap-south-1' },
    { c: 'green',   in: 'CL',  nm: 'Bajaj Allianz · TPA',     sub: 'bajajallianz-tpa-api',  status: 'g', records: '31,209',    latency: 'p50 196 ms', sync: 'hourly',         auth: 'OAuth2',                 schema: 'IRDAI claim',     region: 'ap-south-1' },
    { c: 'green',   in: 'CL',  nm: 'Star Health · TPA',       sub: 'starhealth-tpa-api',    status: 'a', records: '24,981',    latency: 'p50 304 ms', sync: 'lag 22m',        auth: 'OAuth2',                 schema: 'IRDAI claim',     region: 'ap-south-1' },
    { c: 'navy',    in: 'NET', nm: 'NIN · Provider network',  sub: 'nin.nha.gov.in',        status: 'g', records: '18,422',    latency: 'p50 410 ms', sync: 'daily',          auth: 'mTLS',                   schema: 'HFR / HPR',       region: 'ap-south-1' },
    { c: 'navy',    in: 'KB',  nm: 'ICMR formulary & guides', sub: 'guides.icmr.gov.in',    status: 'g', records: '9,402',     latency: 'p50 78 ms',  sync: 'weekly',         auth: 'public',                 schema: 'markdown + DOI',  region: 'ap-south-1' },
    { c: 'navy',    in: 'KB',  nm: 'MoHFW · clinical SOPs',   sub: 'mohfw-sop-vault',       status: 'g', records: '2,118',     latency: 'p50 84 ms',  sync: 'weekly',         auth: 'public',                 schema: 'PDF + OCR',       region: 'ap-south-1' },
    { c: 'navy',    in: 'PH',  nm: 'IDSP · weekly bulletins', sub: 'idsp.mohfw.gov.in',     status: 'r', records: '816',       latency: '—',          sync: 'failed 3h',      auth: 'public',                 schema: 'CSV',             region: 'ap-south-1' },
  ];

  return (
    <div className="ab">
      <Rail active="sources" role={role} setRole={setRole} />
      <div className="main">
        <TopBar
          crumbs={['Setu AI', 'Data Sources']}
          status={{ dot: 'a', text: '11 of 12 sources healthy · 1 failing' }}
        />
        <div style={{ padding: '14px 22px 0', display: 'flex', gap: 10, alignItems: 'center' }}>
          <span className="chip"><span className="dot"></span>All</span>
          <span className="chip navy">EHR · 1</span>
          <span className="chip saffron">HIS / LIS / PACS · 4</span>
          <span className="chip green">Claims · 3</span>
          <span className="chip navy">Network · 1</span>
          <span className="chip navy">Knowledge · 2</span>
          <span className="chip navy">Public Health · 1</span>
          <span style={{ marginLeft: 'auto' }} className="muted mono">FHIR R4 normalised · 4.21 M chunks indexed</span>
          <button className="btn primary">+ Connect source</button>
        </div>
        <div className="sgrid">
          {sources.map((s, i) => (
            <div key={i} className="source">
              <div className="top">
                <div className={`logo ${s.c}`}>{s.in}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="nm">{s.nm}</div>
                  <div className="sub">{s.sub}</div>
                </div>
                <span className={`sdot ${s.status}`} title={s.status === 'g' ? 'healthy' : s.status === 'a' ? 'lagging' : 'failed'}></span>
              </div>
              <div className="row"><span className="k">records</span><span className="v">{s.records}</span></div>
              <div className="row"><span className="k">latency</span><span className="v">{s.latency}</span></div>
              <div className="row"><span className="k">sync</span><span className="v">{s.sync}</span></div>
              <div className="row"><span className="k">auth</span><span className="v">{s.auth}</span></div>
              <div className="row"><span className="k">schema</span><span className="v">{s.schema}</span></div>
              <div className="row"><span className="k">region</span><span className="v">{s.region}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Compliance ───────────────────────────────────────────────────────────────
export function ComplianceBoard({ role, setRole }) {
  return (
    <div className="ab">
      <Rail active="compliance" role={role} setRole={setRole} />
      <div className="main">
        <TopBar
          crumbs={['Setu AI', 'Compliance', 'Posture']}
          status={{ dot: 'g', text: 'Posture · all required controls passing' }}
        />
        <div style={{ padding: '14px 22px', display: 'flex', gap: 14 }}>
          <KPI label="DPDP posture"             val="98"     unit="/ 100"  chip="GREEN"        chipKind="green" />
          <KPI label="ABDM milestone"           val="M-4"    unit="HIE-CM" chip="CERTIFIED"    chipKind="green" />
          <KPI label="Consent artefacts active" val="14,302"               chip="+184 today"   chipKind="navy" />
          <KPI label="Open incidents (CERT-In)" val="0"                    chip="6h SLA"       chipKind="green" />
          <KPI label="Data principal requests"  val="3"      unit="pending" chip="2 due ≤24h"  chipKind="amber" />
        </div>
        <div className="cgrid">
          <div className="col">
            <div className="card" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              <div className="hd">
                <div className="ttl">DPDP Act 2023 · principles</div>
                <div className="sub mono">last attest · 18-May-2026</div>
              </div>
              <div className="bd" style={{ padding: 0, overflow: 'auto' }}>
                {[
                  { nm: 'Lawful purpose',     ds: 'Every query carries an explicit, declared purpose mapped to §8 schedule.', s: 'ok' },
                  { nm: 'Notice & consent',   ds: 'Granular consent artefacts via ABDM HIE-CM · revocation honoured ≤ 30s.', s: 'ok' },
                  { nm: 'Purpose limitation', ds: 'Retrieval scope is filtered by declared purpose before ranking.', s: 'ok' },
                  { nm: 'Data minimisation',  ds: 'PII detection redacts 23 entity types before chunks enter the LLM.', s: 'ok' },
                  { nm: 'Accuracy',           ds: 'Source-of-truth pinning · grounding score ≥ 0.62 required to render.', s: 'ok' },
                  { nm: 'Storage limitation', ds: 'Vector store TTL=180d · raw logs purged 14d unless under legal hold.', s: 'warn' },
                  { nm: 'Accountability',     ds: 'Every query trace cryptographically signed · WORM bucket · 7y retention.', s: 'ok' },
                ].map((p, i) => (
                  <div key={i} className="principle">
                    <div className={`ic ${p.s === 'ok' ? 'ok' : 'warn'}`}>{p.s === 'ok' ? '✓' : '!'}</div>
                    <div style={{ flex: 1 }}>
                      <div className="nm">{p.nm}</div>
                      <div className="ds">{p.ds}</div>
                    </div>
                    <div className="right">
                      <span className={`chip ${p.s === 'ok' ? 'green' : 'amber'}`}>{p.s === 'ok' ? 'passing' : 'attention'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card">
              <div className="hd"><div className="ttl">ABDM / NDHM</div><div className="sub mono">milestone tracker</div></div>
              <div className="bd" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {[
                  ['M1 · HFR linkage',        100, 'g'],
                  ['M2 · HPR provider IDs',   100, 'g'],
                  ['M3 · ABHA + Consent',     100, 'g'],
                  ['M4 · HIE-CM (FHIR R4)',   100, 'g'],
                  ['M5 · Care context share',  72, 'a'],
                  ['UHI · service discovery',  48, 'a'],
                ].map(([nm, pct, k]) => (
                  <div key={nm}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                      <span>{nm}</span><span className="mono muted">{pct}%</span>
                    </div>
                    <div className="meter"><i style={{ width: pct + '%', background: k === 'g' ? 'var(--green)' : 'var(--saffron)' }} /></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              <div className="hd"><div className="ttl">NDHB · Health data governance</div><div className="sub mono">policy refs</div></div>
              <div className="bd" style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 12 }}>
                <KV k="Residency"            v="ap-south-1 only · no egress"                  tag="green" />
                <KV k="Encryption"           v="AES-256 at rest · TLS 1.3 in transit"         tag="green" />
                <KV k="Anonymisation"        v="k-anon ≥ 5 for cohort exports"               tag="green" />
                <KV k="De-identification"    v="Safe-Harbor 18 + Aadhaar Vault tokenisation"  tag="green" />
                <KV k="Re-identification risk" v="0.18% (last audit)"                         tag="green" />
                <KV k="Data principal rights"  v="access · correction · erasure · portability" tag="navy" />
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card">
              <div className="hd"><div className="ttl">CERT-In · incident posture</div><div className="sub mono">6 h reporting SLA</div></div>
              <div className="bd" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 28, fontWeight: 600, color: 'var(--green)' }}>0</span>
                  <div>
                    <div>Open incidents</div>
                    <div className="muted mono" style={{ fontSize: 10.5 }}>last drill 11-May-2026 · passed</div>
                  </div>
                </div>
                <div className="divider"></div>
                <KV k="Logs retention" v="180d hot · 7y cold"              tag="green" />
                <KV k="NTP sync"       v="NPL · drift ±4ms"                tag="green" />
                <KV k="Empanelled CSP" v="MeitY · STQC certified"          tag="green" />
                <KV k="Reporting hooks" v="SOAR → cert-in@ via JIT bridge" tag="navy" />
              </div>
            </div>

            <div className="card">
              <div className="hd"><div className="ttl">Other applicable frameworks</div></div>
              <div className="bd" style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12 }}>
                <RowAt nm="IT Act 2000 · §43A SPDI"       status="ok"   note="reasonable security practices certified" />
                <RowAt nm="Clinical Establishments Act"    status="ok"   note="registration metadata stored per facility" />
                <RowAt nm="HIPAA-adjacent (export use)"    status="ok"   note="BAA equivalent for foreign payors" />
                <RowAt nm="ISO 27001:2022"                 status="ok"   note="surveillance audit 03-Jul-2026" />
                <RowAt nm="SOC 2 Type II"                  status="warn" note="window closes 22-Jun-2026 · 1 evidence open" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, val, unit, chip, chipKind }) {
  return (
    <div className="card" style={{ flex: 1, padding: '12px 14px' }}>
      <div className="muted mono" style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
        <span style={{ fontSize: 28, fontWeight: 600, fontFamily: 'var(--mono)', letterSpacing: '-0.02em' }}>{val}</span>
        <span className="muted mono" style={{ fontSize: 11 }}>{unit}</span>
      </div>
      <div style={{ marginTop: 6 }}><span className={`chip ${chipKind}`}>{chip}</span></div>
    </div>
  );
}

function KV({ k, v, tag }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span className="muted mono" style={{ fontSize: 10.5 }}>{k}</span>
      <span style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 11.5 }}>
        {v}
        {tag && <span className={`tag ${tag}`}>{tag}</span>}
      </span>
    </div>
  );
}

function RowAt({ nm, status, note }) {
  return (
    <div style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: '1px dashed var(--line-2)' }}>
      <span className={`sdot ${status === 'ok' ? 'g' : 'a'}`} style={{ marginTop: 5 }}></span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 500 }}>{nm}</div>
        <div className="muted" style={{ fontSize: 11 }}>{note}</div>
      </div>
    </div>
  );
}

// ── Audit ────────────────────────────────────────────────────────────────────
export function AuditBoard({ role, setRole }) {
  const queries = [
    { id: '4f81a‑2902', t: '09:41:22', u: 'M. Iyer',     r: 'doctor',     q: 'Treatment & drug history · Aarav Sharma (ABHA 14-3344…)', src: 'EHR · HIS · Rx · PMJAY', lat: '1.84s',  gr: '1 PII',     st: 'ok' },
    { id: '4f81a‑2901', t: '09:39:04', u: 'M. Iyer',     r: 'doctor',     q: 'Echo report summary · Reena Mehta · last 30d',            src: 'PACS · FHIR',             lat: '2.41s',  gr: '—',         st: 'ok' },
    { id: '4f81a‑2900', t: '09:37:51', u: 'R. Kulkarni', r: 'admin',      q: 'OPD load forecast · Bandra · next 7d',                    src: 'HIS · IDSP',              lat: '940ms',  gr: '—',         st: 'ok' },
    { id: '4f81a‑28fb', t: '09:32:18', u: 'P. Deshmukh', r: 'compliance', q: 'List patients whose consent was revoked this week',        src: 'ABDM CM',                 lat: '612ms',  gr: '1 PURPOSE', st: 'ok' },
    { id: '4f81a‑28f8', t: '09:28:02', u: 'M. Iyer',     r: 'doctor',     q: 'Drug interactions · Atorvastatin + Clarithromycin',        src: 'Formulary',               lat: '421ms',  gr: '—',         st: 'ok' },
    { id: '4f81a‑28f4', t: '09:24:55', u: 'R. Kulkarni', r: 'admin',      q: 'Claim denial root cause · Bajaj · 18 rejections',         src: 'TPA · HIS',               lat: '2.92s',  gr: '—',         st: 'ok' },
    { id: '4f81a‑28ee', t: '09:18:11', u: 'S. Banerjee', r: 'doctor',     q: 'Cohort: T2DM with HbA1c > 8 in last 90d',                 src: 'FHIR · LIS',              lat: '3.14s',  gr: '1 PII',     st: 'ok' },
    { id: '4f81a‑28ea', t: '09:11:46', u: 'M. Iyer',     r: 'doctor',     q: 'Why was patient prescribed Empagliflozin?',               src: 'Rx · Guides',             lat: '1.21s',  gr: '—',         st: 'ok' },
    { id: '4f81a‑28e1', t: '09:04:09', u: 'A. Pillai',   r: 'doctor',     q: 'NSTEMI protocol per ICMR 2024',                           src: 'Guides',                  lat: '380ms',  gr: '—',         st: 'ok' },
    { id: '4f81a‑28d3', t: '08:51:22', u: 'R. Kulkarni', r: 'admin',      q: 'Network: cardio-capable centres < 8km, PMJAY',            src: 'NIN · HIS',               lat: '1.61s',  gr: '—',         st: 'block' },
  ];

  return (
    <div className="ab">
      <Rail active="audit" role={role} setRole={setRole} />
      <div className="main">
        <TopBar
          crumbs={['Setu AI', 'Audit & Trace']}
          status={{ dot: 'g', text: 'WORM ledger · 2,418 events today' }}
        />
        <div style={{ padding: '14px 22px', display: 'flex', gap: 10, alignItems: 'center' }}>
          <span className="chip"><span className="dot"></span>Today · 09:41 IST</span>
          <span className="chip navy">queries 2,418</span>
          <span className="chip green">grounding ≥0.62 · 99.4%</span>
          <span className="chip saffron">guardrail events 142</span>
          <span className="chip red">blocked 6</span>
          <span style={{ marginLeft: 'auto' }} className="muted mono">p50 0.9s · p95 3.2s · error 0.04%</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 14, padding: '0 22px 18px', flex: 1, minHeight: 0 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div className="hd">
              <div className="ttl">Query ledger</div>
              <div className="sub mono">live · WORM bucket setu-audit-mum-01</div>
              <div className="actions"><button className="btn sm">Filter</button><button className="btn sm">Export CSV</button></div>
            </div>
            <div style={{ overflow: 'auto' }}>
              <table className="tbl">
                <thead><tr>
                  <th>Trace</th><th>Time</th><th>User · Role</th><th>Query</th><th>Sources</th><th>Lat</th><th>Guard</th><th>St</th>
                </tr></thead>
                <tbody>
                  {queries.map((q, i) => (
                    <tr key={i}>
                      <td className="mono" style={{ fontSize: 10.5, color: 'var(--mute)' }}>{q.id}</td>
                      <td className="mono" style={{ fontSize: 11 }}>{q.t}</td>
                      <td>
                        <div style={{ fontSize: 12 }}>{q.u}</div>
                        <div className="muted mono" style={{ fontSize: 10 }}>{q.r}</div>
                      </td>
                      <td style={{ maxWidth: 280, fontSize: 11.5 }}>{q.q}</td>
                      <td className="mono" style={{ fontSize: 10.5, color: 'var(--ink-2)' }}>{q.src}</td>
                      <td className="mono" style={{ fontSize: 11 }}>{q.lat}</td>
                      <td>{q.gr === '—' ? <span className="muted">—</span> : <span className="chip amber" style={{ padding: '2px 6px' }}>{q.gr}</span>}</td>
                      <td>{q.st === 'ok' ? <span className="sdot g" /> : <span className="sdot r" title="blocked" />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
            <div className="card">
              <div className="hd">
                <div className="ttl">Replay · trace 4f81a‑2902</div>
                <div className="sub mono">read-only audit replay</div>
              </div>
              <div className="bd" style={{ padding: 0 }}>
                <div className="tline">
                  {[
                    { k: 'g', t: '09:41:22.041', nm: 'Query received',           ds: 'role=doctor · purpose=clinical · scope=my_patients' },
                    { k: 'g', t: '09:41:22.088', nm: 'Consent verified · ABDM',  ds: 'artefact CM-892341 valid for Encounter, MedicationRequest, Observation' },
                    { k: 'g', t: '09:41:22.142', nm: 'Router · top-4 picked',    ds: 'FHIR (0.94), HIS-Lilavati (0.88), Formulary (0.76), PMJAY (0.58)' },
                    { k: 'g', t: '09:41:22.276', nm: 'Retrieval · 38 resources', ds: 'rerank → 7 retained · grounding ≥ 0.62' },
                    { k: 'a', t: '09:41:22.310', nm: 'Guardrail · PII redaction',ds: 'Aadhaar in HIS note → ⟨IDX:a92⟩ · reversible by DPO' },
                    { k: 'g', t: '09:41:22.342', nm: 'Purpose check passed',     ds: 'DPDP §8.3(a) · clinical disclosure permitted' },
                    { k: 'g', t: '09:41:23.881', nm: 'Answer streamed',          ds: '7 citations · 1.84s total · 1,420 tokens out' },
                  ].map((e, i) => (
                    <div key={i} className={`ev ${e.k}`}>
                      <div className="meta">{e.t}</div>
                      <div className="nm">{e.nm}</div>
                      <div className="ds">{e.ds}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <div className="hd"><div className="ttl">Throughput · last 24h</div><div className="sub mono">qps</div></div>
              <div className="bd" style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 60, padding: '14px' }}>
                {Array.from({ length: 48 }).map((_, i) => {
                  const h = 12 + Math.round(28 * Math.abs(Math.sin(i / 2.4)) + (i % 5) * 3);
                  return <i key={i} style={{ display: 'block', width: 6, height: h, background: i > 38 ? 'var(--saffron)' : 'var(--navy)', borderRadius: 1, opacity: 0.85 }} />;
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Ingestion ────────────────────────────────────────────────────────────────
export function IngestionBoard({ role, setRole }) {
  const jobs = [
    { id: 'job_38a1', src: 'Lilavati HIS · CDC',         kind: 'HL7v2',    rows: '14,210', state: 'running', pct: 64,  stage: 'embed', eta: '2m 41s' },
    { id: 'job_38a0', src: 'ABDM CM · webhook',          kind: 'FHIR R4',  rows: '412',    state: 'running', pct: 88,  stage: 'index', eta: '12s' },
    { id: 'job_389f', src: 'ICMR Guides · weekly crawl', kind: 'PDF',      rows: '24',     state: 'queued',  pct: 0,   stage: 'parse', eta: '—' },
    { id: 'job_389e', src: 'Metropolis LIS · webhook',   kind: 'LOINC',    rows: '1,902',  state: 'done',    pct: 100, stage: 'index', eta: '—' },
    { id: 'job_389d', src: 'PMJAY · hourly batch',       kind: 'PMJAY 3.2',rows: '8,418',  state: 'done',    pct: 100, stage: 'index', eta: '—' },
    { id: 'job_389c', src: 'IDSP bulletins',             kind: 'CSV',      rows: '—',      state: 'failed',  pct: 22,  stage: 'fetch', eta: '—' },
  ];

  return (
    <div className="ab">
      <Rail active="ingestion" role={role} setRole={setRole} />
      <div className="main">
        <TopBar
          crumbs={['Setu AI', 'Ingestion']}
          status={{ dot: 'a', text: '1 failed · 2 running · 18 today' }}
        />

        <div style={{ padding: '14px 22px', display: 'flex', gap: 10 }}>
          <KPI label="Throughput · 1h"   val="38.4k"   unit="rows"   chip="+12% vs 24h avg"       chipKind="navy" />
          <KPI label="Vectors indexed"   val="4.21M"   unit="chunks" chip="store healthy"          chipKind="green" />
          <KPI label="PII tokens vaulted" val="92,144"              chip="Aadhaar · Phone · PAN"  chipKind="amber" />
          <KPI label="Re-id risk (k-anon)" val="0.18"  unit="%"     chip="≤ 0.50 target"          chipKind="green" />
          <KPI label="Cost · today"      val="₹ 18,402"             chip="−6% wow"                chipKind="green" />
        </div>

        <div style={{ padding: '0 22px 18px', display: 'grid', gridTemplateRows: 'auto 1fr', gap: 14, flex: 1, minHeight: 0 }}>
          <div className="card">
            <div className="hd">
              <div className="ttl">Pipeline · per-document journey</div>
              <div className="sub mono">FHIR R4 normalised → vault → embed → index</div>
            </div>
            <div className="pipe">
              {[
                { n: '01', nm: 'Fetch & validate',    ds: 'mTLS · digest verify · schema gate', a: '4.21k/s', b: '0 errors' },
                { n: '02', nm: 'Normalise → FHIR R4', ds: 'HL7v2 / DICOM / PDF → FHIR map',     a: '2.88k/s', b: '12 mapped' },
                { n: '03', nm: 'PII vault · redact',  ds: 'detect 23 entity types · tokenise',  a: '2.62k/s', b: '42 tokens' },
                { n: '04', nm: 'Chunk & embed',       ds: '1024-tok chunks · bge-m3-india',      a: '2.41k/s', b: 'GPU 71%' },
                { n: '05', nm: 'Index · hybrid',      ds: 'BM25 + dense + ACL · WORM trace',    a: '2.38k/s', b: 'commit ok' },
              ].map(s => (
                <div className="step" key={s.n}>
                  <div className="num">step {s.n}</div>
                  <div className="nm">{s.nm}</div>
                  <div className="ds">{s.ds}</div>
                  <div className="stats">
                    <span>{s.a}</span>
                    <span><b>●</b> {s.b}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <div className="hd">
              <div className="ttl">Active & recent jobs</div>
              <div className="sub mono">orchestrator · setu-ingest</div>
              <div className="actions">
                <button className="btn sm">Retry failed</button>
                <button className="btn sm primary">+ Backfill</button>
              </div>
            </div>
            <div style={{ overflow: 'auto' }}>
              <table className="tbl">
                <thead><tr>
                  <th>Job</th><th>Source</th><th>Schema</th><th>Rows</th><th>Stage</th><th>Progress</th><th>State</th><th>ETA</th>
                </tr></thead>
                <tbody>
                  {jobs.map(j => (
                    <tr key={j.id}>
                      <td className="mono" style={{ fontSize: 10.5, color: 'var(--mute)' }}>{j.id}</td>
                      <td style={{ fontSize: 12 }}>{j.src}</td>
                      <td><span className="tag navy">{j.kind}</span></td>
                      <td className="mono" style={{ fontSize: 11 }}>{j.rows}</td>
                      <td className="mono" style={{ fontSize: 11, color: 'var(--ink-2)' }}>{j.stage}</td>
                      <td style={{ width: 180 }}>
                        <div className="meter">
                          <i style={{
                            width: j.pct + '%',
                            background: j.state === 'failed' ? 'var(--red)'
                              : j.state === 'done' ? 'var(--green)'
                              : j.state === 'queued' ? 'var(--mute-2)'
                              : 'var(--saffron)',
                          }} />
                        </div>
                      </td>
                      <td>
                        <span className={`chip ${j.state === 'done' ? 'green' : j.state === 'running' ? 'saffron' : j.state === 'failed' ? 'red' : ''}`}>
                          <span className="dot"></span>{j.state}
                        </span>
                      </td>
                      <td className="mono" style={{ fontSize: 11 }}>{j.eta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

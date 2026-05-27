// shared.jsx — design tokens, sample data, and reusable primitives

// ─── tiny inline SVG icons ────────────────────────────────────────────
const Ic = {
  search: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>,
  spark:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2"/></svg>,
  doc:    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 2h5l3 3v9H4z"/><path d="M9 2v3h3"/></svg>,
  shield: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 1.5 2.5 3.5v4c0 3.5 2.5 6 5.5 7 3-1 5.5-3.5 5.5-7v-4z"/></svg>,
  cog:    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="2"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5 13 13M13 3l-1.5 1.5M4.5 11.5 3 13"/></svg>,
  pulse:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 8h3l2-5 4 10 2-5h3"/></svg>,
  graph:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="3" cy="8" r="1.5"/><circle cx="13" cy="3" r="1.5"/><circle cx="13" cy="13" r="1.5"/><path d="m4.3 7.2 7.4-3.4M4.3 8.8l7.4 3.4"/></svg>,
  db:     <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="8" cy="3.5" rx="5" ry="1.5"/><path d="M3 3.5v9c0 .8 2.2 1.5 5 1.5s5-.7 5-1.5v-9"/><path d="M3 8c0 .8 2.2 1.5 5 1.5s5-.7 5-1.5"/></svg>,
  user:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="5.5" r="2.5"/><path d="M3 14c0-2.8 2.2-5 5-5s5 2.2 5 5"/></svg>,
  check:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8 3.5 3.5L13 5"/></svg>,
  warn:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2 1.5 13.5h13z"/><path d="M8 6v3M8 11v0" strokeLinecap="round"/></svg>,
  lock:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>,
  send:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8 14 2l-3 12-3-5z"/></svg>,
};
window.Ic = Ic;

// ─── shared brand + nav rail ──────────────────────────────────────────
function Rail({ active = 'workspace', role = 'doctor', setRole, counts = {} }) {
  const items = [
    { id: 'workspace', nm: 'Workspace', ic: Ic.spark, count: counts.workspace },
    { id: 'sources',   nm: 'Data Sources', ic: Ic.db, count: counts.sources || '12' },
    { id: 'audit',     nm: 'Audit & Trace', ic: Ic.pulse, count: counts.audit || '2.4k' },
    { id: 'compliance',nm: 'Compliance', ic: Ic.shield, count: counts.compliance || '5/5' },
    { id: 'ingestion', nm: 'Ingestion', ic: Ic.cog, count: counts.ingestion || '18' },
  ];
  const roleProfiles = {
    doctor:     { nm: 'Dr. Meera Iyer',   rl: 'CLINICIAN · CARDIO', init: 'M', clr: '#C2691C' },
    admin:      { nm: 'Rohan Kulkarni',   rl: 'HOSPITAL OPS',       init: 'R', clr: '#143C6B' },
    compliance: { nm: 'Priya Deshmukh',   rl: 'DPO · COMPLIANCE',   init: 'P', clr: '#0F6E3A' },
  };
  const p = roleProfiles[role];

  return (
    <aside className="rail">
      <div className="brand">
        <div className="mark"></div>
        <div>
          <div className="name">Setu AI</div>
          <div className="tag">Health Router</div>
        </div>
      </div>

      <div className="role-card">
        <div className="ttl">Active session</div>
        <div className="who">
          <div className="av" style={{ background: p.clr }}>{p.init}</div>
          <div>
            <div className="nm">{p.nm}</div>
            <div className="rl">{p.rl}</div>
          </div>
        </div>
        <div className="seg">
          <button className={role==='doctor'?'on':''} onClick={()=>setRole&&setRole('doctor')}>Doctor</button>
          <button className={role==='admin'?'on':''} onClick={()=>setRole&&setRole('admin')}>Admin</button>
          <button className={role==='compliance'?'on':''} onClick={()=>setRole&&setRole('compliance')}>DPO</button>
        </div>
      </div>

      <div className="grp">
        <div className="lbl">Surface</div>
        {items.map(it => (
          <div key={it.id} className={`nav-item ${active===it.id?'active':''}`}>
            <span className="ic">{it.ic}</span>
            <span>{it.nm}</span>
            {it.count && <span className="count">{it.count}</span>}
          </div>
        ))}
      </div>

      <div className="grp">
        <div className="lbl">Indices</div>
        <div className="nav-item">
          <span className="sdot g" style={{marginLeft:2,marginRight:6}}></span>
          <span>FHIR R4 · EHR</span>
          <span className="count">847k</span>
        </div>
        <div className="nav-item">
          <span className="sdot g" style={{marginLeft:2,marginRight:6}}></span>
          <span>HIS · Claims</span>
          <span className="count">312k</span>
        </div>
        <div className="nav-item">
          <span className="sdot a" style={{marginLeft:2,marginRight:6}}></span>
          <span>ICMR Guides</span>
          <span className="count">9.4k</span>
        </div>
        <div className="nav-item">
          <span className="sdot g" style={{marginLeft:2,marginRight:6}}></span>
          <span>Drug Formulary</span>
          <span className="count">28k</span>
        </div>
      </div>

      <div className="foot">
        <div><span className="dot">●</span> Mumbai-1 · ap-south-1</div>
        <div>v0.18.4 · build 8a3f201</div>
        <div>ABDM gateway · operational</div>
      </div>
    </aside>
  );
}
window.Rail = Rail;

// ─── topbar ──────────────────────────────────────────────────────────
function TopBar({ crumbs = [], status = { dot: 'g', text: 'All systems nominal' }, env = 'PROD · mum-1' }) {
  return (
    <div className="topbar">
      <div className="crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span style={{ margin: '0 6px', opacity: 0.4 }}>/</span>}
            {i === crumbs.length - 1 ? <b>{c}</b> : <span>{c}</span>}
          </React.Fragment>
        ))}
      </div>
      <span className="env">{env}</span>
      <span className="pill"><span className="dot"></span>{status.text}</span>
    </div>
  );
}
window.TopBar = TopBar;

// shared sample data
window.SAMPLE_QUERY = "Show me the full treatment & drug history for patient Aarav Sharma, ABHA 14-3344-2902-1180. Flag any drug interactions and current adherence.";
window.SAMPLE_PRESETS = [
  { id: 'p1', short: 'Treatment & drug history', text: window.SAMPLE_QUERY, tag: 'PATIENT' },
  { id: 'p2', short: 'PMJAY-empanelled cardio centres within 8km', text: "List PMJAY-empanelled hospitals within 8 km of Andheri East with cardiology and 24×7 cath-lab capacity. Include current bed occupancy.", tag: 'NETWORK' },
  { id: 'p3', short: 'Dengue surge — last 14 days', text: "Summarise dengue case load across our Mumbai network in the last 14 days and compare with IDSP weekly bulletin.", tag: 'PUBLIC HEALTH' },
  { id: 'p4', short: 'Claim denials root cause', text: "Why did Bajaj Allianz reject 18 cardiology claims at Andheri East last week? Group by reason and cite policy clauses.", tag: 'CLAIMS' },
];

import { DesignCanvas, DCSection, DCArtboard } from './components/DesignCanvas';
import { TweaksPanel, TweakSection, TweakRadio, TweakSelect, TweakToggle, useTweaks } from './components/TweaksPanel';
import { SAMPLE_PRESETS } from './components/Shared';
import { Workspace } from './components/Workspace';
import { ComplianceBoard, AuditBoard, IngestionBoard, SourcesBoard } from './components/Boards';

const TWEAK_DEFAULTS = {
  role: 'doctor',
  presetId: 'p1',
  showReasoning: false,
};

export default function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const preset = SAMPLE_PRESETS.find(p => p.id === t.presetId) || SAMPLE_PRESETS[0];

  return (
    <>
      <DesignCanvas>
        <DCSection id="workspace" title="Workspace" subtitle="The agentic router in action — query, route, ground, stream">
          <DCArtboard id="ws" label="01 · Multi-role workspace" width={1600} height={1000}>
            <Workspace role={t.role} setRole={r => setTweak('role', r)} preset={preset} showReasoning={t.showReasoning} />
          </DCArtboard>
        </DCSection>

        <DCSection id="ops" title="Operations" subtitle="Compliance posture, audit ledger, ingestion pipeline">
          <DCArtboard id="cmp" label="02 · Compliance posture" width={1480} height={960}>
            <ComplianceBoard role={t.role} setRole={r => setTweak('role', r)} />
          </DCArtboard>
          <DCArtboard id="aud" label="03 · Audit & trace" width={1480} height={960}>
            <AuditBoard role={t.role} setRole={r => setTweak('role', r)} />
          </DCArtboard>
          <DCArtboard id="ing" label="04 · Ingestion pipeline" width={1480} height={960}>
            <IngestionBoard role={t.role} setRole={r => setTweak('role', r)} />
          </DCArtboard>
        </DCSection>

        <DCSection id="data" title="Data plane" subtitle="Every connector the router can route into">
          <DCArtboard id="src" label="05 · Data sources & connectors" width={1480} height={1040}>
            <SourcesBoard role={t.role} setRole={r => setTweak('role', r)} />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Persona" />
        <TweakRadio
          label="Active role"
          value={t.role}
          options={[
            { value: 'doctor',     label: 'Doctor' },
            { value: 'admin',      label: 'Admin' },
            { value: 'compliance', label: 'DPO' },
          ]}
          onChange={v => setTweak('role', v)}
        />
        <TweakSection label="Sample query" />
        <TweakSelect
          label="Preset"
          value={t.presetId}
          options={SAMPLE_PRESETS.map(p => ({ value: p.id, label: p.short }))}
          onChange={v => setTweak('presetId', v)}
        />
        <TweakSection label="Workspace" />
        <TweakToggle
          label="Show agent reasoning"
          value={t.showReasoning}
          onChange={v => setTweak('showReasoning', v)}
        />
      </TweaksPanel>
    </>
  );
}

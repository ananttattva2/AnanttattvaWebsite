import React, { useState } from 'react';
import {
  ShieldCheck, Gauge, Building2, ClipboardCheck, ScanLine, CheckCircle2, Layers3, Files,
  ChevronRight, Search, MapPin, Users, Folder, Package, FileText, Download, ArrowUpRight,
  ArrowDownToLine, Eye, AlertTriangle, Sparkles, Activity, Leaf, Database, Upload, Check,
} from 'lucide-react';
import { KavachDashboard } from './KavachDashboard';
import {
  wsNav, wsClient, wsOnboarding, wsPreAudit, wsConsentDocs, wsProductRows, wsSupplierRows,
  wsComponentRows, wsProcurementRows, wsCtoRows, wsSkuComponents, wsPostAudit,
  wsConnectMetrics, wsConnectBars, wsConnectCategories, wsReports,
} from '../kavach-workspace-data';
import './kavach-workspace.css';

const NAV_ICONS = { gauge: Gauge, building: Building2, clipboard: ClipboardCheck, scan: ScanLine, check: CheckCircle2, layers: Layers3, files: Files };
const VIEW_ORDER = ['dashboard', 'onboarding', 'preaudit', 'onsite', 'postaudit', 'connect', 'reports'];

const ONSITE_MODULES = [
  { id: 'verify', label: 'Verify plant consents', icon: ShieldCheck },
  { id: 'products', label: 'Product compliance', icon: Package },
  { id: 'suppliers', label: 'Supplier compliance', icon: Users },
  { id: 'components', label: 'Component details', icon: Layers3 },
  { id: 'procurement', label: 'Procurement data', icon: Activity },
  { id: 'cto', label: 'Supplier CTO check', icon: FileText },
  { id: 'summary', label: 'Summary report', icon: ClipboardCheck },
];

const OK = /^(Verified|Registered|Active|Available|Food|Compliant|Uploaded)$/i;

function Pill({ tone, children }) {
  const resolved = tone || (OK.test(children) ? 'ok' : /Pending|In review|Unregistered|Not applicable|Non-compliant|Flagged/i.test(children) ? 'warn' : 'mute');
  return <span className={'kw-pill kw-pill-' + resolved}>{children}</span>;
}

function Code({ children }) {
  return children === '\u2014' ? <span className="kw-dash">{children}</span> : <span className="kw-code">{children}</span>;
}

function Thumb({ label }) {
  return <span className="kw-thumb" role="img" aria-label={label}><Package size={15} aria-hidden="true" /></span>;
}

function Tbl({ cols, rows, render, min = 720 }) {
  return (
    <div className="kw-table-wrap" data-lenis-prevent tabIndex={0} aria-label="Sample audit data table">
      <table className="kw-table" style={{ minWidth: min + 'px' }}>
        <thead><tr>{cols.map(col => <th key={col.key} scope="col">{col.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {cols.map(col => <td key={col.key} className={col.cls || ''}>{render ? render(row, col.key) : row[col.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ViewHead({ crumb, title, subtitle, status, action }) {
  return (
    <div className="kw-viewhead">
      <div className="kw-viewhead-copy">
        <span className="kw-crumb">{crumb.map((part, index) => <React.Fragment key={part}>{index > 0 && <ChevronRight size={11} aria-hidden="true" />}{part}</React.Fragment>)}</span>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="kw-viewhead-side">
        {status && <Pill tone={status.tone}>{status.text}</Pill>}
        {action}
      </div>
    </div>
  );
}

function OnboardingView({ onAdvance }) {
  return (
    <>
      <ViewHead
        crumb={['Clients', wsClient.name, 'Onboarding']}
        title="Client onboarding"
        subtitle="Stage I captures the complete client record before any audit begins \u2014 identity, people, documents and plant consent details."
        status={{ text: 'Draft \u00b7 auto-saved' }}
        action={<button className="kw-btn kw-btn-primary" onClick={onAdvance}><Check size={14} aria-hidden="true" />Continue to pre-audit</button>}
      />
      <div className="kw-onsite-strip">
        {['Trade & legal identity', 'Authorised & contact persons', 'Addresses', 'GST \u00b7 CIN \u00b7 PAN \u00b7 Factory licence \u00b7 EPR', 'MSME details', 'CTE & CTO / CCA', 'Production capacity'].map(item => <span key={item}><Check size={12} aria-hidden="true" />{item}</span>)}
      </div>
      <div className="kw-form-grid">
        {wsOnboarding.map(section => {
          const Icon = { building: Building2, users: Users, folder: Folder, mapPin: MapPin }[section.icon] || Building2;
          return (
            <article className="kw-form-card" key={section.id}>
              <header><span className="kw-form-ic"><Icon size={17} aria-hidden="true" /></span><div><h4>{section.title}</h4><p>{section.caption}</p></div></header>
              <dl className="kw-form-fields">
                {section.fields.map(field => <div key={field.label}><dt>{field.label}</dt><dd>{field.value}</dd></div>)}
              </dl>
            </article>
          );
        })}
      </div>
      <div className="kw-plant-cards">
        {wsClient.plants.map((plant, index) => (
          <article key={plant}>
            <span className="kw-plant-index">{String(index + 1).padStart(2, '0')}</span>
            <div><h4>{plant}</h4><p>Consent records, capacity and products are reviewed per plant during the onsite audit.</p></div>
            <Pill tone={index === 0 ? 'ok' : 'mute'}>{index === 0 ? 'Primary plant' : 'Ready'}</Pill>
          </article>
        ))}
      </div>
    </>
  );
}

function PreAuditView({ onAdvance }) {
  const [checks, setChecks] = useState(wsPreAudit);
  const [selected, setSelected] = useState(0);
  const [remarks, setRemarks] = useState('');
  const current = checks[selected];
  const verified = checks.filter(check => check.status === 'Verified').length;
  const setStatus = status => setChecks(previous => previous.map((check, index) => index === selected ? { ...check, status } : check));
  return (
    <>
      <ViewHead
        crumb={['Clients', wsClient.name, 'Pre-audit']}
        title="Pre-audit review"
        subtitle="Phase 1 verifies the client record on a virtual call \u2014 walk through each section, add remarks and record the applicable decision."
        status={{ text: verified + ' / ' + checks.length + ' verified' }}
        action={<button className="kw-btn kw-btn-primary" onClick={onAdvance}>Proceed onsite<ChevronRight size={14} aria-hidden="true" /></button>}
      />
      <div className="kw-meter"><span style={{ width: (verified / checks.length * 100) + '%' }} /></div>
      <div className="kw-split">
        <div className="kw-checklist" role="tablist" aria-label="Pre-audit checks">
          {checks.map((check, index) => (
            <button key={check.name} role="tab" aria-selected={index === selected} className={index === selected ? 'active' : ''} onClick={() => setSelected(index)}>
              <span><ClipboardCheck size={15} aria-hidden="true" />{check.name}</span><Pill>{check.status}</Pill>
            </button>
          ))}
        </div>
        <div className="kw-detail">
          <div className="kw-detail-top"><h4>{current.name}</h4><Pill>{current.status}</Pill></div>
          <p>{current.note}</p>
          <div className="kw-evidence">
            <FileText size={22} aria-hidden="true" />
            <span><b>Sample evidence.pdf</b><small>Illustrative supporting document</small></span>
            <button className="kw-btn kw-btn-ghost" type="button"><Eye size={13} aria-hidden="true" />Preview</button>
          </div>
          <label className="kw-field">Reviewer remarks
            <textarea rows={2} value={remarks} onChange={event => setRemarks(event.target.value)} placeholder="Record an observation for this section\u2026" />
          </label>
          <div className="kw-detail-actions">
            <button className="kw-btn kw-btn-ghost" type="button" onClick={() => setStatus('Not applicable')}>Not applicable</button>
            <button className="kw-btn kw-btn-primary" type="button" onClick={() => setStatus('Verified')}><Check size={13} aria-hidden="true" />Mark verified</button>
          </div>
        </div>
      </div>
    </>
  );
}

function OnsiteView({ findings, toggle }) {
  const [plant, setPlant] = useState(wsClient.plants[0]);
  const [module, setModule] = useState(0);
  const flagged = wsSkuComponents.filter(component => findings[component.code]).length;
  const active = ONSITE_MODULES[module];

  const procurement = wsProcurementRows.map(row => {
    const mt = row.uom === 'kg' ? row.qty / 1000 : (row.qty * row.ppw) / 1e6;
    const recycledQty = mt * row.recycled / 100;
    const virginQty = mt - recycledQty;
    return {
      ...row,
      mt,
      recycledQty,
      virginQty,
      recycledAmt: row.recycledRate ? recycledQty * 1000 * row.recycledRate : 0,
      virginAmt: row.virginRate ? virginQty * 1000 * row.virginRate : 0,
    };
  });

  const num = (value, digits = 3) => value.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const inr = value => value ? '\u20b9 ' + Math.round(value).toLocaleString('en-IN') : '\u2014';

  return (
    <>
      <ViewHead
        crumb={['Clients', wsClient.name, 'Onsite audit']}
        title="Onsite audit"
        subtitle="Phase 2 runs on the ground, one plant at a time. Verify the original consents, then map every finished SKU to its packaging components, suppliers and purchases."
        status={{ text: plant + ' \u00b7 in progress' }}
      />
      <div className="kw-plant-picker" role="tablist" aria-label="Select plant">
        {wsClient.plants.map(item => (
          <button key={item} role="tab" aria-selected={plant === item} className={plant === item ? 'active' : ''} onClick={() => setPlant(item)}>
            <MapPin size={13} aria-hidden="true" />{item}
          </button>
        ))}
        <span className="kw-plant-note">Each plant keeps its own consent, product and supplier records.</span>
      </div>
      <div className="kw-modules" role="tablist" aria-label="Onsite audit modules">
        {ONSITE_MODULES.map((item, index) => {
          const Icon = item.icon;
          return (
            <button key={item.id} role="tab" aria-selected={index === module} className={index === module ? 'active' : ''} onClick={() => setModule(index)}>
              <Icon size={14} aria-hidden="true" />{item.label}{item.id === 'summary' && flagged > 0 && <i className="kw-flag-dot" aria-label={flagged + ' flagged'} />}
            </button>
          );
        })}
      </div>

      {active.id === 'verify' && (
        <div className="kw-panel">
          <p className="kw-panel-lead">Compare the original CTE and CTO/CCA for <b>{plant}</b> with the records collected during onboarding, then record each verification.</p>
          <Tbl
            min={760}
            cols={[{ key: 'doc', label: 'Document' }, { key: 'ref', label: 'Reference' }, { key: 'issued', label: 'Issued' }, { key: 'valid', label: 'Valid upto' }, { key: 'status', label: 'Verification' }]}
            rows={wsConsentDocs}
            render={(row, key) => key === 'doc' ? <b className="kw-strong">{row.doc}</b> : key === 'ref' ? <Code>{row.ref}</Code> : key === 'status' ? <Pill>{row.status}</Pill> : row[key]}
          />
        </div>
      )}

      {active.id === 'products' && (
        <div className="kw-panel">
          <div className="kw-panel-head">
            <p className="kw-panel-lead">Finished goods and pack sizes are mapped to each packaging component and supplier. Component and supplier codes are generated when missing.</p>
            <div className="kw-fg-chip"><span className="kw-thumb"><Package size={14} aria-hidden="true" /></span><span><b>Ketchup pouch</b><small>Pack sizes \u00b7 250 g, 500 g</small></span></div>
          </div>
          <Tbl
            min={1720}
            cols={[
              { key: 'sys', label: 'System code' }, { key: 'fg', label: 'FG code' }, { key: 'fgName', label: 'FG description' },
              { key: 'qty', label: 'SKU pack qty' }, { key: 'uom', label: 'SKU UOM' }, { key: 'productImg', label: 'Product image' },
              { key: 'comp', label: 'Component code' }, { key: 'compName', label: 'Component description' }, { key: 'compImg', label: 'Component image' },
              { key: 'pack', label: 'Packaging type' }, { key: 'industry', label: 'Industry category' }, { key: 'sup', label: 'Supplier code' },
              { key: 'supName', label: 'Supplier name' }, { key: 'state', label: 'Supplier state' }, { key: 'supType', label: 'Supplier type' }, { key: 'supCat', label: 'Supplier category' },
            ]}
            rows={wsProductRows}
            render={(row, key) => {
              if (key === 'sys' || key === 'comp' || key === 'sup') return <Code>{row[key]}</Code>;
              if (key === 'compName') return <b className="kw-strong">{row[key]}</b>;
              if (key === 'pack') return <Pill tone={row.pack === 'Primary' ? 'ok' : row.pack === 'Secondary' ? 'info' : 'mute'}>{row.pack}</Pill>;
              if (key === 'productImg') return <Thumb label="Sample product image" />;
              if (key === 'compImg') return <Thumb label="Sample component image" />;
              return row[key];
            }}
          />
        </div>
      )}

      {active.id === 'suppliers' && (
        <div className="kw-panel">
          <p className="kw-panel-lead">Registered suppliers carry an EPR certificate number. Food-grade components also require an FSSAI licence number with its validity date.</p>
          <Tbl
            min={1180}
            cols={[
              { key: 'sys', label: 'System code' }, { key: 'comp', label: 'Component code' }, { key: 'compName', label: 'Component description' },
              { key: 'supName', label: 'Supplier name' }, { key: 'state', label: 'Supplier state' }, { key: 'status', label: 'Supplier status' },
              { key: 'grade', label: 'Food grade' }, { key: 'epr', label: 'EPR certificate no.' }, { key: 'fssai', label: 'FSSAI lic no.' }, { key: 'fssaiValid', label: 'FSSAI valid upto' },
            ]}
            rows={wsSupplierRows}
            render={(row, key) => {
              if (key === 'comp') return <Code>{row.comp}</Code>;
              if (key === 'compName') return <b className="kw-strong">{row.compName}</b>;
              if (key === 'status') return <Pill>{row.status}</Pill>;
              if (key === 'grade') return <Pill tone={row.grade === 'Food' ? 'ok' : 'mute'}>{row.grade}</Pill>;
              if (key === 'epr' || key === 'fssai') return <Code>{row[key]}</Code>;
              return row[key];
            }}
          />
        </div>
      )}

      {active.id === 'components' && (
        <div className="kw-panel">
          <p className="kw-panel-lead">The declared polymer is compared with the material observed during audit and its polymer code, EPR category, container capacity, layer structure and thickness.</p>
          <Tbl
            min={1460}
            cols={[
              { key: 'sys', label: 'System code' }, { key: 'sku', label: 'SKU code' }, { key: 'comp', label: 'Component code' },
              { key: 'compName', label: 'Component description' }, { key: 'supName', label: 'Supplier name' }, { key: 'declared', label: 'Polymer type' },
              { key: 'observed', label: 'Component polymer' }, { key: 'polyCode', label: 'Polymer code' }, { key: 'eprCat', label: 'Category of EPR' },
              { key: 'cat2', label: 'Category II type' }, { key: 'capacity', label: 'Container capacity' }, { key: 'layers', label: 'Monolayer / multilayer' }, { key: 'thickness', label: 'Thickness (micron)' },
            ]}
            rows={wsComponentRows}
            render={(row, key) => {
              if (key === 'sys' || key === 'comp' || key === 'polyCode') return <Code>{row[key]}</Code>;
              if (key === 'compName') return <b className="kw-strong">{row.compName}</b>;
              if (key === 'eprCat') return <Pill tone={row.eprCat === 'Category I' ? 'ok' : row.eprCat === 'Category II' ? 'info' : 'mute'}>{row.eprCat}</Pill>;
              if (key === 'observed' && row.flag) return <span className="kw-mismatch"><AlertTriangle size={12} aria-hidden="true" />{row.observed}</span>;
              return row[key];
            }}
          />
        </div>
      )}

      {active.id === 'procurement' && (
        <div className="kw-panel">
          <p className="kw-panel-lead">Invoices are recorded in their original units. Using per-piece weight, purchases are normalised into monthly metric tonnes, then split into recycled and virgin quantities and rates for forecasting.</p>
          <Tbl
            min={2100}
            cols={[
              { key: 'sys', label: 'System code' }, { key: 'sku', label: 'SKU code' }, { key: 'supName', label: 'Supplier name' }, { key: 'comp', label: 'Component code' },
              { key: 'compName', label: 'Component description' }, { key: 'polymer', label: 'Polymer type' }, { key: 'eprCat', label: 'Category of EPR' },
              { key: 'date', label: 'Invoice date' }, { key: 'qty', label: 'Purchase qty' }, { key: 'uom', label: 'UOM' }, { key: 'ppw', label: 'Per piece wt.' },
              { key: 'ppwUom', label: 'PPW UOM' }, { key: 'mt', label: 'Monthly purchase (MT)', cls: 'kw-cell-strong' }, { key: 'recycled', label: 'Recycled %' },
              { key: 'recycledQty', label: 'Recycled qty' }, { key: 'recycledRate', label: 'Recycled rate' }, { key: 'recycledAmt', label: 'Recycled amount', cls: 'kw-cell-auto' },
              { key: 'virginRate', label: 'Virgin rate' }, { key: 'virginQty', label: 'Virgin qty' }, { key: 'virginAmt', label: 'Virgin amount', cls: 'kw-cell-auto' }, { key: 'rc', label: 'RC %' },
            ]}
            rows={procurement}
            render={(row, key) => {
              if (key === 'comp') return <Code>{row.comp}</Code>;
              if (key === 'compName') return <b className="kw-strong">{row.compName}</b>;
              if (key === 'qty') return row.qty.toLocaleString('en-IN');
              if (key === 'ppw') return row.ppw ? row.ppw + ' g' : '\u2014';
              if (key === 'mt') return num(row.mt);
              if (key === 'recycledQty') return num(row.recycledQty);
              if (key === 'virginQty') return num(row.virginQty);
              if (key === 'recycledRate' || key === 'virginRate') return row[key] ? '\u20b9 ' + row[key] : '\u2014';
              if (key === 'recycledAmt' || key === 'virginAmt') return inr(row[key]);
              if (key === 'recycled') return <Pill tone={row.recycled >= 30 ? 'ok' : 'mute'}>{row.recycled}%</Pill>;
              if (key === 'eprCat') return <Pill tone={row.eprCat === 'Category I' ? 'ok' : row.eprCat === 'Category II' ? 'info' : 'mute'}>{row.eprCat}</Pill>;
              return row[key];
            }}
          />
          <p className="kw-auto-note"><Sparkles size={12} aria-hidden="true" />Monthly tonnes, quantities and amounts are auto-calculated from purchase quantity, per-piece weight and rates.</p>
        </div>
      )}

      {active.id === 'cto' && (
        <div className="kw-panel">
          <p className="kw-panel-lead">Each supplier is checked for registration status and the CTE / CTO consent of its operating plant, with the certificate uploaded against the record.</p>
          <Tbl
            min={1240}
            cols={[
              { key: 'supName', label: 'Supplier name' }, { key: 'status', label: 'Supplier status' }, { key: 'reg', label: 'Registration status' },
              { key: 'epr', label: 'EPR certificate no.' }, { key: 'av', label: 'CTO av / NA' }, { key: 'plantNo', label: 'CTO plant no' },
              { key: 'plantName', label: 'CTO plant name' }, { key: 'start', label: 'CTO start date' }, { key: 'valid', label: 'CTO valid upto' }, { key: 'upload', label: 'Upload CTO / CCA' },
            ]}
            rows={wsCtoRows}
            render={(row, key) => {
              if (key === 'supName') return <b className="kw-strong">{row.supName}</b>;
              if (key === 'status') return <Pill>{row.status}</Pill>;
              if (key === 'reg') return <Pill tone={row.reg === 'Active' ? 'ok' : 'warn'}>{row.reg}</Pill>;
              if (key === 'epr' || key === 'plantNo') return <Code>{row[key]}</Code>;
              if (key === 'av') return <Pill tone={row.av === 'Available' ? 'ok' : 'mute'}>{row.av}</Pill>;
              if (key === 'upload') return row.upload === 'Pending' ? <span className="kw-upload-pending"><Upload size={12} aria-hidden="true" />Pending</span> : <span className="kw-upload-ok"><FileText size={12} aria-hidden="true" />{row.upload}</span>;
              return row[key];
            }}
          />
        </div>
      )}

      {active.id === 'summary' && (
        <div className="kw-panel">
          <p className="kw-panel-lead">The auditor validates the captured records and records a finding per component. A single non-compliant component makes the whole SKU non-compliant.</p>
          <div className="kw-sku">
            <div className="kw-sku-head">
              <div><span className="kw-kicker">{plant} \u00b7 KFG-08 / 500 g</span><h4>Ketchup 500 g</h4></div>
              <Pill tone={flagged ? 'warn' : 'ok'}>{flagged ? 'Non-compliant' : 'Compliant'}</Pill>
            </div>
            <ul className="kw-sku-rows">
              {wsSkuComponents.map(component => {
                const bad = findings[component.code];
                return (
                  <li key={component.code}>
                    <span className="kw-sku-name"><Code>{component.code}</Code><b>{component.name}</b><small>{component.pack} packaging</small></span>
                    <div className="kw-toggle" role="group" aria-label={'Finding for ' + component.name}>
                      <button type="button" aria-pressed={!bad} className={!bad ? 'on' : ''} onClick={() => toggle(component.code, false)}>Compliant</button>
                      <button type="button" aria-pressed={bad} className={bad ? 'on bad' : ''} onClick={() => toggle(component.code, true)}>Non-compliant</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className={'kw-sku-result' + (flagged ? ' bad' : '')}>
              {flagged ? <AlertTriangle size={16} aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />}
              <div><b>{flagged} of {wsSkuComponents.length} components flagged</b><p>{flagged ? 'The entire SKU is marked non-compliant and needs reviewer attention.' : 'Every component passed \u2014 the SKU is compliant.'}</p></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function PostAuditView({ onAdvance }) {
  return (
    <>
      <ViewHead
        crumb={['Clients', wsClient.name, 'Post-audit']}
        title="Post-audit review"
        subtitle="Phase 3 reviews the finished audit before it reaches the client \u2014 manager assessment, marking and labelling checks, then handover."
        status={{ text: 'Awaiting review' }}
        action={<button className="kw-btn kw-btn-primary" onClick={onAdvance}>Publish to client<ChevronRight size={14} aria-hidden="true" /></button>}
      />
      <ol className="kw-timeline">
        {wsPostAudit.map((step, index) => (
          <li key={step.title}>
            <span className="kw-timeline-node">{String(index + 1).padStart(2, '0')}</span>
            <div><span className="kw-kicker">{step.caption}</span><h4>{step.title}</h4><p>{step.text}</p></div>
          </li>
        ))}
      </ol>
      <div className="kw-callout"><AlertTriangle size={16} aria-hidden="true" /><p>Completing the onsite audit records a transition to post-audit. Detailed post-audit closure and sign-off are carried out by the authorized audit team.</p></div>
    </>
  );
}

function ConnectView({ findings }) {
  const flagged = wsSkuComponents.filter(component => findings[component.code]).length;
  return (
    <>
      <ViewHead
        crumb={['Clients', wsClient.name, 'Client Connect']}
        title="Client Connect"
        subtitle="Reviewed findings are presented to the client as an illustrated summary, with the audit report ready to download."
        status={{ text: 'Ready to share' }}
        action={<button className="kw-btn kw-btn-primary"><ArrowDownToLine size={14} aria-hidden="true" />Download report</button>}
      />
      <div className="kw-connect-metrics">
        {wsConnectMetrics.map(metric => <article key={metric.label}><span>{metric.label}</span><b>{metric.value}</b><small>{metric.hint}</small></article>)}
      </div>
      <div className="kw-connect-grid">
        <article className="kw-connect-card">
          <div className="kw-card-title"><h4>Recycled vs virgin content</h4><span>Weighted monthly</span></div>
          <div className="kw-bars">
            {wsConnectBars.map(bar => <div key={bar.label}><span>{bar.label}</span><div className="kw-bar-track"><i className={'kw-bar ' + bar.tone} style={{ width: bar.value + '%' }} /></div><b>{bar.value}%</b></div>)}
          </div>
        </article>
        <article className="kw-connect-card">
          <div className="kw-card-title"><h4>Components by EPR category</h4><span>5 components</span></div>
          <div className="kw-bars">
            {wsConnectCategories.map(bar => <div key={bar.label}><span>{bar.label}</span><div className="kw-bar-track"><i className={'kw-bar ' + bar.tone} style={{ width: bar.value + '%' }} /></div><b>{bar.value}%</b></div>)}
          </div>
        </article>
        <article className="kw-connect-card kw-connect-wide">
          <div className="kw-card-title"><h4>SKU status summary</h4><span>Ketchup pouch</span></div>
          <div className="kw-sku-status">
            <div className="kw-sku-status-row"><span>Ketchup 500 g</span><Pill tone={flagged ? 'warn' : 'ok'}>{flagged ? 'Non-compliant' : 'Compliant'}</Pill></div>
            <div className="kw-sku-status-row"><span>Ketchup 250 g</span><Pill tone="ok">Compliant</Pill></div>
          </div>
          <p className="kw-connect-note"><Leaf size={13} aria-hidden="true" />Findings are organised for review only. Final compliance conclusions remain with the authorized audit team.</p>
        </article>
      </div>
    </>
  );
}

function ReportsView() {
  const [selected, setSelected] = useState(0);
  const download = () => {
    const contents = 'client,financial_year,waste_stream,category,status\r\nSample Circular Industries,2026-27,Plastic Waste,PIBO,Sample draft\r\n';
    const url = URL.createObjectURL(new Blob([contents], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kavach-sample-client-directory.csv';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <>
      <ViewHead
        crumb={['Clients', wsClient.name, 'Reports & exports']}
        title="Reports & exports"
        subtitle="Every stage produces a reviewable output, linked to the selected client and financial year."
      />
      <div className="kw-reports">
        <div className="kw-report-list" role="tablist" aria-label="Available exports">
          {wsReports.map((report, index) => (
            <button key={report.name} role="tab" aria-selected={index === selected} className={index === selected ? 'active' : ''} onClick={() => setSelected(index)}>
              <span className="kw-report-file"><FileText size={18} aria-hidden="true" /><small>{report.type}</small></span>
              <span className="kw-report-meta"><b>{report.name}</b><small>{report.desc}</small></span>
              <Eye size={14} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="kw-report-preview">
          <div className="kw-paper">
            <span className="kw-paper-tag">KAVACH \u00b7 SAMPLE {wsReports[selected].type} PREVIEW</span>
            <h4>{wsReports[selected].name}</h4>
            <p>Sample Circular Industries<br />Financial year 2026\u201327 \u00b7 Plastic Waste \u00b7 PIBO</p>
            <hr />
            <div className="kw-paper-row"><span>Client record</span><b>Illustrative example</b></div>
            <div className="kw-paper-row"><span>Output</span><b>{wsReports[selected].type}</b></div>
            <div className="kw-paper-row"><span>Linked plant</span><b>Plant A</b></div>
            <div className="kw-paper-row"><span>Review state</span><b>Sample draft</b></div>
            <p className="kw-paper-note">Illustrative layout only \u2014 not an issued audit report.</p>
          </div>
          <button className="kw-btn kw-btn-primary kw-export" onClick={download}><Download size={13} aria-hidden="true" />Download sample CSV</button>
        </div>
      </div>
    </>
  );
}

export function KavachWorkspace() {
  const [view, setView] = useState('dashboard');
  const [findings, setFindings] = useState({ 'CMP-004': true });
  const toggle = (code, value) => setFindings(previous => ({ ...previous, [code]: value }));
  const advance = () => setView(VIEW_ORDER[Math.min(VIEW_ORDER.indexOf(view) + 1, VIEW_ORDER.length - 1)]);
  const currentStage = wsNav.flatMap(group => group.items).find(item => item.id === view);

  return (
    <section className="kw-section kv-shell" id="kavach-workflow" aria-labelledby="kw-title">
      <div className="kw-intro">
        <div>
          <span className="kw-kicker"><ShieldCheck size={15} aria-hidden="true" />THE WORKSPACE IN DETAIL</span>
          <h2 id="kw-title">Inside a Plastic PIBO audit.</h2>
        </div>
        <p>KAVACH is a working audit platform, not a checklist. Follow one PIBO engagement from client onboarding to the report shared with the client. Every figure below is illustrative sample data.</p>
      </div>

      <div className="kw-flow" aria-label="Audit stages">
        {[['Stage I', 'Client onboarding'], ['Phase 1', 'Pre-audit'], ['Phase 2', 'Onsite audit'], ['Phase 3', 'Post-audit'], ['Reporting', 'Client Connect']].map(([tag, label], index, list) => (
          <React.Fragment key={tag}>
            <span className="kw-flow-step"><b>{tag}</b>{label}</span>
            {index < list.length - 1 && <ChevronRight size={14} aria-hidden="true" className="kw-flow-arrow" />}
          </React.Fragment>
        ))}
      </div>

      <div className="kw-app">
        <header className="kw-topbar">
          <span className="kw-brand"><span className="kw-brand-mark"><ShieldCheck size={17} aria-hidden="true" /></span><b>KAVACH</b><i />Environmental audit workspace</span>
          <span className="kw-topbar-tools">
            <label className="kw-search"><Search size={13} aria-hidden="true" /><input placeholder="Search clients, SKUs, suppliers" aria-label="Search the workspace" /></label>
            <span className="kw-demo-tag">DEMO</span>
            <span className="kw-avatar">AT</span>
          </span>
        </header>
        <div className="kw-body">
          <aside className="kw-side">
            <div className="kw-side-client">
              <span className="kw-side-avatar">SC</span>
              <div><b>{wsClient.name}</b><small>{wsClient.ref} \u00b7 FY {wsClient.year}</small></div>
            </div>
            <p className="kw-side-stream">{wsClient.stream}</p>
            <nav className="kw-nav" aria-label="Workspace sections">
              {wsNav.map(group => (
                <div className="kw-nav-group" key={group.group}>
                  <span className="kw-nav-label">{group.group}</span>
                  {group.items.map(item => {
                    const Icon = NAV_ICONS[item.icon];
                    const isActive = view === item.id;
                    return (
                      <React.Fragment key={item.id}>
                        <button className={'kw-nav-item' + (isActive ? ' active' : '')} aria-current={isActive ? 'page' : undefined} onClick={() => setView(item.id)}>
                          <Icon size={16} aria-hidden="true" /><span>{item.label}</span>{item.tag && <em>{item.tag}</em>}
                        </button>
                        {item.id === 'onsite' && isActive && (
                          <div className="kw-subnav">
                            {ONSITE_MODULES.map(module => <span key={module.id}><i />{module.label}</span>)}
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              ))}
            </nav>
            <div className="kw-side-foot">
              <span><Database size={13} aria-hidden="true" />Role-based access</span>
              <span><ShieldCheck size={13} aria-hidden="true" />Reviewer actions logged</span>
            </div>
          </aside>

          <div className="kw-main">
            {view === 'dashboard' && (
              <>
                <ViewHead crumb={['Workspace', 'Dashboard']} title="Your audit desk" subtitle="A live view of clients, records and audits for the selected financial year." status={{ text: 'FY ' + wsClient.year }} />
                <div className="kw-dash-embed"><KavachDashboard onAddClient={() => setView('onboarding')} /></div>
              </>
            )}
            {view === 'onboarding' && <OnboardingView onAdvance={advance} />}
            {view === 'preaudit' && <PreAuditView onAdvance={advance} />}
            {view === 'onsite' && <OnsiteView findings={findings} toggle={toggle} />}
            {view === 'postaudit' && <PostAuditView onAdvance={advance} />}
            {view === 'connect' && <ConnectView findings={findings} />}
            {view === 'reports' && <ReportsView />}

            {view !== 'dashboard' && view !== 'reports' && (
              <footer className="kw-main-foot">
                <span>{currentStage ? currentStage.label : ''} \u00b7 sample data only</span>
                <button className="kw-btn kw-btn-ghost" onClick={advance}>Next stage<ArrowUpRight size={13} aria-hidden="true" /></button>
              </footer>
            )}
          </div>
        </div>
      </div>

      <div className="kw-notes">
        {[['Structured from the first record', 'Onboarding, pre-audit, onsite and post-audit stages stay connected to one client and financial year.'], ['Evidence stays in context', 'Consents, documents, products, components, suppliers and purchases live beside their checks and remarks.'], ['Outputs ready to share', 'Engagement letters, validation PDFs, onsite tables and the client summary export in one place.']].map(([title, text]) => (
          <article key={title}><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <p className="kw-disclaimer">Interactive concept preview. Figures, clients, suppliers, quantities and rates are fictional and do not represent actual operational or compliance data.</p>
    </section>
  );
}

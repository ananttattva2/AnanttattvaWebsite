import React, { useState } from 'react';
import { ArrowDownToLine, ArrowRight, Building2, Check, ChevronDown, ClipboardCheck, FileCheck2, Layers3, ListChecks, MonitorCheck, ScanLine, ShieldCheck } from 'lucide-react';
import { handbookSteps, onboardingRecords, onsiteChecks, sampleComponents } from '../kavach-handbook';
import './kavach-handbook.css';

const stepIcons = [Building2, MonitorCheck, ScanLine, ClipboardCheck, Layers3];
const plants = ['Plant A', 'Plant B', 'Plant C'];
const preAudit = [
  ['Client identity and contacts', 'Confirm the company, registered category and the people responsible for the audit.'],
  ['Addresses and supporting documents', 'Review the client’s records together and flag missing or inconsistent information.'],
  ['Consents and production details', 'Check the plant list and clarify consent or capacity details ahead of the site visit.'],
];
const postAudit = [
  ['Manager review', 'Review the product assessment, component findings and the auditor’s SKU-level decision.'],
  ['Marking and labelling', 'Have the compliance team assess the applicable marking and labelling details.'],
  ['Client handover', 'Prepare the reviewed summary for Client Connect, where the client can view the findings and download the report.'],
];

function ReviewList({ items }) {
  return <ol className="kh-review-list">{items.map(([title, text]) => (
    <li key={title}><FileCheck2 size={20} aria-hidden="true" /><div><h4>{title}</h4><p>{text}</p></div></li>
  ))}</ol>;
}

function SkuExample({ findings, onChange }) {
  return (
    <div className="kh-sku">
      <div className="kh-sku-heading">
        <div><span className="kh-kicker">SAMPLE · PLANT A</span><h4>Ketchup 500 g</h4></div>
        <span>Finished good: Ketchup pouch<br />Example pack sizes: 250 g and 500 g</span>
      </div>
      <p>Change a component finding to see how it affects the overall SKU result.</p>
      <div className="kh-table-wrap" data-lenis-prevent tabIndex={0} aria-label="Sample SKU component table">
        <table className="kh-table">
          <thead><tr><th scope="col">Component</th><th scope="col">Packaging</th><th scope="col">Finding</th></tr></thead>
          <tbody>{sampleComponents.map(component => (
            <tr key={component.code}>
              <td><small>{component.code}</small>{component.name}</td><td>{component.packaging}</td>
              <td>
                <select aria-label={`Finding for ${component.name}`} value={findings[component.code] ? 'non-compliant' : 'compliant'} onChange={event => onChange(component.code, event.target.value === 'non-compliant')}>
                  <option value="compliant">Compliant</option><option value="non-compliant">Non-compliant</option>
                </select>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

function SkuResult({ count }) {
  return <div className="kh-result" role="status">
    <div><strong>Sample SKU result</strong><p>{count} of {sampleComponents.length} components flagged. One non-compliant component flags the entire SKU.</p></div>
    <span className={count ? 'kh-badge kh-badge-flag' : 'kh-badge'}>{count ? 'Non-compliant' : 'Compliant'}</span>
  </div>;
}

function downloadSample(findings) {
  const flagged = Object.values(findings).some(Boolean);
  const rows = [
    ['KAVACH sample report', 'Illustrative data'],
    ['Plant', 'Plant A'],
    ['SKU', 'Ketchup 500 g'],
    ['SKU status', flagged ? 'Non-compliant' : 'Compliant'],
    [],
    ['Component code', 'Component', 'Packaging type', 'Finding'],
    ...sampleComponents.map(({ code, name, packaging }) => [code, name, packaging, findings[code] ? 'Non-compliant' : 'Compliant']),
  ];
  const csv = rows.map(row => row.map(value => '"' + value.replaceAll('"', '""') + '"').join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kavach-sample-audit-report.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function KavachHandbook() {
  const [active, setActive] = useState(0);
  const [plant, setPlant] = useState(plants[0]);
  const [check, setCheck] = useState(0);
  const [findings, setFindings] = useState({ 'CMP-002': true });
  const step = handbookSteps[active];
  const auditCheck = onsiteChecks[check];
  const flagged = sampleComponents.filter(({ code }) => findings[code]).length;

  const handleTabKey = event => {
    const last = handbookSteps.length - 1;
    const next = { Home: 0, End: last, ArrowRight: (active + 1) % (last + 1), ArrowLeft: (active + last) % (last + 1) }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`kh-tab-${next}`)?.focus();
  };

  return (
    <section className="kh-section kv-shell" id="kavach-workflow" aria-labelledby="kh-title">
      <div className="kh-intro">
        <div><span className="kh-kicker"><ShieldCheck size={16} aria-hidden="true" /> KAVACH HANDBOOK</span><h2 id="kh-title">From onboarding to Client Connect.</h2></div>
        <p>Explore a Plastic PIBO audit from the first client record to the report. All records in this walkthrough are examples.</p>
      </div>
      <details className="kh-scope">
        <summary>Handbook coverage <ChevronDown size={17} aria-hidden="true" /></summary>
        <p><strong>Handbook topics:</strong> Plastic, PWP, Battery Waste, End-of-Life Vehicles and Used Oil.</p>
        <p><strong>Plastic index:</strong> PIBO, PWP, Paper, Metal, Glass and Sanitary Waste. This walkthrough follows the PIBO path.</p>
      </details>
      <div className="kh-workspace">
        <div className="kh-tabs" role="tablist" aria-label="Handbook steps" aria-orientation="horizontal" data-lenis-prevent>
          {handbookSteps.map(({ label, stage }, index) => {
            const Icon = stepIcons[index];
            return <button key={label} id={`kh-tab-${index}`} role="tab" type="button" aria-selected={index === active} aria-controls="kh-panel" tabIndex={index === active ? 0 : -1} onKeyDown={handleTabKey} onClick={() => setActive(index)}>
              <Icon size={18} aria-hidden="true" /><span><small>{stage}</small>{label}</span>
            </button>;
          })}
        </div>
        <div id="kh-panel" role="tabpanel" aria-labelledby={`kh-tab-${active}`} tabIndex={0} className="kh-panel">
          <div className="kh-panel-heading"><span className="kh-kicker">{step.stage}</span><h3>{step.title}</h3><p>{step.description}</p></div>
          {active === 0 && <div className="kh-records">{onboardingRecords.map(({ title, fields }) => (
            <article key={title}><h4>{title}</h4><ul className="kh-fields">{fields.map(field => <li key={field}>{field}</li>)}</ul></article>
          ))}</div>}
          {active === 1 && <ReviewList items={preAudit} />}
          {active === 2 && (
            <>
              <div className="kh-onsite">
                <div className="kh-checks" role="group" aria-label="Onsite audit checks">
                  {onsiteChecks.map(({ title }, index) => <button key={title} type="button" aria-pressed={check === index} onClick={() => setCheck(index)}>{title}<ArrowRight size={15} aria-hidden="true" /></button>)}
                </div>
                <div className="kh-check-detail">
                  <label className="kh-plant-select">Plant
                    <select value={plant} onChange={event => setPlant(event.target.value)}>{plants.map(item => <option key={item}>{item}</option>)}</select>
                  </label>
                  <h4>{auditCheck.title}</h4>
                  <p>{auditCheck.description}</p>
                  <details key={check} className="kh-field-detail"><summary>View captured fields <ChevronDown size={16} aria-hidden="true" /></summary><ul className="kh-fields">{auditCheck.fields.map(field => <li key={field}>{field}</li>)}</ul></details>
                  {plant === 'Plant A' && (check === 1 || check === 6) && <>
                    <SkuExample findings={findings} onChange={(code, value) => setFindings(previous => ({ ...previous, [code]: value }))} />
                    <SkuResult count={flagged} />
                  </>}
                  {plant !== 'Plant A' && <p className="kh-example-note">Example SKU records are provided for Plant A.</p>}
                </div>
              </div>
            </>
          )}
          {active === 3 && <ReviewList items={postAudit} />}
          {active === 4 && (
            <div className="kh-report">
              <div className="kh-report-caption"><span className="kh-kicker"><ListChecks size={16} aria-hidden="true" /> SAMPLE AUDIT REPORT</span><h4>Plant A · Ketchup 500 g</h4></div>
              <dl className="kh-metrics"><div><dt>Components reviewed</dt><dd>{sampleComponents.length}</dd></div><div><dt>Compliant</dt><dd>{sampleComponents.length - flagged}</dd></div><div><dt>Flagged</dt><dd>{flagged}</dd></div></dl>
              <SkuResult count={flagged} />
              <button type="button" className="kh-download" onClick={() => downloadSample(findings)}><ArrowDownToLine size={17} aria-hidden="true" /> Download sample report (CSV)</button>
            </div>
          )}
          {active < handbookSteps.length - 1 && <button type="button" className="kh-next" onClick={() => {
            setActive(active + 1);
            document.getElementById(`kh-tab-${active + 1}`)?.focus();
          }}><Check size={16} aria-hidden="true" /> Continue to {handbookSteps[active + 1].label}<ArrowRight size={17} aria-hidden="true" /></button>}
        </div>
      </div>
    </section>
  );
}

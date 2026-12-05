export const handbookSteps = [
  { label: 'Onboarding', stage: 'Stage I', title: 'Build the client record', description: 'Capture the company, its supporting documents and its plants before the audit begins.' },
  { label: 'Pre-audit', stage: 'Stage II · Phase 1', title: 'Verify the record with the client', description: 'Walk through the information on a virtual call. Flag discrepancies and record clarifications before the site visit.' },
  { label: 'Onsite audit', stage: 'Stage II · Phase 2', title: 'Review one plant at a time', description: 'Select a plant from onboarding, verify its original consents, and connect each finished SKU to its packaging components, suppliers and procurement records.' },
  { label: 'Post-audit', stage: 'Stage II · Phase 3', title: 'Review findings before release', description: 'The manager reviews the product assessment and the auditor’s SKU decisions. The compliance team checks marking and labelling before sharing the report.' },
  { label: 'Client Connect', stage: 'Reporting', title: 'Share the findings with the client', description: 'Client Connect presents the reviewed findings as an infographic and makes the report available for download.' },
];

export const onboardingRecords = [
  { title: 'Company identity', fields: ['Trade name', 'Legal name', 'Group name', 'Company type', 'PIBO category'] },
  { title: 'People and addresses', fields: ['Authorized person details', 'Contact person details', 'Company addresses'] },
  { title: 'Documents and MSME', fields: ['GST', 'CIN', 'PAN', 'Factory licence', 'EPR certificate', 'MSME details'] },
  { title: 'Plant and consent records', fields: ['CTE details', 'CTO / CCA details', 'Production capacity', 'Additional plant details', 'Regulations covered by the CTO'] },
];

export const onsiteChecks = [
  {
    title: 'Verify plant consents',
    description: 'Compare the original CTE and CTO/CCA for the selected plant with the consent records collected during onboarding. Record each verification and any discrepancies.',
    fields: ['Original CTE', 'Original CTO / CCA', 'Consent verification', 'Auditor remarks'],
  },
  {
    title: 'Product compliance',
    description: 'Map finished goods and pack sizes to packaging components and their suppliers. Generate a component or supplier code when one is missing. Record primary, secondary or tertiary packaging, industry and supplier classifications.',
    fields: ['System code', 'FG code', 'FG description', 'SKU pack quantity', 'SKU UOM', 'Product image', 'Generate component code', 'Component code', 'Component description', 'Component image', 'Packaging type', 'Industry category', 'Generate supplier code', 'Supplier code', 'Supplier name', 'Supplier state', 'Supplier type', 'Supplier category'],
  },
  {
    title: 'Supplier compliance',
    description: 'Record registered or unregistered status and capture the EPR certificate number for registered suppliers. For food-grade components, collect the FSSAI licence number and its validity date.',
    fields: ['System code', 'Component code', 'Component description', 'Supplier name', 'Supplier state', 'Supplier status', 'Food grade', 'EPR certificate number', 'FSSAI licence number', 'FSSAI valid up to'],
  },
  {
    title: 'Component details',
    description: 'Compare the client-declared polymer with the actual material and polymer code identified during audit. Capture the EPR category, container capacity for Category I, or the material subtype for Category II, such as carry bags or non-woven material.',
    fields: ['System code', 'SKU code', 'Component code', 'Component description', 'Supplier name', 'Declared polymer type', 'Observed component polymer', 'Polymer code', 'EPR category (I / II / III)', 'Category II type', 'Container capacity', 'Monolayer / multilayer', 'Thickness (microns)'],
  },
  {
    title: 'Procurement data',
    description: 'Record monthly purchases from invoices in their original units, such as kg, rolls or pieces. Use per-piece weight where applicable to normalize quantities into metric tonnes, then record recycled and virgin quantities and rates for forecasting.',
    fields: ['System code', 'SKU code', 'Supplier name', 'Component code', 'Component description', 'Declared polymer type', 'Observed component polymer', 'EPR category', 'Invoice date', 'Purchase quantity', 'Purchase UOM', 'Per-piece weight', 'Per-piece weight UOM', 'Monthly purchase (MT)', 'Recycled percentage', 'Recycled quantity', 'Recycled rate', 'Recycled amount (calculated)', 'Virgin rate', 'Virgin quantity', 'Virgin amount (calculated)', 'RC % mentioned'],
  },
  {
    title: 'Supplier CTO check',
    description: 'Check supplier registration and supporting CTE and CTO/CCA records for the relevant plant. Capture the consent dates and upload a copy of the available CTO/CCA.',
    fields: ['Supplier name', 'Supplier status', 'Registration status', 'EPR certificate number', 'CTO availability', 'CTO plant number', 'CTO plant name', 'CTO start date', 'CTO valid up to', 'Upload CTO / CCA'],
  },
  {
    title: 'Summary report',
    description: 'The auditor validates the captured records, adds remarks and reviews the result at SKU level. If one component is non-compliant, the whole SKU is non-compliant.',
    fields: ['SKU', 'Component findings', 'Auditor remarks', 'Overall SKU status'],
  },
];

export const sampleComponents = [
  { name: 'Ketchup Laminate 415g new print 2025', packaging: 'Primary', code: 'CMP-001' },
  { name: 'Ketchup Cap Red PP', packaging: 'Primary', code: 'CMP-002' },
  { name: 'Corrugated Box Retailer Pack', packaging: 'Secondary', code: 'CMP-003' },
  { name: 'BOPP Tape – Dream March 2025', packaging: 'Secondary', code: 'CMP-004' },
  { name: 'Shrink Wrap – LDPE PCR', packaging: 'Tertiary', code: 'CMP-005' },
];

// Data for the KAVACH audit workspace showcase. All records are illustrative samples.

export const wsNav = [
  { group: 'Overview', items: [{ id: 'dashboard', label: 'Dashboard', icon: 'gauge' }] },
  {
    group: 'Client setup',
    items: [
      { id: 'onboarding', label: 'Client Onboarding', tag: 'Stage I', icon: 'building' },
      { id: 'preaudit', label: 'Pre-Audit', tag: 'Phase 1', icon: 'clipboard' },
    ],
  },
  {
    group: 'Audit',
    items: [
      { id: 'onsite', label: 'Onsite Audit', tag: 'Phase 2', icon: 'scan' },
      { id: 'postaudit', label: 'Post-Audit', tag: 'Phase 3', icon: 'check' },
    ],
  },
  {
    group: 'Output',
    items: [
      { id: 'connect', label: 'Client Connect', tag: 'Reporting', icon: 'layers' },
      { id: 'reports', label: 'Reports & Exports', icon: 'files' },
    ],
  },
];

export const wsClient = {
  name: 'Sample Circular Industries',
  ref: 'CL-2026-014',
  year: '2026\u201327',
  stream: 'Plastic Waste \u00b7 PIBO',
  category: 'Brand Owner / Producer',
  coordinator: 'demo@example.com',
  plants: ['Plant A', 'Plant B', 'Plant C'],
};

export const wsOnboarding = [
  {
    id: 'identity',
    icon: 'building',
    title: 'Company identity',
    caption: 'Registered identity and PIBO category',
    fields: [
      { label: 'Trade name', value: 'Sample Circular' },
      { label: 'Legal name', value: 'Sample Circular Industries Pvt. Ltd.' },
      { label: 'Group name', value: 'Sample Group' },
      { label: 'Company type', value: 'Private Limited' },
      { label: 'PIBO category', value: 'Brand Owner / Producer' },
      { label: 'Financial year', value: '2026\u201327' },
    ],
  },
  {
    id: 'people',
    icon: 'users',
    title: 'People & addresses',
    caption: 'Authorised, coordinating and location records',
    fields: [
      { label: 'Authorised person', value: 'R. Mehta \u00b7 Director' },
      { label: 'Contact person', value: 'Sample Coordinator' },
      { label: 'Registered address', value: 'Sample registered office, Mumbai, MH' },
      { label: 'Communication address', value: 'Same as registered office' },
      { label: 'Contact email', value: 'demo@example.com' },
      { label: 'Contact phone', value: '+91 \u2022\u2022\u2022\u2022\u2022 \u2022\u2022\u2022120' },
    ],
  },
  {
    id: 'documents',
    icon: 'folder',
    title: 'Documents & MSME',
    caption: 'Statutory records captured against the client',
    fields: [
      { label: 'GSTIN', value: '27ABCDE\u2022\u2022\u2022\u2022\u20221Z5' },
      { label: 'CIN', value: 'U12345MH2020PTC000000' },
      { label: 'PAN', value: 'ABCDE1234F' },
      { label: 'Factory licence', value: 'MH/FS/2024/0000 \u00b7 valid' },
      { label: 'EPR certificate', value: 'EPR/PL/2025/0000 \u00b7 valid' },
      { label: 'MSME (Udyam)', value: 'Registered \u00b7 Micro' },
    ],
  },
  {
    id: 'consents',
    icon: 'mapPin',
    title: 'Plant & consent records',
    caption: 'Each plant is audited individually onsite',
    fields: [
      { label: 'Plants', value: 'Plant A \u00b7 Plant B \u00b7 Plant C' },
      { label: 'CTE', value: 'Consent to Establish \u00b7 captured' },
      { label: 'CTO / CCA', value: 'Consent to Operate \u00b7 captured' },
      { label: 'Production capacity', value: 'Sample capacity per plant' },
      { label: 'Regulations covered', value: 'Listed against the CTO' },
      { label: 'Additional details', value: 'Plant-specific notes' },
    ],
  },
];

export const wsPreAudit = [
  { name: 'Engagement letter', status: 'Verified', note: 'Scope, audited entity and financial year confirmed on the review call.' },
  { name: 'Client basic information', status: 'Verified', note: 'Identity, PIBO category and coordinating contact validated.' },
  { name: 'Company address', status: 'Verified', note: 'Registered and communication addresses matched the shared records.' },
  { name: 'Company documents', status: 'In review', note: 'Certificate values and validity reviewed; remarks to be recorded.' },
  { name: 'CTE & CTO / CCA', status: 'Pending', note: 'Consent records and validity to be checked before the site visit.' },
];

export const wsConsentDocs = [
  { doc: 'Consent to Establish (CTE)', ref: 'CTE/MH/2021/0000', issued: '12 Mar 2021', valid: '11 Mar 2031', status: 'Verified' },
  { doc: 'Consent to Operate (CTO / CCA)', ref: 'CTO/MH/2023/0000', issued: '04 Jul 2023', valid: '03 Jul 2028', status: 'Verified' },
  { doc: 'EPR registration certificate', ref: 'EPR/PL/2025/0000', issued: '18 Jan 2025', valid: '17 Jan 2030', status: 'In review' },
  { doc: 'Factory licence', ref: 'MH/FS/2024/0000', issued: '09 Feb 2024', valid: '08 Feb 2029', status: 'Verified' },
];

export const wsProductColumns = [
  'System code', 'FG code', 'FG description', 'SKU pack qty', 'SKU UOM', 'Product image',
  'Component code', 'Component description', 'Component image', 'Packaging type', 'Industry category',
  'Supplier code', 'Supplier name', 'Supplier state', 'Supplier type', 'Supplier category',
];

export const wsProductRows = [
  { sys: 'SYS-1001', fg: 'KFG-08', fgName: 'Ketchup pouch', qty: '500', uom: 'g', comp: 'CMP-001', compName: 'Ketchup Laminate 415g new print 2025', pack: 'Primary', industry: 'Food & Beverage', sup: 'SUP-11', supName: 'Sample Flexibles Pvt. Ltd.', state: 'Maharashtra', supType: 'Contract Manufacturer', supCat: 'Producer' },
  { sys: 'SYS-1002', fg: 'KFG-08', fgName: 'Ketchup pouch', qty: '500', uom: 'g', comp: 'CMP-002', compName: 'Ketchup Cap Red PP', pack: 'Primary', industry: 'Food & Beverage', sup: 'SUP-12', supName: 'Sample Closures', state: 'Gujarat', supType: 'Contract Manufacturer', supCat: 'Importer' },
  { sys: 'SYS-1003', fg: 'KFG-08', fgName: 'Ketchup pouch', qty: '500', uom: 'g', comp: 'CMP-003', compName: 'Corrugated Box Retailer Pack', pack: 'Secondary', industry: 'Food & Beverage', sup: 'SUP-13', supName: 'Sample Packaging Works', state: 'Maharashtra', supType: 'Co-Packaging', supCat: 'Brand Owner' },
  { sys: 'SYS-1004', fg: 'KFG-08', fgName: 'Ketchup pouch', qty: '500', uom: 'g', comp: 'CMP-004', compName: 'BOPP Tape \u2013 Dream March 2025', pack: 'Secondary', industry: 'Food & Beverage', sup: 'SUP-14', supName: 'Sample Tapes', state: 'Delhi', supType: 'Co-processor', supCat: 'Producer' },
  { sys: 'SYS-1005', fg: 'KFG-08', fgName: 'Ketchup pouch', qty: '500', uom: 'g', comp: 'CMP-005', compName: 'Shrink Wrap \u2013 LDPE PCR', pack: 'Tertiary', industry: 'Food & Beverage', sup: 'SUP-15', supName: 'Sample Films', state: 'Tamil Nadu', supType: 'Contract Manufacturer', supCat: 'Producer' },
];

export const wsSupplierColumns = [
  'System code', 'Component code', 'Component description', 'Supplier name', 'Supplier state',
  'Supplier status', 'Food grade', 'EPR certificate number', 'FSSAI lic no', 'FSSAI valid upto',
];

export const wsSupplierRows = [
  { sys: 'SYS-1001', comp: 'CMP-001', compName: 'Ketchup Laminate 415g new print 2025', supName: 'Sample Flexibles Pvt. Ltd.', state: 'Maharashtra', status: 'Registered', grade: 'Food', epr: 'EPR/PL/2025/0001', fssai: '10012345678901', fssaiValid: '31 Dec 2027' },
  { sys: 'SYS-1002', comp: 'CMP-002', compName: 'Ketchup Cap Red PP', supName: 'Sample Closures', state: 'Gujarat', status: 'Registered', grade: 'Food', epr: 'EPR/PL/2025/0002', fssai: '10098765432109', fssaiValid: '30 Jun 2028' },
  { sys: 'SYS-1003', comp: 'CMP-003', compName: 'Corrugated Box Retailer Pack', supName: 'Sample Packaging Works', state: 'Maharashtra', status: 'Registered', grade: 'Non-Food', epr: 'EPR/PL/2025/0003', fssai: '\u2014', fssaiValid: '\u2014' },
  { sys: 'SYS-1004', comp: 'CMP-004', compName: 'BOPP Tape \u2013 Dream March 2025', supName: 'Sample Tapes', state: 'Delhi', status: 'Unregistered', grade: 'Non-Food', epr: '\u2014', fssai: '\u2014', fssaiValid: '\u2014' },
  { sys: 'SYS-1005', comp: 'CMP-005', compName: 'Shrink Wrap \u2013 LDPE PCR', supName: 'Sample Films', state: 'Tamil Nadu', status: 'Registered', grade: 'Non-Food', epr: 'EPR/PL/2025/0005', fssai: '\u2014', fssaiValid: '\u2014' },
];

export const wsComponentColumns = [
  'System code', 'SKU code', 'Component code', 'Component description', 'Supplier name', 'Polymer type (declared)',
  'Component polymer (observed)', 'Polymer code', 'Category of EPR', 'Category II type', 'Container capacity',
  'Monolayer / multilayer', 'Thickness (micron)',
];

export const wsComponentRows = [
  { sys: 'SYS-1001', sku: 'KFG-08 / 500 g', comp: 'CMP-001', compName: 'Ketchup Laminate 415g new print 2025', supName: 'Sample Flexibles Pvt. Ltd.', declared: 'PET / PE laminate', observed: 'Multi-layer PET-PE', polyCode: 'MLP-04', eprCat: 'Category I', cat2: '\u2014', capacity: '415 g', layers: 'Multilayer', thickness: '62', flag: true },
  { sys: 'SYS-1002', sku: 'KFG-08 / 500 g', comp: 'CMP-002', compName: 'Ketchup Cap Red PP', supName: 'Sample Closures', declared: 'PP', observed: 'Polypropylene', polyCode: 'PP-02', eprCat: 'Category I', cat2: '\u2014', capacity: '12 g', layers: 'Monolayer', thickness: '\u2014', flag: false },
  { sys: 'SYS-1003', sku: 'KFG-08 / 500 g', comp: 'CMP-003', compName: 'Corrugated Box Retailer Pack', supName: 'Sample Packaging Works', declared: 'Paper', observed: 'Corrugated fibre board', polyCode: '\u2014', eprCat: 'Category III', cat2: '\u2014', capacity: '\u2014', layers: '\u2014', thickness: '\u2014', flag: false },
  { sys: 'SYS-1004', sku: 'KFG-08 / 500 g', comp: 'CMP-004', compName: 'BOPP Tape \u2013 Dream March 2025', supName: 'Sample Tapes', declared: 'BOPP', observed: 'BOPP film', polyCode: 'BOPP-01', eprCat: 'Category II', cat2: 'Plastic material', capacity: '\u2014', layers: 'Multilayer', thickness: '38', flag: false },
  { sys: 'SYS-1005', sku: 'KFG-08 / 500 g', comp: 'CMP-005', compName: 'Shrink Wrap \u2013 LDPE PCR', supName: 'Sample Films', declared: 'LDPE (PCR)', observed: 'LDPE \u00b7 post-consumer recycled', polyCode: 'LDPE-03', eprCat: 'Category II', cat2: 'Non-woven', capacity: '\u2014', layers: 'Monolayer', thickness: '25', flag: false },
];

export const wsProcurementColumns = [
  'System code', 'SKU code', 'Supplier name', 'Component code', 'Component description', 'Polymer type',
  'Category of EPR', 'Invoice date', 'Purchase qty', 'UOM', 'Per piece weight', 'PPW UOM',
  'Monthly purchase (MT)', 'Recycled %', 'Recycled qty', 'Recycled rate', 'Recycled amount', 'Virgin rate', 'Virgin qty', 'Virgin amount', 'RC %',
];

// Raw inputs; derived columns (MT, quantities, amounts) are computed in the view.
export const wsProcurementRows = [
  { sys: 'SYS-1001', sku: 'KFG-08 / 500 g', supName: 'Sample Flexibles Pvt. Ltd.', comp: 'CMP-001', compName: 'Ketchup Laminate 415g new print 2025', polymer: 'Perfectly multi-layer', eprCat: 'Category I', date: '02 Jul 2026', qty: 3600, uom: 'kg', ppw: 0, ppwUom: '\u2014', recycled: 30, recycledRate: 85, virginRate: 120, rc: '30%' },
  { sys: 'SYS-1002', sku: 'KFG-08 / 500 g', supName: 'Sample Closures', comp: 'CMP-002', compName: 'Ketchup Cap Red PP', polymer: 'PP', eprCat: 'Category I', date: '02 Jul 2026', qty: 90000, uom: 'pcs', ppw: 2.1, ppwUom: 'g', recycled: 20, recycledRate: 92, virginRate: 128, rc: '20%' },
  { sys: 'SYS-1003', sku: 'KFG-08 / 500 g', supName: 'Sample Packaging Works', comp: 'CMP-003', compName: 'Corrugated Box Retailer Pack', polymer: 'Paper', eprCat: 'Category III', date: '05 Jul 2026', qty: 12000, uom: 'pcs', ppw: 350, ppwUom: 'g', recycled: 60, recycledRate: 18, virginRate: 26, rc: '60%' },
  { sys: 'SYS-1004', sku: 'KFG-08 / 500 g', supName: 'Sample Tapes', comp: 'CMP-004', compName: 'BOPP Tape \u2013 Dream March 2025', polymer: 'BOPP', eprCat: 'Category II', date: '08 Jul 2026', qty: 640, uom: 'rolls', ppw: 500, ppwUom: 'g', recycled: 0, recycledRate: 0, virginRate: 150, rc: '0%' },
  { sys: 'SYS-1005', sku: 'KFG-08 / 500 g', supName: 'Sample Films', comp: 'CMP-005', compName: 'Shrink Wrap \u2013 LDPE PCR', polymer: 'LDPE (PCR)', eprCat: 'Category II', date: '10 Jul 2026', qty: 1500, uom: 'kg', ppw: 0, ppwUom: '\u2014', recycled: 100, recycledRate: 78, virginRate: 0, rc: '100%' },
];

export const wsCtoColumns = [
  'Supplier name', 'Supplier status', 'Registration status', 'EPR certificate number', 'CTO av/NA',
  'CTO plant no', 'CTO plant name', 'CTO start date', 'CTO valid upto', 'Upload CTO / CCA',
];

export const wsCtoRows = [
  { supName: 'Sample Flexibles Pvt. Ltd.', status: 'Registered', reg: 'Active', epr: 'EPR/PL/2025/0001', av: 'Available', plantNo: 'PL-001', plantName: 'Sample Flexibles Unit I', start: '04 Jul 2023', valid: '03 Jul 2028', upload: 'CTO-0001.pdf' },
  { supName: 'Sample Closures', status: 'Registered', reg: 'Active', epr: 'EPR/PL/2025/0002', av: 'Available', plantNo: 'PL-002', plantName: 'Sample Closures Unit I', start: '11 Jan 2024', valid: '10 Jan 2029', upload: 'CTO-0002.pdf' },
  { supName: 'Sample Packaging Works', status: 'Registered', reg: 'Active', epr: 'EPR/PL/2025/0003', av: 'Available', plantNo: 'PL-003', plantName: 'Sample Packaging Unit', start: '22 May 2022', valid: '21 May 2027', upload: 'CTO-0003.pdf' },
  { supName: 'Sample Tapes', status: 'Unregistered', reg: 'Pending', epr: '\u2014', av: 'Not applicable', plantNo: '\u2014', plantName: '\u2014', start: '\u2014', valid: '\u2014', upload: 'Pending' },
  { supName: 'Sample Films', status: 'Registered', reg: 'Active', epr: 'EPR/PL/2025/0005', av: 'Available', plantNo: 'PL-005', plantName: 'Sample Films Unit', start: '30 Sep 2023', valid: '29 Sep 2028', upload: 'CTO-0005.pdf' },
];

export const wsSkuComponents = [
  { code: 'CMP-001', name: 'Ketchup Laminate 415g new print 2025', pack: 'Primary' },
  { code: 'CMP-002', name: 'Ketchup Cap Red PP', pack: 'Primary' },
  { code: 'CMP-003', name: 'Corrugated Box Retailer Pack', pack: 'Secondary' },
  { code: 'CMP-004', name: 'BOPP Tape \u2013 Dream March 2025', pack: 'Secondary' },
  { code: 'CMP-005', name: 'Shrink Wrap \u2013 LDPE PCR', pack: 'Tertiary' },
];

export const wsPostAudit = [
  { title: 'Manager review', caption: 'Product assessment', text: 'The manager reviews the product assessment derived from the onsite data and confirms the SKU-level decisions recorded by the auditor.' },
  { title: 'Marking & labelling', caption: 'Compliance team', text: 'The compliance team verifies marking and labelling details of each component against the applicable requirements.' },
  { title: 'Client handover', caption: 'Client Connect', text: 'Reviewed findings are published to Client Connect as an infographic summary with the audit report available for download.' },
];

export const wsConnectMetrics = [
  { label: 'SKUs assessed', value: '2', hint: 'Ketchup pouch \u00b7 250 g & 500 g' },
  { label: 'Components mapped', value: '5', hint: 'Across the 500 g SKU' },
  { label: 'Recycled content', value: '34%', hint: 'Weighted monthly average' },
  { label: 'Flagged SKUs', value: '1', hint: 'Needs reviewer attention' },
];

export const wsConnectBars = [
  { label: 'Recycled', value: 34, tone: 'teal' },
  { label: 'Virgin', value: 66, tone: 'slate' },
];

export const wsConnectCategories = [
  { label: 'Category I', value: 52, tone: 'teal' },
  { label: 'Category II', value: 31, tone: 'aqua' },
  { label: 'Category III', value: 17, tone: 'sand' },
];

export const wsReports = [
  { name: 'Client directory', type: 'CSV', desc: 'Searchable list of saved clients' },
  { name: 'Engagement letter', type: 'PDF', desc: 'Scope, entity & financial year' },
  { name: 'Pre-audit validation', type: 'PDF', desc: 'Review checks, status & remarks' },
  { name: 'Onsite summary', type: 'PDF', desc: 'Consolidated onsite findings' },
  { name: 'Onsite audit tables', type: 'Excel', desc: 'Products, components & procurement' },
  { name: 'Compliance report', type: 'PDF', desc: 'SKU-level result shared with the client' },
];

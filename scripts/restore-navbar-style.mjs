import fs from 'node:fs';
const file='src/components/SiteHeader.jsx';let s=fs.readFileSync(file,'utf8');
s=s.replace("import { navigationLinks", "import { countries } from '../data';\nimport { navigationLinks");
s=s.replace('const [servicesOpen',"const [languageOpen, setLanguageOpen] = useState(false);\n  const [query, setQuery] = useState('');\n  const [locale, setLocale] = useState({flag:'🇮🇳',code:'EN'});\n  const [servicesOpen");
s=s.replace('setMobileOpen(false);\n      }','setMobileOpen(false);\n        setLanguageOpen(false);\n      }');
s=s.replace("if (event.key !== 'Escape') return;", "if (event.key !== 'Escape') return;\n      setLanguageOpen(false);");
s=s.replace('setServicesOpen(open => !open);','setLanguageOpen(false);\n    setServicesOpen(open => !open);');
s=s.replace('<div className="advisory-header-actions">',`<div className="advisory-header-actions">
        <a className="agent-button" href="#ai"><svg viewBox="0 0 28 28" fill="currentColor" aria-hidden="true"><path d="m3 2 8 5v8l-8-5Zm11 3 9 5-8 4-4-3Zm-1 10 12-3-2 8-9 3 3-6-5 1-3 8-5-4 3-9 6 3Z"/></svg>Agent</a>
        <button className="locale-button" aria-label="Select location and language" aria-expanded={languageOpen} onClick={()=>{setLanguageOpen(open=>!open);setServicesOpen(false)}}><span>{locale.flag==='🇮🇳'?<img src="/assets/flag-india.svg" alt="India"/>:locale.flag}</span>{locale.code}</button>`);
s=s.replace('    </header>','    </header>\n    {languageOpen && <div className="language-popover" data-lenis-prevent><h3>Select location &amp; language</h3><div className="language-search"><input aria-label="Search location or language" placeholder="Search" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="country-list">{countries.filter(c=>c.join(\' \').toLowerCase().includes(query.toLowerCase())).map(([flag,country,lang])=><button key={country} onClick={()=>{setLocale({flag,code:lang===\'English\'?\'EN\':lang===\'हिन्दी\'?\'HI\':lang.slice(0,2).toUpperCase()});setLanguageOpen(false)}}><span>{flag}</span>{country}<small>{lang}</small></button>)}</div></div>}');
fs.writeFileSync(file,s);
const css='src/style.css';s=fs.readFileSync(css,'utf8');s=s.replaceAll('#ff790017','#ffffff0d').replaceAll('#ff8a22','#a78bff').replaceAll('#c65b00','#673de6').replaceAll('#fff3e7','#f0eff6').replaceAll('#ff7900','#dedee3').replaceAll('#fff0e2','#f0eff6').replaceAll('#bd5800','#673de6');
s+=`\n/* Restore the original Hostinger navigation styling; retain the requested content. */
.advisory-header header{gap:40px}
.advisory-header .anant-logo{width:185px;max-height:60px}
.advisory-nav{margin-left:0;justify-content:flex-start;gap:30px;font-size:16px;font-weight:400}
.services-toggle{font-weight:400}
.advisory-nav>a:hover,.services-toggle:hover{color:inherit;opacity:.75}
.advisory-header-actions{margin-left:auto;gap:34px;font-size:16px;font-weight:700}
.services-dropdown{background:#030303;border-color:#303033;border-radius:16px;padding:24px;box-shadow:0 25px 60px #0005}
.services-dropdown.has-submenu{width:calc(100vw - 100px);max-width:1600px;grid-template-columns:280px 1fr;gap:36px}
.services-primary-list>a,.services-primary-list>button{border-radius:25px;padding:10px 16px;font-size:14px}
.services-primary-list>button.selected{background:#29292b;color:#f4f4f4}
.services-primary-list>a:hover,.services-primary-list>button:hover{background:#29292b;color:#f4f4f4}
.light .services-primary-list>button.selected,.light .services-primary-list>a:hover,.light .services-primary-list>button:hover{background:#f0eff6;color:#1d1e20}
.waste-submenu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 30px;padding:12px 0 12px 30px;border-left-color:#ffffff26}
.waste-submenu>p,.waste-submenu>a.all-waste-services{grid-column:1/-1}
.waste-submenu>a{align-items:flex-start;padding:10px 0;font-size:14px;border-radius:0}
.waste-submenu>a:hover{background:transparent;color:#a78bff}
.light .waste-submenu>a:hover{background:transparent;color:#673de6}
.waste-submenu>a.all-waste-services{font-weight:500}
@media(max-width:1250px){.advisory-header header{gap:25px;padding:0 30px}.advisory-nav{font-size:14px;gap:20px}.advisory-header-actions{gap:23px;font-size:14px}.advisory-header .anant-logo{width:160px}.services-dropdown.has-submenu{grid-template-columns:240px 1fr;gap:25px}.waste-submenu{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px 20px}}
@media(max-width:1100px) and (min-width:901px){.advisory-nav{gap:14px;font-size:13px}.advisory-header header{gap:20px;padding:0 22px}.advisory-header .anant-logo{width:145px}.advisory-header-actions{gap:15px}.advisory-header .agent-button{padding:9px 12px;font-size:13px;gap:7px}.advisory-header .agent-button svg{width:20px;height:20px}}
@media(max-width:900px){.advisory-header header{padding:0 22px;gap:20px}.advisory-header .anant-logo{width:170px}.advisory-header-actions{gap:20px}.advisory-nav{margin:0;font-size:16px;gap:0}.services-dropdown,.services-dropdown.has-submenu{background:#fff;color:#1d1e20;padding:12px;width:100%;max-width:100%;display:block;border:1px solid #dedee3;box-shadow:none}.services-primary-list>button.selected,.services-primary-list>a:hover,.services-primary-list>button:hover{background:#f0eff6;color:#1d1e20}.waste-submenu{display:block;padding:8px 0 8px 16px;border-left:1px solid #dedee3}.waste-submenu>a{font-size:13px;padding:12px 4px}.waste-submenu>a:hover{color:#673de6}.waste-submenu>a.all-waste-services{border-color:#dedee3;color:#673de6}}
@media(max-width:700px){.advisory-header header{padding:0 19px}.advisory-header-actions{gap:14px}.advisory-header .anant-logo{width:160px}.advisory-header .agent-button{display:none}}
`;
fs.writeFileSync(css,s);

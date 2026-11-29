
import { useMemo, useState } from 'react';
import './App.css';
import DeliveryControls from './DeliveryControls';
type Project = {
  id: string;
  name: string;
  area: string;
  method: string;
  owner: string;
  stage: string;
  progress: number;
  rag: 'On Track' | 'At Risk' | 'Off Track';
  forecast: string;
  dependency: string;
  budget: string;
  update: string;
  milestones: { name: string; date: string; status: string }[];
  risks: string[];
};

const initialProjects: Project[] = [
  {
    id: 'INV-001', name: 'Inventory Accuracy', area: 'Store Operations',
    method: 'Agile', owner: 'P. Sharma', stage: 'UAT', progress: 78,
    rag: 'At Risk', forecast: '18 Dec 2026', dependency: 'Store data validation',
    budget: '₹42L', update: 'UAT defects need closure before pilot readiness.',
    milestones: [
      { name: 'Requirements sign-off', date: '12 Nov 2026', status: 'Done' },
      { name: 'System integration testing', date: '27 Nov 2026', status: 'Done' },
      { name: 'UAT sign-off', date: '10 Dec 2026', status: 'At Risk' },
      { name: 'Pilot go-live', date: '18 Dec 2026', status: 'Upcoming' },
    ],
    risks: ['Open UAT defects may delay pilot', 'Store data validation is a dependency'],
  },
  {
    id: 'INV-002', name: 'Store Replenishment', area: 'Supply Chain',
    method: 'Waterfall', owner: 'R. Mehta', stage: 'Development', progress: 56,
    rag: 'On Track', forecast: '22 Jan 2027', dependency: 'ERP interface',
    budget: '₹68L', update: 'Development progressing against the approved baseline.',
    milestones: [
      { name: 'Requirements baseline', date: '05 Nov 2026', status: 'Done' },
      { name: 'Solution design', date: '20 Nov 2026', status: 'Done' },
      { name: 'Development complete', date: '30 Dec 2026', status: 'Upcoming' },
      { name: 'Production release', date: '22 Jan 2027', status: 'Upcoming' },
    ],
    risks: ['ERP interface testing needs coordination'],
  },
  {
    id: 'INV-003', name: 'Warehouse Visibility', area: 'Warehouse',
    method: 'Hybrid', owner: 'A. Jacob', stage: 'Testing', progress: 84,
    rag: 'On Track', forecast: '14 Dec 2026', dependency: 'Scanner certification',
    budget: '₹55L', update: 'Testing is progressing; certification remains a key checkpoint.',
    milestones: [
      { name: 'Design approval', date: '02 Nov 2026', status: 'Done' },
      { name: 'Build completion', date: '20 Nov 2026', status: 'Done' },
      { name: 'End-to-end testing', date: '08 Dec 2026', status: 'Upcoming' },
      { name: 'Release', date: '14 Dec 2026', status: 'Upcoming' },
    ],
    risks: ['Scanner certification must complete before release'],
  },
  {
    id: 'INV-004', name: 'Demand Forecasting', area: 'Planning & Analytics',
    method: 'Scrum', owner: 'N. Kakkar', stage: 'Discovery', progress: 22,
    rag: 'Off Track', forecast: '12 Feb 2027', dependency: 'Historical sales data',
    budget: '₹76L', update: 'Data readiness and scope clarification require attention.',
    milestones: [
      { name: 'Stakeholder discovery', date: '25 Nov 2026', status: 'At Risk' },
      { name: 'Data readiness review', date: '05 Dec 2026', status: 'Upcoming' },
      { name: 'Model prototype', date: '15 Jan 2027', status: 'Upcoming' },
      { name: 'Pilot', date: '12 Feb 2027', status: 'Upcoming' },
    ],
    risks: ['Historical sales data availability is unconfirmed', 'Scope sign-off is pending'],
  },
  {
    id: 'INV-005', name: 'Returns Optimisation', area: 'Store Operations',
    method: 'Agile', owner: 'S. Kapoor', stage: 'Design', progress: 40,
    rag: 'On Track', forecast: '28 Jan 2027', dependency: 'Returns policy approval',
    budget: '₹31L', update: 'Design workshops completed; policy approval is next.',
    milestones: [
      { name: 'Discovery', date: '18 Nov 2026', status: 'Done' },
      { name: 'Design sign-off', date: '08 Dec 2026', status: 'Upcoming' },
      { name: 'Sprint delivery', date: '08 Jan 2027', status: 'Upcoming' },
      { name: 'Pilot', date: '28 Jan 2027', status: 'Upcoming' },
    ],
    risks: ['Policy approval required before build'],
  },
  {
    id: 'INV-006', name: 'Supplier Portal Refresh', area: 'Procurement',
    method: 'Waterfall', owner: 'M. Fernandes', stage: 'Go-Live', progress: 96,
    rag: 'On Track', forecast: '04 Dec 2026', dependency: 'Final business sign-off',
    budget: '₹49L', update: 'Release readiness checks are nearing completion.',
    milestones: [
      { name: 'Build completion', date: '15 Nov 2026', status: 'Done' },
      { name: 'Business acceptance', date: '27 Nov 2026', status: 'Done' },
      { name: 'Release readiness', date: '02 Dec 2026', status: 'Upcoming' },
      { name: 'Go-live', date: '04 Dec 2026', status: 'Upcoming' },
    ],
    risks: ['Final business sign-off is required'],
  },
];

const methods = ['Agile', 'Waterfall', 'Hybrid', 'Scrum'];
const stages = ['Discovery', 'Design', 'Development', 'Testing', 'UAT', 'Go-Live'];
const ragClass = (rag: string) => rag.toLowerCase().replace(' ', '-');

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [selectedId, setSelectedId] = useState('INV-001');
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState('All methods');
  const [stageFilter, setStageFilter] = useState('All stages');
  const [healthFilter, setHealthFilter] = useState('All health');
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
const [, setAuditLog] = useState<
  { action: string; entity: string; detail: string; at: string }[]
>([]);
  const filtered = useMemo(() => projects.filter(p =>
    `${p.id} ${p.name} ${p.owner} ${p.area}`.toLowerCase().includes(search.toLowerCase()) &&
    (methodFilter === 'All methods' || p.method === methodFilter) &&
    (stageFilter === 'All stages' || p.stage === stageFilter) &&
    (healthFilter === 'All health' || p.rag === healthFilter)
  ), [projects, search, methodFilter, stageFilter, healthFilter]);

  const selected = projects.find(p => p.id === selectedId) ?? filtered[0];
  const onTrack = projects.filter(p => p.rag === 'On Track').length;
  const atRisk = projects.filter(p => p.rag === 'At Risk').length;
  const offTrack = projects.filter(p => p.rag === 'Off Track').length;
  const average = Math.round(projects.reduce((s, p) => s + p.progress, 0) / Math.max(projects.length, 1));

  function createProject() {
    if (!newName.trim()) return;
    const id = `INV-${String(projects.length + 1).padStart(3, '0')}`;
    const project: Project = {
      id, name: newName.trim(), area: 'New Initiative', method: 'Agile',
      owner: newOwner.trim() || 'Unassigned', stage: 'Discovery', progress: 0,
      rag: 'On Track', forecast: 'TBD', dependency: 'Not assessed',
      budget: 'TBD', update: 'New synthetic demo project. Baseline assessment pending.',
      milestones: [{ name: 'Discovery & baseline', date: 'TBD', status: 'Upcoming' }],
      risks: ['Initial risk assessment pending'],
    };
    setProjects(prev => [...prev, project]);
    setSelectedId(id);
    setNewName('');
    setNewOwner('');
    setShowCreate(false);
    setActiveNav('Project Portfolio');
  }
function handleImportProjects(rows: Record<string, string>[]) {
  const imported: Project[] = rows.map(row => ({
    id: row.id,
    name: row.name,
    area: row.area,
    method: row.method,
    owner: row.owner,
    stage: row.stage,
    progress: Number(row.progress),
    rag: row.rag as Project['rag'],
    forecast: row.forecast || 'TBD',
    dependency: row.dependency || 'Not assessed',
    budget: row.budget || 'TBD',
    update: 'Imported synthetic demo project. Validate baseline and ownership.',
    milestones: [
      { name: 'Initial baseline review', date: 'TBD', status: 'Upcoming' }
    ],
    risks: []
  }));

  setProjects(prev => [...prev, ...imported]);

  if (imported.length > 0) {
    setSelectedId(imported[0].id);
    setActiveNav('Project Portfolio');
  }
}
  function changeProgress(id: string, progress: number) {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, progress } : p));
  }

  function renderWorkspace() {
    const title = activeNav;
    const allMilestones = projects.flatMap(project => project.milestones.map(m => ({ ...m, projectId: project.id, projectName: project.name, owner: project.owner, rag: project.rag })));
    const allRisks = projects.flatMap(project => project.risks.map((risk, index) => ({ risk, index, projectId: project.id, projectName: project.name, owner: project.owner, rag: project.rag })));
    const openProject = (id: string) => { setSelectedId(id); setActiveNav('Project Portfolio'); };
    const workspaceIntro: Record<string, string> = {
      'Project Portfolio': 'Search, inspect and open fictional retail technology initiatives.',
      'Inventory Programs': 'A focused view of store, warehouse and inventory-related programmes.',
      'Method Comparison': 'Compare the current synthetic portfolio by delivery approach.',
      'Milestones & Timeline': 'Review milestone dates and delivery checkpoints across the portfolio.',
      'RAID & Dependencies': 'Review recorded demo risks and dependencies, with clear ownership.',
      'Forecast & Analytics': 'Explore illustrative progress and forecast dates. These are not predictions from live data.',
      'AI Summaries': 'Rule-based summaries generated from the synthetic fields in this prototype; no live AI model is connected.',
      'Reports': 'Prepare a print-ready report from the current synthetic portfolio.'
    };
    return <section className="workspace-page">
      <div className="workspace-page-heading"><div><span className="eyebrow">RETAIL IT · SYNTHETIC WORKSPACE</span><h2>{title}</h2><p>{workspaceIntro[title] ?? 'Explore the retail IT command centre.'}</p></div>
        <div className="heading-actions"><button className="secondary-button" onClick={() => window.print()}>Export view</button><button className="primary-button" onClick={() => setShowCreate(true)}>＋ New project</button></div>
      </div>
      {title === 'Project Portfolio' && <>
        <div className="workspace-toolbar"><input aria-label="Search projects" placeholder="Search projects, owners or IDs..." value={search} onChange={e => setSearch(e.target.value)} /><select aria-label="Filter health" value={healthFilter} onChange={e => setHealthFilter(e.target.value)}><option>All health</option><option>On Track</option><option>At Risk</option><option>Off Track</option></select><select aria-label="Filter stage" value={stageFilter} onChange={e => setStageFilter(e.target.value)}><option>All stages</option>{stages.map(s => <option key={s}>{s}</option>)}</select><button className="secondary-button" onClick={() => {setSearch('');setHealthFilter('All health');setStageFilter('All stages');setMethodFilter('All methods');}}>Reset</button></div>
        <div className="workspace-card-grid">{filtered.map(p => <button className="workspace-project-card" key={p.id} onClick={() => setSelectedId(p.id)}><div className="project-card-top"><span className="method-tag">{p.id}</span><span className={`rag-badge ${ragClass(p.rag)}`}><i />{p.rag}</span></div><h3>{p.name}</h3><p>{p.area} · {p.owner}</p><div className="workspace-progress"><span style={{width:`${p.progress}%`}} /></div><div className="project-card-bottom"><span>{p.progress}% complete</span><span>{p.forecast}</span></div><small>Stage: {p.stage} · Method: {p.method}</small></button>)}</div>
        {selected && <div className="panel workspace-selected"><div><span className="eyebrow">SELECTED PROJECT · {selected.id}</span><h3>{selected.name}</h3><p>{selected.update}</p></div><label>Progress <strong>{selected.progress}%</strong><input type="range" min="0" max="100" value={selected.progress} onChange={e => changeProgress(selected.id, Number(e.target.value))} /></label></div>}
      </>}
      {title === 'Inventory Programs' && <div className="workspace-card-grid">{projects.filter(p => /inventory|store|warehouse|returns/i.test(`${p.name} ${p.area}`)).map(p => <button className="workspace-project-card" key={p.id} onClick={() => openProject(p.id)}><div className="project-card-top"><span className="method-tag">{p.id}</span><span className={`rag-badge ${ragClass(p.rag)}`}><i />{p.rag}</span></div><h3>{p.name}</h3><p>{p.area}</p><div className="workspace-progress"><span style={{width:`${p.progress}%`}} /></div><div className="project-card-bottom"><span>{p.progress}% complete</span><span>{p.forecast}</span></div></button>)}</div>}
      {title === 'Method Comparison' && <div className="workspace-card-grid">{methods.map((method, i) => { const group = projects.filter(p => p.method === method); const avg = group.length ? Math.round(group.reduce((sum,p) => sum+p.progress,0)/group.length) : 0; return <div className="panel method-card" key={method}><div className="method-card-title"><span className={`legend-swatch swatch-${i}`} /><h3>{method}</h3></div><strong className="method-card-number">{group.length}</strong><p>projects using this method</p><div className="workspace-progress"><span style={{width:`${avg}%`}} /></div><div className="project-card-bottom"><span>Average completion</span><strong>{avg}%</strong></div>{group.map(p => <button className="simple-list-row" key={p.id} onClick={() => openProject(p.id)}>{p.name}<span>{p.progress}%</span></button>)}</div>})}</div>}
      {title === 'Milestones & Timeline' && <div className="panel"><div className="workspace-table-wrap"><table><thead><tr><th>MILESTONE</th><th>PROJECT</th><th>DATE</th><th>OWNER</th><th>STATUS</th></tr></thead><tbody>{allMilestones.map((m, i) => <tr key={`${m.projectId}-${m.name}-${i}`}><td>{m.name}</td><td><button className="text-link" onClick={() => openProject(m.projectId)}>{m.projectName}</button></td><td>{m.date}</td><td>{m.owner}</td><td><span className={`milestone-status ${m.status.toLowerCase().replace(' ','-')}`}>{m.status}</span></td></tr>)}</tbody></table></div></div>}

      {title === 'RAID & Dependencies' && (
        <DeliveryControls
          projects={projects.map(p => ({
            id: p.id,
            name: p.name,
            owner: p.owner,
            progress: p.progress,
            milestones: p.milestones
          }))}
          onAudit={(action, entity, detail) => {
            setAuditLog(prev => [
              ...prev,
              {
                action,
                entity,
                detail,
                at: new Date().toISOString()
              }
            ]);
          }}
          onImportProjects={handleImportProjects}
        />
      )}

      {title === 'Forecast & Analytics' && <><div className="workspace-metrics"><div className="kpi-card"><span>Portfolio projects</span><strong>{projects.length}</strong></div><div className="kpi-card"><span>Average completion</span><strong>{average}%</strong></div><div className="kpi-card"><span>Forecast dates available</span><strong>{projects.filter(p => p.forecast !== 'TBD').length}</strong></div><div className="kpi-card"><span>Illustrative budget total</span><strong>{projects.reduce((sum,p) => sum + (Number(p.budget.replace(/[^0-9.]/g,'')) || 0),0)}L</strong></div></div><div className="panel"><div className="panel-heading"><div><h2>Project forecast overview</h2><p>Sorted by forecast date; not a predictive model.</p></div></div><div className="workspace-table-wrap"><table><thead><tr><th>PROJECT</th><th>PROGRESS</th><th>HEALTH</th><th>FORECAST</th><th>DEPENDENCY</th></tr></thead><tbody>{[...projects].sort((a,b) => (a.forecast === 'TBD' ? Infinity : new Date(a.forecast).getTime()) - (b.forecast === 'TBD' ? Infinity : new Date(b.forecast).getTime())).map(p => <tr key={p.id}><td><button className="text-link" onClick={() => openProject(p.id)}>{p.name}</button></td><td>{p.progress}%</td><td>{p.rag}</td><td>{p.forecast}</td><td>{p.dependency}</td></tr>)}</tbody></table></div></div></>}
      {title === 'AI Summaries' && <div className="workspace-card-grid">{projects.map(p => <div className="panel summary-card" key={p.id}><div className="project-card-top"><span className="method-tag">{p.id}</span><span className={`rag-badge ${ragClass(p.rag)}`}><i />{p.rag}</span></div><h3>{p.name}</h3><p>{p.update}</p><div className="ai-summary-callout"><strong>Suggested leadership action</strong><p>{p.rag==='Off Track'?'Agree a recovery plan and confirm the data dependency owner.':p.rag==='At Risk'?'Request a dated closure plan and review the next checkpoint.':'Validate the next milestone and confirm dependency ownership.'}</p></div><button className="text-link" onClick={() => openProject(p.id)}>View source project →</button></div>)}<div className="panel-footer full-span">Rule-based summaries only. No live AI model is connected; verify all source fields before acting.</div></div>}
      {title === 'Reports' && <div className="panel report-panel"><div className="panel-heading"><div><h2>Portfolio report</h2><p>Print or save this synthetic summary as PDF using your browser.</p></div></div><div className="workspace-metrics"><div><span>Total projects</span><strong>{projects.length}</strong></div><div><span>On track</span><strong>{onTrack}</strong></div><div><span>At risk</span><strong>{atRisk}</strong></div><div><span>Off track</span><strong>{offTrack}</strong></div><div><span>Average completion</span><strong>{average}%</strong></div></div><div className="report-actions"><button className="primary-button" onClick={() => window.print()}>Print / Save PDF</button><button className="secondary-button" onClick={() => { const csv = ['ID,Project,Area,Method,Owner,Stage,Progress,Health,Forecast,Budget,Dependency', ...projects.map(p => [p.id,p.name,p.area,p.method,p.owner,p.stage,p.progress,p.rag,p.forecast,p.budget,p.dependency].map(v => `"${String(v).replaceAll('"','""')}"`).join(','))].join('\n'); const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href=url; a.download='retail-it-synthetic-portfolio.csv'; a.click(); URL.revokeObjectURL(url); }}>Export CSV</button></div><p className="panel-footer">All figures are synthetic and for demonstration only.</p></div>}
    </section>;
  }

  const navItems = [
    { icon: '◫', label: 'Dashboard' },
    { icon: '▤', label: 'Project Portfolio' },
    { icon: '▦', label: 'Inventory Programs' },
    { icon: '⇄', label: 'Method Comparison' },
    { icon: '◷', label: 'Milestones & Timeline' },
    { icon: '⚑', label: 'RAID & Dependencies' },
    { icon: '⌁', label: 'Forecast & Analytics' },
    { icon: '✧', label: 'AI Summaries' },
    { icon: '▧', label: 'Reports' },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">R<span>+</span></div>
          <div><strong>Retail IT</strong><small>COMMAND CENTER</small></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace workspace-trigger" aria-expanded={showWorkspaceMenu} onClick={() => setShowWorkspaceMenu(v => !v)}><span className="workspace-dot" /> Portfolio Overview <span className="chevron">⌄</span></button>
        {showWorkspaceMenu && <div className="sidebar-popover workspace-popover"><strong>Workspaces</strong><button onClick={() => {setActiveNav('Dashboard');setShowWorkspaceMenu(false);}}>Portfolio Overview <span>Active</span></button><button onClick={() => {setActiveNav('Inventory Programs');setShowWorkspaceMenu(false);}}>Inventory Programs</button><small>Demo workspace · synthetic data only</small></div>}
        <div className="nav-label">MAIN MENU</div>
        <nav>
          {navItems.map(item => (
            <button key={item.label} className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
              onClick={() => setActiveNav(item.label)}>
              <span className="nav-icon">{item.icon}</span><span>{item.label}</span>
              {item.label === 'RAID & Dependencies' && <span className="nav-count">{projects.reduce((s,p) => s + p.risks.length, 0)}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="demo-tag"><span /> DEMO ENVIRONMENT</div>
          <div className="profile-wrap"><button className="profile profile-trigger" aria-expanded={showProfileMenu} onClick={() => setShowProfileMenu(v => !v)}><span className="avatar">PM</span><span><strong>Portfolio Manager</strong><small>Demo Workspace</small></span><span className="chevron">•••</span></button>{showProfileMenu && <div className="sidebar-popover profile-popover"><strong>Demo profile</strong><p>Portfolio Manager</p><button onClick={() => {setActiveNav('Reports');setShowProfileMenu(false);}}>Open reports</button><button onClick={() => {setShowProfileMenu(false);setShowNotifications(true);}}>View notifications</button><small>No account or company systems connected.</small></div>}</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>{activeNav}</strong></div>
          <div className="top-actions">
            <span className="demo-pill">SYNTHETIC DATA</span>
            <div className="notification-wrap"><button className="icon-button" title="Notifications" aria-label="Open notifications" aria-expanded={showNotifications} onClick={() => setShowNotifications(v => !v)}>♧<i /></button>{showNotifications && <div className="notification-panel"><div className="notification-heading"><strong>Notifications</strong><button onClick={() => setShowNotifications(false)} aria-label="Close notifications">×</button></div><p className="notification-subtitle">Synthetic demo alerts</p>{projects.filter(p => p.rag !== 'On Track').map(p => <button className="notification-item" key={p.id} onClick={() => {setSelectedId(p.id);setActiveNav('Project Portfolio');setShowNotifications(false);}}><span className={`rag-dot ${ragClass(p.rag)}`} /><span><strong>{p.name}</strong><small>{p.rag} · {p.id}</small><em>{p.update}</em></span></button>)}{projects.every(p => p.rag === 'On Track') && <p className="empty-notifications">No active demo alerts.</p>}<div className="panel-footer">Generated from synthetic project health fields.</div></div>}</div>
            <button className="avatar small-avatar top-profile-trigger" title="Open demo profile" onClick={() => setShowProfileMenu(v => !v)}>PM</button>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div><div className="eyebrow">PORTFOLIO INTELLIGENCE <span>•</span> NOVEMBER 2026</div>
              <h1>{activeNav === 'Dashboard' ? 'Executive Dashboard' : activeNav}</h1>
              <p>{activeNav === 'Dashboard' ? 'One view of delivery health, milestones, dependencies and forecast risk.' : 'Explore this workspace using fictional retail IT portfolio data.'}</p></div>
            <div className="heading-actions"><button className="secondary-button" onClick={() => window.print()}>↧ Export view</button>
              <button className="primary-button" onClick={() => setShowCreate(true)}>＋ New project</button></div>
          </section>

          {activeNav === 'Dashboard' ? <>
          <section className="filter-bar">
            <div className="filter-caption"><span>☷</span> FILTERS</div>
            <label><span>DELIVERY METHOD</span><select value={methodFilter} onChange={e => setMethodFilter(e.target.value)}><option>All methods</option>{methods.map(m => <option key={m}>{m}</option>)}</select></label>
            <label><span>PROJECT STAGE</span><select value={stageFilter} onChange={e => setStageFilter(e.target.value)}><option>All stages</option>{stages.map(s => <option key={s}>{s}</option>)}</select></label>
            <label><span>HEALTH STATUS</span><select value={healthFilter} onChange={e => setHealthFilter(e.target.value)}><option>All health</option><option>On Track</option><option>At Risk</option><option>Off Track</option></select></label>
            <label className="search-filter"><span>SEARCH PORTFOLIO</span><div className="search-box">⌕ <input placeholder="Project, owner, ID..." value={search} onChange={e => setSearch(e.target.value)} /></div></label>
            <button className="reset-button" onClick={() => {setMethodFilter('All methods');setStageFilter('All stages');setHealthFilter('All health');setSearch('');}}>Reset</button>
          </section>

          <section className="kpi-grid">
            <div className="kpi-card"><div className="kpi-top"><span>Total Projects</span><span className="kpi-icon blue">▤</span></div><div className="kpi-value">{projects.length}<span className="kpi-note"> initiatives</span></div><div className="kpi-foot"><span className="neutral-dot" /> Across {new Set(projects.map(p => p.area)).size} business areas</div></div>
            <div className="kpi-card"><div className="kpi-top"><span>On Track</span><span className="kpi-icon green">↗</span></div><div className="kpi-value">{onTrack}<span className="kpi-note"> / {projects.length}</span></div><div className="kpi-foot"><span className="green-text">● {Math.round(onTrack / Math.max(projects.length,1)*100)}%</span> portfolio health</div></div>
            <div className="kpi-card"><div className="kpi-top"><span>At Risk</span><span className="kpi-icon amber">△</span></div><div className="kpi-value">{atRisk}<span className="kpi-note"> projects</span></div><div className="kpi-foot"><span className="amber-text">● Attention required</span></div></div>
            <div className="kpi-card"><div className="kpi-top"><span>Off Track</span><span className="kpi-icon red">↘</span></div><div className="kpi-value">{offTrack}<span className="kpi-note"> projects</span></div><div className="kpi-foot"><span className="red-text">● Recovery plan needed</span></div></div>
            <div className="kpi-card"><div className="kpi-top"><span>Avg. Completion</span><span className="kpi-icon purple">◴</span></div><div className="kpi-value">{average}<span className="kpi-note">%</span></div><div className="mini-progress"><span style={{width:`${average}%`}} /></div><div className="kpi-foot">Across current portfolio</div></div>
          </section>

          <section className="overview-grid">
            <div className="panel delivery-panel">
              <div className="panel-heading"><div><h2>Delivery Method Overview</h2><p>Project distribution by delivery approach</p></div><span className="panel-menu">•••</span></div>
              <div className="method-content">
                <div className="donut-wrap"><div className="donut"><div className="donut-inner"><strong>{projects.length}</strong><small>PROJECTS</small></div></div></div>
                <div className="method-legend">{methods.map((m, i) => {const count = projects.filter(p => p.method === m).length; return <div className="legend-row" key={m}><span className={`legend-swatch swatch-${i}`} /><span className="legend-name">{m}</span><strong>{count}</strong><small>{Math.round(count / Math.max(projects.length,1)*100)}%</small></div>})}</div>
              </div>
              <div className="panel-footer">Method selection is descriptive demo data, not a delivery recommendation.</div>
            </div>

            <div className="panel health-panel">
              <div className="panel-heading"><div><h2>Portfolio Health</h2><p>Current RAG status distribution</p></div><span className="status-live"><span /> DEMO</span></div>
              <div className="health-summary"><div><strong>{projects.length}</strong><span>Total initiatives</span></div><div><strong>{Math.round(onTrack/Math.max(projects.length,1)*100)}%</strong><span>On-track ratio</span></div></div>
              {[['On Track',onTrack,'green'],['At Risk',atRisk,'amber'],['Off Track',offTrack,'red']].map(([name,count,color]) => <div className="health-row" key={name as string}><div><span className={`health-dot ${color}`} />{name}<strong>{count}</strong></div><div className="health-track"><span className={color as string} style={{width:`${Number(count)/Math.max(projects.length,1)*100}%`}} /></div></div>)}
              <div className="health-insight"><span>✧</span><div><strong>Leadership focus</strong><p>Review recovery actions for off-track work and unblock dependencies on at-risk projects.</p></div></div>
            </div>

            <div className="panel method-table-panel">
              <div className="panel-heading"><div><h2>Method Performance</h2><p>Average completion by approach</p></div><span className="panel-menu">•••</span></div>
              <div className="method-table"><div className="method-table-head"><span>METHOD</span><span>PROJECTS</span><span>AVG. PROGRESS</span></div>
                {methods.map((m,i) => {const group = projects.filter(p => p.method === m); const avg = group.length ? Math.round(group.reduce((s,p)=>s+p.progress,0)/group.length):0;return <div className="method-table-row" key={m}><span><i className={`legend-swatch swatch-${i}`} />{m}</span><strong>{group.length}</strong><div className="table-progress"><div><span style={{width:`${avg}%`}} /></div><small>{avg}%</small></div></div>})}
              </div>
              <div className="panel-footer">Completion percentage alone does not indicate delivery effectiveness.</div>
            </div>

            <div className="panel forecast-panel">
              <div className="panel-heading"><div><h2>Delivery Outlook</h2><p>Upcoming forecast milestones</p></div><span className="kpi-icon purple">◷</span></div>
              <div className="outlook-stat"><strong>{projects.filter(p => p.forecast !== 'TBD').length}</strong><span>projects with a forecast date</span></div>
              <div className="outlook-date-list">{projects.filter(p => p.forecast !== 'TBD').slice().sort((a,b)=>new Date(a.forecast).getTime()-new Date(b.forecast).getTime()).slice(0,4).map(p=><button className="outlook-item" key={p.id} onClick={()=>setSelectedId(p.id)}><span className="outlook-date">{p.forecast.split(' ').slice(0,2).join(' ')}</span><span className="outlook-name">{p.name}<small>{p.id}</small></span><span className={`rag-dot ${ragClass(p.rag)}`} /></button>)}</div>
              <div className="panel-footer">Forecasts are illustrative and require validation against a real baseline.</div>
            </div>
          </section>

          <section className="panel portfolio-panel">
            <div className="portfolio-heading"><div><h2>Project Portfolio</h2><p>Explore initiatives and open a project to inspect its delivery details.</p></div><div className="table-actions"><span className="result-count">{filtered.length} of {projects.length} projects</span><button className="secondary-button compact" onClick={() => setShowCreate(true)}>＋ Add project</button></div></div>
            <div className="table-scroll"><table><thead><tr><th>PROJECT / ID</th><th>DELIVERY METHOD</th><th>OWNER</th><th>STAGE</th><th>PROGRESS</th><th>HEALTH</th><th>FORECAST</th><th>DEPENDENCY</th><th></th></tr></thead>
              <tbody>{filtered.map(p=><tr key={p.id} className={selected?.id===p.id?'selected-row':''} onClick={()=>setSelectedId(p.id)}><td><div className="project-cell"><span className="project-avatar">{p.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</span><div><strong>{p.name}</strong><small>{p.id} · {p.area}</small></div></div></td><td><span className="method-tag">{p.method}</span></td><td><span className="owner-cell"><span className="avatar owner-avatar">{p.owner.split(' ').map(w=>w[0]).join('')}</span>{p.owner}</span></td><td><span className="stage-tag">{p.stage}</span></td><td><div className="progress-cell"><div className="table-progress-track"><span style={{width:`${p.progress}%`}} /></div><small>{p.progress}%</small></div></td><td><span className={`rag-badge ${ragClass(p.rag)}`}><i />{p.rag}</span></td><td className="forecast-cell">{p.forecast}</td><td className="dependency-cell">{p.dependency}</td><td><button className="row-open" title="Open details" onClick={e=>{e.stopPropagation();setSelectedId(p.id)}}>↗</button></td></tr>)}</tbody></table>
              {filtered.length===0&&<div className="empty-state">No projects match these filters. Try resetting the filters.</div>}
            </div>
            <div className="table-bottom"><span>Demo data · Fictional projects, dates and owners</span><button onClick={()=>setActiveNav('Project Portfolio')}>View portfolio <span>→</span></button></div>
          </section>

          {selected && <section className="detail-grid">
            <div className="panel detail-main">
              <div className="panel-heading"><div><div className="eyebrow">PROJECT DETAIL · {selected.id}</div><h2>{selected.name}</h2><p>{selected.area} <span>·</span> {selected.method} delivery</p></div><span className={`rag-badge ${ragClass(selected.rag)}`}><i />{selected.rag}</span></div>
              <div className="detail-stats"><div><span>PROJECT OWNER</span><strong>{selected.owner}</strong></div><div><span>CURRENT STAGE</span><strong>{selected.stage}</strong></div><div><span>FORECAST COMPLETION</span><strong>{selected.forecast}</strong></div><div><span>ILLUSTRATIVE BUDGET</span><strong>{selected.budget}</strong></div></div>
              <div className="progress-detail"><div><span>Reported completion</span><strong>{selected.progress}%</strong></div><input aria-label="Adjust demo project progress" type="range" min="0" max="100" value={selected.progress} onChange={e=>changeProgress(selected.id,Number(e.target.value))}/><small>Interactive demo control — changes are held in browser memory only.</small></div>
              <div className="detail-section"><h3>Milestones & timeline</h3>{selected.milestones.map((m,i)=><div className="milestone" key={m.name}><div className={`milestone-icon ${m.status.toLowerCase().replace(' ','-')}`}>{m.status==='Done'?'✓':m.status==='At Risk'?'!':'·'}</div><div className="milestone-info"><strong>{m.name}</strong><small>{m.date}</small></div><span className={`milestone-status ${m.status.toLowerCase().replace(' ','-')}`}>{m.status}</span></div>)}</div>
            </div>
            <div className="panel detail-side">
              <div className="panel-heading"><div><h2>AI-assisted summary</h2><p>Rule-based demo, not a live AI model</p></div><span className="ai-sparkle">✧</span></div>
              <div className="ai-summary-label">LATEST PROJECT UPDATE</div><p className="ai-summary-text">{selected.update}</p>
              <div className="ai-summary-callout"><strong>Suggested leadership action</strong><p>{selected.rag==='Off Track'?'Agree a recovery plan, confirm scope and assign an accountable owner for the key data dependency.':selected.rag==='At Risk'?'Request a dated UAT closure plan and confirm the dependency owner before the next checkpoint.':'Validate the next milestone and confirm that the named dependency has an accountable owner.'}</p></div>
              <div className="detail-section"><h3>Risks & dependencies <span className="risk-count">{selected.risks.length}</span></h3>{selected.risks.map((r,i)=><div className="risk-item" key={r}><span className="risk-symbol">{i===0?'!':'↳'}</span><span>{r}</span></div>)}</div>
              <div className="data-caveat">ⓘ Summary generated from illustrative fields. Verify all facts and dates before making decisions.</div>
            </div>
          </section>}

          </> : renderWorkspace()}

          <footer className="page-footer"><span>Retail IT Command Center <b>•</b> Independent prototype</span><span>Data last refreshed: local demo session <b>•</b> No company systems connected</span></footer>
        </div>
      </main>

      {showCreate && <div className="modal-backdrop" onClick={()=>setShowCreate(false)}><div className="create-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><h2>Create demo project</h2><p>Add a fictional initiative to the local portfolio.</p></div><button className="modal-close" onClick={()=>setShowCreate(false)}>×</button></div><label>PROJECT NAME<input autoFocus value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. Store Experience Upgrade" /></label><label>PROJECT OWNER<input value={newOwner} onChange={e=>setNewOwner(e.target.value)} placeholder="e.g. A. Kumar" /></label><div className="modal-note">New projects start at Discovery with an unassessed baseline. No data is sent to a server.</div><div className="modal-actions"><button className="secondary-button" onClick={()=>setShowCreate(false)}>Cancel</button><button className="primary-button" onClick={createProject} disabled={!newName.trim()}>Create project</button></div></div></div>}
    </div>
  );
}

export default App;


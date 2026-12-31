import React,{useEffect,useState} from 'react';
import {DAILY_BONUS,POINTS_PER_OG,CONVERSION_MINIMUM,getDemoAd,updateSampleCampaign,restoreSampleCampaign,updateDemoCategory,restoreDemoSettings} from './model.js';

const categories=[['login','Daily login'],['ad','Sample ads'],['quiz','Quizzes']];
const fmt=n=>n.toLocaleString('en-IN');

function CategoryEditor({type,label,tasks,setState,notify}){
  const values=[...new Set(tasks.map(t=>t.points))];
  const common=values.length===1?String(values[0]):'';
  const [draft,setDraft]=useState(common);
  useEffect(()=>setDraft(common),[common]);
  const valid=draft.trim()!==''&&Number.isSafeInteger(Number(draft))&&Number(draft)>=0&&Number(draft)<=1000;
  return <article className="panel admin-rule">
    <h3>{label}</h3><p>{tasks.length} activities · {values.length===1?values[0]+' points each':'Mixed local point values'}</p>
    <form onSubmit={event=>{event.preventDefault();if(valid){setState(s=>updateDemoCategory(s,type,Number(draft)));notify(label+' demo settings saved.')}}}>
      <label className="field">Demo points per activity<input type="number" min="0" max="1000" step="1" value={draft} onChange={e=>setDraft(e.target.value)} required/></label>
      <button disabled={!valid||draft===common}>Save category</button>
    </form>
  </article>;
}

export default function AdminPreview({page,state,setState,today,go,notify}){
  const [selected,setSelected]=useState('campaign');
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState('all');
  const task=state.tasks.find(t=>t.id===selected);
  const sample=getDemoAd(state,selected);
  const [draft,setDraft]=useState(()=>({name:task?.name||'',tag:sample?.tag||'',copy:sample?.copy||''}));
  useEffect(()=>{setDraft({name:task?.name||'',tag:sample?.tag||'',copy:sample?.copy||''})},[selected,task?.name,sample?.tag,sample?.copy]);
  const total=state.tasks.length;
  const completed=state.tasks.filter(t=>state.completed[t.id]===today).length;
  const maximum=state.tasks.reduce((sum,t)=>sum+t.points,0)+DAILY_BONUS;
  const localRecords=state.history.filter(h=>h&&typeof h.name==='string'&&typeof h.amount==='string'&&typeof h.date==='string');
  const rows=localRecords.filter(h=>(filter==='all'||h.date===today)&&h.name.toLowerCase().includes(search.trim().toLowerCase()));
  const setField=(field,value)=>setDraft(old=>({...old,[field]:value}));
  const valid=Object.values(draft).every(v=>v.trim());
  const dirty=draft.name!==(task?.name||'')||draft.tag!==(sample?.tag||'')||draft.copy!==(sample?.copy||'');
  return <>
    <div className="admin-local-note"><strong>Local admin preview</strong><p>Only this browser's fictional demo data is managed here. This is not a real administrator account and has no access to user records, payments, or sponsor funds.</p></div>
    {page==='Admin overview'&&<>
      <div className="stats admin-stats">
        <article className="tile"><p>Sample campaigns</p><strong>{state.tasks.filter(t=>t.type==='ad').length}</strong></article>
        <article className="tile"><p>Completed today</p><strong>{completed}<small> / {total}</small></strong></article>
        <article className="tile"><p>Local activity records</p><strong>{fmt(localRecords.length)}</strong></article>
      </div>
      <div className="admin-split">
        <section className="panel"><h2>Today's progress</h2>
          {categories.map(([type,label])=>{const items=state.tasks.filter(t=>t.type===type),count=items.filter(t=>state.completed[t.id]===today).length;return <div className="admin-progress" key={type}><div className="section-title"><h3>{label}</h3><span className="points">{count} / {items.length}</span></div><div className="progress light"><span style={{width:(items.length?count/items.length*100:0)+'%'}}/></div></div>})}
          <p>Configured daily maximum: <strong>{fmt(maximum)} fictional points</strong> (includes {DAILY_BONUS} completion bonus).</p>
        </section>
        <section className="panel"><h2>Manage demo content</h2><div className="admin-quick-actions">
          <button onClick={()=>go('Campaigns')}>Edit sample campaigns</button>
          <button onClick={()=>go('Task settings')}>Manage demo task settings</button>
          <button className="account-link" onClick={()=>go('Activity log')}>View local activity log</button>
        </div><p>Changes are saved in this browser; no code edits are needed for these preview controls.</p></section>
      </div>
    </>}
    {page==='Campaigns'&&<div className="admin-split"><section className="panel">
      <h2>Sample campaign editor</h2><p>Edit fictional display content only. No real sponsor or external ad link is connected.</p>
      <label className="field">Choose a sample<select value={selected} onChange={e=>setSelected(e.target.value)}>{state.tasks.filter(t=>t.type==='ad').map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
      <form onSubmit={e=>{e.preventDefault();if(valid&&dirty){setState(s=>updateSampleCampaign(s,selected,draft));notify('Sample campaign saved locally.')}}}>
        <label className="field">Display title<input value={draft.name} maxLength={80} onChange={e=>setField('name',e.target.value)} required/></label>
        <label className="field">Creative headline<input value={draft.tag} maxLength={80} onChange={e=>setField('tag',e.target.value)} required/></label>
        <label className="field">Sample description<textarea value={draft.copy} maxLength={240} rows={4} onChange={e=>setField('copy',e.target.value)} required/></label>
        <div className="admin-actions"><button disabled={!valid||!dirty}>Save sample</button><button type="button" className="account-link" onClick={()=>{setState(s=>restoreSampleCampaign(s,selected));notify('Sample content restored.')}}>Restore original</button></div>
      </form>
    </section><section className="panel"><h2>Member card preview</h2><div className={'ad-creative '+(sample?.theme||'mint')}><span className="ad-symbol" aria-hidden="true">{sample?.symbol}</span><span className="ad-tag">SAMPLE AD</span><strong>{draft.tag||'Sample headline'}</strong></div><div className="ad-body"><h3>{draft.name||'Sample title'}</h3><p>{draft.copy||'Sample description'}</p><span className="points">+{task?.points||0} demo pts</span></div></section></div>}
    {page==='Task settings'&&<>
      <section className="panel"><h2>Daily demo rules</h2><p>Save a point value for each fictional activity category. Past activity records and balances remain unchanged.</p><p>Daily completion bonus: {DAILY_BONUS} points. Configured daily maximum: <strong>{fmt(maximum)} points.</strong></p></section>
      <div className="admin-rule-grid">{categories.map(([type,label])=><CategoryEditor key={type} type={type} label={label} tasks={state.tasks.filter(t=>t.type===type)} setState={setState} notify={notify}/>)}</div>
      <section className="panel"><h3>Non-cash badge conversion</h3><p>{POINTS_PER_OG} points = 1 fictional OG badge. Minimum {fmt(CONVERSION_MINIMUM)} points. Badges have no monetary value.</p><button className="account-link" onClick={()=>{if(confirm('Restore the original demo point settings and sample campaign content? Existing history and progress will stay.')){setState(restoreDemoSettings);notify('Default demo settings restored.')}}}>Restore demo defaults</button></section>
    </>}
    {page==='Activity log'&&<section className="panel"><h2>Local activity log</h2><div className="admin-filters"><label className="field">Search activity<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by activity name"/></label><label className="field">Period<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All recorded days</option><option value="today">Today</option></select></label></div><p>Showing {rows.length} of {localRecords.length} browser records.</p>{rows.length?<div className="table-wrap"><table><thead><tr><th>Activity</th><th>Change</th><th>Date</th></tr></thead><tbody>{rows.map((h,i)=><tr key={i}><td>{h.name}</td><td className="points">{h.amount}</td><td>{h.date}</td></tr>)}</tbody></table></div>:<p className="empty">No matching demo activities.</p>}</section>}
  </>;
}

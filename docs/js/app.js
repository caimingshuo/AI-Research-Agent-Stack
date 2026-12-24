'use strict';
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let lang = (params.get('lang') || navigator.language).startsWith('zh') ? 'zh' : 'en';
const tr = (en, zh) => lang === 'zh' ? zh : en;
const kinds = {system:['Systems & agents','系统与智能体'],tool:['Tools & methods','工具与方法'],eval:['Benchmarks & datasets','评测与数据集']};
const colors = ['#4d57db','#2475d3','#009497','#19966e','#6d9631','#c38b18','#e26f2d','#d45456','#c64d85','#a64cbd','#854bd3','#6452ca'];
const pad = n => String(n).padStart(2,'0');
const fmt = n => n.toLocaleString('en-US');
let data, keys, chapters, repos, refs, active, mode, shown = 12, year = '', filtered = [];
function el(tag, cls, value) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
}
function link(item, label, cls) {
  if (!item.url.startsWith('https://')) throw Error('Invalid link');
  const a = el('a', cls, label);
  a.href = item.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function button(text, fn, cls) {
  const node = el('button', cls, text);
  node.onclick = fn;
  return node;
}
function selected(node, yes) { node.setAttribute('aria-pressed', String(yes)); }
function options(id, label, pairs, value = $(id).value) {
  const node = $(id);
  node.setAttribute('aria-label', label);
  node.replaceChildren(...pairs.map(([v,l]) => new Option(l,v)));
  if (pairs.some(([v]) => v === value)) node.value = value;
}
function route(hash, change = {}, push = false) {
  const url = new URL(location.href);
  for (const [k,v] of Object.entries(change)) {
    if (v) url.searchParams.set(k,v);
    else url.searchParams.delete(k);
  }
  url.hash = hash;
  history[push ? 'pushState':'replaceState'](null,'',url);
}
function scrollToId(id) { $(id).scrollIntoView({block:'start'}); }
function paperLink(id, label) {
  const p = refs.get(id);
  const a = link(p, label || p.short + ' ↗','source');
  a.title = p.title;
  return a;
}

// The radial tree has one branch per topic and one leaf per resource.
// Inner rings contain projects, outer rings contain papers.
function svg(tag, attrs, parent, label) {
  const n = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
  if (label !== undefined) n.textContent = label;
  parent.append(n);
  return n;
}
const xy = (r,a) => [r*Math.sin(a*Math.PI/180), -r*Math.cos(a*Math.PI/180)];
const arc = (r,start,end) => 'M'+xy(r,start)+' A'+[r,r,0,0,1, ...xy(r,end)].join(' ');
function drawMap() {
  const root = $('wheel');
  root.replaceChildren();
  root.setAttribute('aria-label',tr('Research topics. Select a sector.','科研图谱，选择扇区阅读综述'));
  const stroke = (g,d,width,opacity) => svg('path',{d,fill:'none',stroke:'currentColor','stroke-width':width,opacity},g);
  const text = (g,x,y,cls,value) => svg('text',{x,y,class:cls,'text-anchor':'middle'},g,value);
  for (const r of [79,116,150,185,217,247,265]) {
    svg('circle',{r,fill:'none',stroke:'#c9d1e2','stroke-dasharray':'2 4'},root);
  }
  const step = 360/keys.length;
  const sectors = [];
  keys.forEach((key,i) => {
    const {projects,papers,color,info} = chapters[key], a=i*step+step/2;
    const caption=info[lang]+' · '+projects.length+tr(' repos',' 项目')+' / '+papers.length+tr(' papers',' 论文');
    const g=svg('g',{class:'sector',tabindex:0,role:'button','aria-label':caption,style:'color:'+color},root);
    sectors.push(g);
    svg('path',{d:arc(268,a-step/2+.4,a+step/2-.4)+' L0 0 Z',class:'slice'},g);
    stroke(g,arc(257,a-step/2+1,a+step/2-1),6,.92);
    stroke(g,arc(94,a-step/2+1,a+step/2-1),3,.8);
    for(let t=-13;t<=13;t++)stroke(g,'M'+xy(261,a+t)+'L'+xy(t%5?265:270,a+t),1,.65);
    stroke(g,'M'+xy(54,a)+' L'+xy(106,a),1.7,.85);
    const [x,y]=xy(104,a);
    svg('circle',{cx:x,cy:y,r:5.5,fill:'white',stroke:'currentColor','stroke-width':2.5},g);
    const positions=[];
    for (const [items,r1,r2,isPaper] of [[projects,123,193,false],[papers,212,244,true]]) {
      const rows = Math.ceil(items.length/(isPaper?9:7));
      items.forEach((item,n)=>{
        const row=n%rows, col=Math.floor(n/rows), total=Math.ceil((items.length-row)/rows);
        const radius=rows===1?(r1+r2)/2:r1+(r2-r1)*row/(rows-1);
        const angle=a+((col+.5)/total-.5)*26+(row%2?.62:-.62);
        const [px,py]=xy(radius,angle);
        const d='M'+[x,y]+' Q'+xy((radius+100)/2,angle)+' '+[px,py];
        stroke(g,d,.92,isPaper ? .32 : .44);
        positions.push({px,py,item,isPaper});
      });
    }
    for (const {px,py,item,isPaper} of positions) {
      const leaf=isPaper?svg('rect',{x:-4,y:-4,width:8,height:8,transform:'translate('+[px,py]+') rotate(45)'},g)
                        :svg('circle',{cx:px,cy:py,r:4.6},g);
      leaf.setAttribute('class','leaf');
      leaf.onclick=e=>{ e.stopPropagation(); showDetail(item,isPaper); };
      leaf.dataset.hint = isPaper ? item.short+' · '+item.published.slice(0,4) : item.owner+'/'+item.name;
    }
    const [lx,ly]=xy(Math.abs(xy(1,a)[0])>.9?327:315,a);
    text(g,lx,ly-6,'sector-label',info[lang]);
    text(g,lx,ly+12,'sector-count',projects.length+' / '+papers.length);
    const select=()=>selectChapter(key,true);
    g.onclick=select;
    g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}};
    const highlight=target=>{
      for(const s of sectors)s.classList.toggle('dim',s!==g);
      $('tip').hidden=false;
      $('tip').textContent=target.dataset.hint || caption;
      $('tip').style.borderColor=color;
    };
    g.onpointerover=e=>{if(e.pointerType!=='touch')highlight(e.target);};
    g.onfocus=()=>highlight(g);
    g.onpointerleave=g.onblur=()=>{sectors.forEach(s=>s.classList.remove('dim'));$('tip').hidden=true;};
  });
  const core=svg('g',{class:'core'},root);
  for(let i=0;i<24;i++) {
    svg('ellipse',{rx:72,ry:40,fill:'none',stroke:colors[i%12],opacity:.36,transform:'rotate('+(i*7.5)+')'},core);
  }
  svg('circle',{r:52,fill:'#17234b'},core);
  text(core,0,-3,'core-title','AI');
  text(core,0,16,'core-note','RESEARCH');
}
function showDetail(item,isPaper) {
  const body=$('detail-body'), dialog=$('detail');
  const title=el('h3','',isPaper?item.title:item.name);
  title.id='detail-name';
  const related=el('div','sources');
  const by=isPaper?item.authors.join(' · ')+' / arXiv '+item.arxivId+' / '+item.published:
    item.owner+' / '+tr(...kinds[item.kind])+' / ★ '+fmt(item.stars)+(item.archived?tr(' · Archived',' · 已归档'):'');
  if(isPaper && item.projectId) {
    const repo=repos.get(item.projectId);
    related.append(link(repo,repo.owner+'/'+repo.name+' ↗','source'));
  } else if(!isPaper) {
    data.papers.filter(p=>p.projectId===item.id).forEach(p=>related.append(paperLink(p.arxivId)));
  }
  const actions=el('div','actions');
  actions.append(link(item,(isPaper?'arXiv':'GitHub')+' ↗','primary'),
    button(tr('Read topic','阅读该方向综述'),()=>{dialog.close();selectChapter(item.category,true);},'secondary'));
  body.replaceChildren(tag(item),title,el('p','note',by),el('p','',item.description[lang]),related,actions);
  $('close').setAttribute('aria-label',tr('Close','关闭'));
  $('tip').hidden=true;
  dialog.showModal();
}
function selectChapter(key, jump) {
  active=key;
  const c=chapters[key], info=c.info;
  for (const b of $('chapters').children) selected(b,b.dataset.key===key);
  const article=$('chapter');
  article.style.setProperty('--tone',c.color);
  const actions=el('div','actions');
  for (const [tab,items,label] of [['projects',c.projects,tr('repositories','个项目')],['papers',c.papers,tr('papers','篇论文')]]) {
    actions.append(button(items.length+' '+label+' ↘',()=>goIndex(tab,key),'secondary'));
  }
  const sources=el('div','sources');
  const pick=repos.get(info.featured);
  sources.append(link(pick,'GitHub · '+pick.name+' ↗','source'));
  info.refs.forEach(id=>sources.append(paperLink(id)));
  const note=(title,desc)=>{
    const p=el('div','prompt');
    p.append(el('b','',title),el('p','',desc));
    return p;
  };
  article.replaceChildren(el('div','topic-label',pad(keys.indexOf(key)+1)+'   /   '+info[lang]),
    el('h3','',info.question[lang]),el('p','',info.overview[lang]), sources,
    note(tr('How to check','如何验证'),info.check[lang]),note(tr('Open question','开放问题'),info.gap[lang]),actions);
  if(jump){
    $('tip').hidden=true;
    $('wheel').querySelectorAll('.dim').forEach(n=>n.classList.remove('dim'));
    route('survey',{chapter:key,topic:null},true);
    resetFilters(key);
    scrollToId('survey');
  }
}
function survey() {
  $('chapters').replaceChildren(...keys.map((k,i)=>{
    const b=button('',()=>selectChapter(k,true));
    b.dataset.key=k;
    b.style.setProperty('--tone',colors[i]);
    b.append(el('span','',pad(i+1)),el('strong','',chapters[k].info[lang]));
    return b;
  }));
  selectChapter(active,false);
}
const rows=[
  ['2407.18940','自然语言找论文','Find a paper','目标论文进入候选集','Target paper retrieved','没有验证综合答案','Synthesis untested'],
  ['2504.12516','多步网页查找','Browse the web','可核验的简短答案','Verifiable short answer','长报告结构未覆盖','No report structure'],
  ['2506.11763','撰写调研报告','Produce a report','报告质量与引用支持','Report and citation quality','依赖评判器与来源','Judge and source dependence'],
  ['2410.07095','完成机器学习竞赛','Solve ML competitions','隐藏测试集上的成绩','Held-out performance','不能据此推断选题新意','Novelty untested'],
  ['2411.15114','在时限内完成研发任务','Time-limited R&D','给定预算下的任务得分','Score at a fixed time budget','时间预算会影响排序','Budget changes rankings'],
  ['2504.01848','从论文重建实验','Rebuild experiments','实现和复现细则得分','Replication rubric','细则覆盖影响得分含义','Rubric coverage matters'],
  ['2609.28850','复现预先选定的结论','Reproduce target claims','指定结果与原论文对照','Results vs. target findings','只覆盖选定主张','Selected claims only'],
  ['2606.07591','端到端科研任务','End-to-end research','以发表工作为参照的评估','Published studies as anchors','与开放探索仍有差异','Discovery remains bounded']
];
function matrix(){
  const body=el('tbody'), head=el('thead'), table=el('table'), row=el('tr');
  const fields=tr(['Benchmark','Task','Evidence','Limit'],['基准','任务','验收依据','解读边界']);
  fields.forEach(f=>row.append(el('th','',f)));
  head.append(row);
  for(const [id,...vals] of rows){
    const r=el('tr'),th=el('th');
    th.scope='row'; th.append(paperLink(id)); r.append(th);
    for(let i=0;i<6;i+=2){
      const cell=el('td','',tr(vals[i+1],vals[i]));
      cell.dataset.label=fields[i/2+1];r.append(cell);
    }
    body.append(r);
  }
  table.append(head,body);$('matrix').replaceChildren(table);
}
function tag(item) {
  const node=el('span','task',chapters[item.category].info[lang]);
  node.style.setProperty('--tone',chapters[item.category].color);
  return node;
}
function card(p) {
  const node=el('article','card');
  const top=el('div','line'), h=el('h3'), bottom=el('div','meta');
  top.append(tag(p),el('span','stars','★ '+fmt(p.stars)));
  h.append(link(p,p.name+' ↗'));
  const author=el('div','note',p.owner+(p.archived?tr(' · Archived',' · 已归档'):''));
  bottom.append(el('span','',tr(...kinds[p.kind])),el('time','',tr('Pushed ','推送于 ')+p.updated));
  const papers=data.papers.filter(a=>a.projectId===p.id);
  node.append(top,h,author,el('p','',p.description[lang]));
  if(papers.length){
    const related=el('div','related');
    papers.forEach(a=>related.append(paperLink(a.arxivId,'arXiv '+a.arxivId+' ↗')));
    node.append(related);
  }
  node.append(bottom);
  return node;
}
function exportBib(records){
  const clean=s=>s.replace(/[{}]/g,'').replace(/[&#%_$]/g,'\\$&');
  const bib=records.map(p=>[
    '@misc{arxiv'+p.arxivId.replace('.','')+',',
    '  title = {{'+clean(p.title)+'}},',
    '  author = {'+p.authors.map(clean).join(' and ')+'},',
    '  year = {'+p.published.slice(0,4)+'},',
    '  eprint = {'+p.arxivId+'},',
    '  archivePrefix = {arXiv},',
    '  url = {'+p.url+'}','}'
  ].join('\n')).join('\n\n');
  const url=URL.createObjectURL(new Blob([bib+'\n'],{type:'application/x-bibtex'}));
  const a=el('a');a.download='research-atlas-'+records.length+'.bib';a.href=url;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function paper(p){
  const node=el('article','paper'), left=el('div','paper-info'), main=el('div'),tools=el('div','paper-actions');
  left.append(tag(p),el('time','note',p.published));
  const by=el('div','note',p.authors.slice(0,3).join(' · ')+(p.authors.length>3?tr(' et al.',' 等'):'')+'   /   arXiv '+p.arxivId);
  by.title=p.authors.join(' · ');
  main.append(link(p,p.title+' ↗','title'),by,el('p','',p.description[lang]));
  if(p.projectId)tools.append(link(repos.get(p.projectId),tr('Code ↗','代码 ↗'),'source'));
  tools.append(button('↓ BibTeX',()=>exportBib([p]),'source'));
  node.append(left,main,tools);return node;
}
function timeline(items) {
  const years=[...new Set(data.papers.map(p=>p.published.slice(0,4)))].sort();
  const counts=years.map(y=>items.filter(p=>p.published.startsWith(y)).length);
  const biggest=Math.max(...counts,1);
  $('timeline').replaceChildren(...['',...years].map((y,i)=>{
    const count=y?counts[i-1]:items.length;
    const b=button('',()=>{year=year===y?'':y;list();});
    b.append(el('small','',count),el('i'),el('span','',y||tr('All','全部')));
    b.style.setProperty('--height',(y?Math.max(2,count/biggest*40):40)+'px');
    selected(b,year===y);
    return b;
  }));
}
function list(reset=true){
  if(reset) shown=12;
  const isPaper=mode==='papers',terms=$('search').value.trim().toLowerCase().split(/\s+/);
  const topic=$('topic').value, sort=$('sort').value, kind=$('kind').value;
  filtered=data[mode].filter(p=>{
    if(topic && p.category!==topic)return false;
    const c=chapters[p.category].info;
    let termsForItem;
    if(isPaper){
      if(kind==='code'&&!p.projectId)return false;
      termsForItem=[p.title,p.short,p.arxivId,...p.authors,p.published,repos.get(p.projectId)?.name];
    } else {
      if((kind&&kind!==p.kind)||($('domain').value&&p.domain!==$('domain').value)||($('hideArchived').checked&&p.archived))return false;
      const domain=data.domains.find(d=>d.id===p.domain);
      termsForItem=[p.owner+'/'+p.name,...p.tags,domain.name.zh,domain.name.en,...kinds[p.kind]];
    }
    const text=[...termsForItem,c.zh,c.en,p.description.en,p.description.zh].join(' ').toLowerCase();
    return terms.every(t=>text.includes(t));
  });
  if(isPaper){
    timeline(filtered);
    if(year)filtered=filtered.filter(p=>p.published.startsWith(year));
    if(sort==='old')filtered.reverse();
    if(sort==='title')filtered.sort((a,b)=>a.title.localeCompare(b.title));
  }else{
    if(sort==='guide'){
      const picks=new Map(keys.map((k,i)=>[chapters[k].info.featured,i]));
      filtered.sort((a,b)=>(picks.get(a.id)??keys.length)-(picks.get(b.id)??keys.length));
    }
    if(sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==='updated'||sort==='created')filtered.sort((a,b)=>b[sort].localeCompare(a[sort]));
  }
  $('matches').textContent=tr('Showing ','已显示 ')+Math.min(shown,filtered.length)+' / '+filtered.length+
    (isPaper?tr(' papers · by first submission',' 篇论文 · 按首次提交日期统计'):tr(' repositories',' 个仓库'));
  const panel=$(isPaper?'reading':'cards');
  panel.replaceChildren(...filtered.slice(0,shown).map(isPaper?paper:card));
  if(!filtered.length)panel.append(button(tr('No results · Clear filters','没有匹配条目 · 清空筛选'),()=>resetFilters(''),'secondary'));
  $('more').hidden=shown>=filtered.length;
  $('more').textContent=tr('Show more','加载更多')+'  ('+Math.max(0,filtered.length-shown)+')';
  $('bib').disabled=!filtered.length;
  $('bib').textContent=tr('Export results','导出当前结果')+' ↓ BibTeX';
}
function controls(keep=false) {
  const isPaper=mode==='papers';
  for(const id of ['papers','projects'])selected($(id),mode===id);
  for(const id of ['domain','archived','cards'])$(id).hidden=isPaper;
  for(const id of ['timeline','reading','bib'])$(id).hidden=!isPaper;
  const label=isPaper?tr('Search title, author, arXiv ID','搜索论文、作者、arXiv 编号'):tr('Search projects, owners or tags','搜索项目、作者或标签');
  $('search').placeholder=label;$('search').setAttribute('aria-label',label);
  const types=tr('All types','全部类型'), scope=tr('All domains','全部领域'), topic=tr('All topics','全部方向');
  options('topic',topic,[['',topic],...keys.map(k=>[k,chapters[k].info[lang]])]);
  options('domain',scope,[['',scope],...data.domains.map(d=>[d.id,d.name[lang]])]);
  options('kind',types,isPaper?[['',tr('All papers','全部论文')],['code',tr('With code','已关联代码')]]:[['',types],...Object.entries(kinds).map(([k,v])=>[k,tr(...v)])],keep?$('kind').value:'');
  options('sort',tr('Sort','排序'),isPaper?[['new',tr('Newest','最新论文')],['old',tr('Oldest','最早论文')],['title',tr('Title A–Z','按标题')]]:
    [['guide',tr('Topic highlights','方向精选')],['stars',tr('Most stars','星标最多')],['updated',tr('Last pushed','最近推送')],['created',tr('Newest repos','最近创建')],['name',tr('Name A–Z','按名称')]],keep?$('sort').value:'');
}
function resetFilters(topic) {
  year='';$('search').value='';$('hideArchived').checked=false;$('domain').value='';$('topic').value=topic;
  controls();list();
}
function goIndex(tab,topic){
  mode=tab;
  route(tab,{topic,chapter:topic||active},true);
  resetFilters(topic);
  scrollToId('library');
}
function render(){
  document.documentElement.lang=tr('en','zh-CN');
  document.title=tr('AI Research Agent Stack · Research Atlas','AI 科研智能体全景图谱 · AI Research Agent Stack');
  document.querySelectorAll('[data-en]').forEach(n=>n.textContent=n.dataset[lang]);
  $('language').textContent=tr('中文','EN');
  const s=data.statistics;
  $('edition').textContent=data.metadata.surveyDate.replaceAll('-','.');
  $('projectCount').textContent=s.totalProjects;
  $('paperCount').textContent=s.totalPapers;
  $('chapterCount').textContent=keys.length;
  $('projects').textContent=tr('Projects','项目')+'   '+s.totalProjects;
  $('papers').textContent=tr('Papers','论文')+'   '+s.totalPapers;
  $('reviewed').textContent=tr('Reviewed ','内容更新 ')+data.metadata.surveyDate;
  $('links').replaceChildren(...data.media.systems.map(s=>link(s,s.name+' · '+s.company+' ↗','source')));
  $('snapshot').textContent=tr('GitHub snapshot ','GitHub 快照 ')+s.lastUpdated+' UTC  ·  '+fmt(s.totalStars)+' ★  ·  '+s.archived+tr(' archived repos',' 个归档仓库');
  drawMap();survey();matrix();controls(true);list(false);
}
function restore(){
  const p=new URLSearchParams(location.search);
  const hash=location.hash.slice(1);
  lang=(p.get('lang')||navigator.language).startsWith('zh')?'zh':'en';
  active=keys.includes(p.get('chapter'))?p.get('chapter'):'full-stack-research';
  mode=hash==='papers'?'papers':'projects';
  render();
  const topic=p.get('topic') || (hash==='survey'?active:'');
  resetFilters(keys.includes(topic)?topic:'');
  if(['projects','papers','library'].includes(hash))scrollToId('library');
  else if(['top','atlas','survey','compare','systems'].includes(hash))scrollToId(hash);
}
async function start(){
  const response=await fetch('data.json?v=atlas1',{cache:'no-cache'});
  if(!response.ok)throw Error('Snapshot unavailable');
  data=await response.json();
  keys=Object.keys(data.categories);
  chapters=Object.fromEntries(keys.map((key,i)=>[key,{info:data.categories[key],color:colors[i],
    projects:data.projects.filter(r=>r.category===key),papers:data.papers.filter(r=>r.category===key)}]));
  refs=new Map(data.papers.map(p=>[p.arxivId,p]));
  repos=new Map(data.projects.map(p=>[p.id,p]));
  $('language').onclick=()=>{lang=tr('zh','en');route(location.hash,{lang});render();};
  for(const id of ['projects','papers'])$(id).onclick=()=>goIndex(id,$('topic').value);
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();
    const id=a.hash.slice(1);
    if(['projects','papers'].includes(id))goIndex(id,'');
    else {route(id,{chapter:active,topic:null},true);scrollToId(id);}
  });
  $('more').onclick=()=>{shown+=12;list(false);};
  $('bib').onclick=()=>exportBib(filtered);
  $('reset').onclick=()=>{resetFilters('');route(mode,{topic:null});};
  $('search').oninput=()=>{year='';list();};
  for (const id of ['topic','sort','domain','kind','hideArchived'])$(id).onchange=()=>{
    if(id==='topic'){
      const k=$('topic').value;
      if(k)selectChapter(k,false);
      route(mode,{topic:k,chapter:active});
    }
    if(id!=='sort')year='';
    list();
  };
  window.addEventListener('popstate',restore);
  restore();
}
start().catch(err=>{console.error(err);$('error').hidden=false;});

'use strict';
const $ = id => document.getElementById(id);
const url = new URL(location.href);
const pageSize = 12;
let lang = (url.searchParams.get('lang') || navigator.language).startsWith('zh') ? 'zh' : 'en';
let data, category = 'all', limit = pageSize;
const tr = (en, zh) => lang === 'zh' ? zh : en;
const fmt = n => n.toLocaleString('en-US');

function el(type, cls, value) {
  const node = document.createElement(type);
  if (cls) node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
}

function link(item, label, cls) {
  const a = el('a', cls, label);
  if (!item.url.startsWith('https://')) throw Error('Invalid link');
  a.href = item.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function projectCard(p) {
  const card = el('article', 'card');
  const top = el('div', 'line');
  const task = el('span', 'task', data.categories[p.category][lang]);
  task.dataset.cat = p.category;
  const stars = el('span', 'stars', fmt(p.stars));
  stars.title = 'GitHub stars';
  top.append(task, stars);
  const name = el('h3');
  name.append(link(p, p.name, 'project'));
  const owner = el('div', 'owner', p.owner);
  if (p.archived) owner.append(el('span', 'archived', tr('Archived', '已归档')));
  const bottom = el('div', 'line meta');
  bottom.append(el('span', '', p.tags.slice(0, 2).join(' · ')),
    el('time', '', tr('Pushed ', '推送于 ') + p.updated));
  card.append(top, name, owner, el('p', '', p.description[lang]), bottom);
  return card;
}

function list() {
  const terms = $('search').value.toLowerCase().trim().split(/\s+/);
  const matches = data.projects.filter(p => {
    if (category !== 'all' && p.category !== category) return false;
    if ($('domain').value && $('domain').value !== p.domain) return false;
    if ($('hideArchived').checked && p.archived) return false;
    const domain = data.domains.find(d => d.id === p.domain);
    const text = [p.owner, p.name, p.owner + '/' + p.name, ...p.tags,
      ...Object.values(data.categories[p.category]), ...Object.values(p.description),
      ...Object.values(domain.name)].join(' ').toLowerCase();
    return terms.every(t => text.includes(t));
  });
  const key = $('sort').value;
  if (key === 'name') matches.sort((a, b) => a.name.localeCompare(b.name));
  if (key === 'created' || key === 'updated') matches.sort((a, b) => b[key].localeCompare(a[key]));
  $('matches').textContent = matches.length;
  $('cards').replaceChildren(...matches.slice(0, limit).map(projectCard));
  const remaining = matches.length - limit;
  $('more').hidden = remaining <= 0;
  $('more').textContent = tr('Show more', '加载更多') + '  (' + Math.max(0, remaining) + ')';
  $('reset').hidden = matches.length !== 0;
  $('reset').textContent = tr('No matches · Clear filters', '未找到匹配项目 · 清空筛选');
  for (const b of $('tabs').children) b.setAttribute('aria-pressed', String(category === b.dataset.cat));
}

function render() {
  document.documentElement.lang = tr('en', 'zh-CN');
  document.querySelectorAll('[data-en]').forEach(n => n.textContent = n.dataset[lang]);
  $('language').textContent = tr('中文', 'EN');
  $('search').placeholder = tr('Search projects, tags or authors', '搜索项目、标签或作者');
  $('search').setAttribute('aria-label', $('search').placeholder);
  $('sort').setAttribute('aria-label', tr('Sort projects', '项目排序'));
  const domain = $('domain').value;
  const label = tr('All domains', '全部领域');
  $('domain').setAttribute('aria-label', label);
  $('domain').replaceChildren(new Option(label, ''), ...data.domains.map(d =>
    new Option(d.name[lang] + ' (' + d.projects.length + ')', d.id)));
  $('domain').value = domain;
  const stats = data.statistics;
  $('snapshot').textContent = tr('GitHub snapshot', 'GitHub 数据快照') + '   /   ' + stats.lastUpdated;
  $('snapshot').title = data.metadata.lastUpdated;
  $('projectCount').textContent = stats.totalProjects;
  $('paperCount').textContent = stats.totalPapers;
  $('starCount').textContent = fmt(stats.totalStars);
  $('archiveCount').textContent = tr(stats.archived + ' archived in catalog', '目录内有 ' + stats.archived + ' 个归档项目');
  $('tabs').replaceChildren();
  for (const [key, label] of Object.entries({all:{en:'All',zh:'全部'}, ...data.categories})) {
    const b = el('button', 'tab', label[lang]);
    b.dataset.cat = key;
    b.onclick = () => { category = key; resetPage(); };
    $('tabs').append(b);
  }
  $('recent').replaceChildren(...data.papers.slice(0,3).map(p => {
    const a = link(p, '', 'recent');
    a.title = p.title;
    a.append(el('time', '', p.published), el('strong', '', p.short), el('span', '', '↗'));
    return a;
  }));
  $('reading').replaceChildren(...data.papers.map(p => {
    const row = el('article', 'paper');
    const content = el('div');
    content.append(link(p, p.title), el('p', '', p.description[lang]));
    row.append(el('time', '', p.published), content);
    const repo = data.projects.find(r => r.name === p.short);
    if (repo) row.append(link(repo, tr('Code ↗', '代码 ↗'), 'accent'));
    return row;
  }));
  $('links').replaceChildren(...data.media.systems.map(s => link(s, s.name + ' · ' + s.company + ' ↗', 'accent')));
  list();
}

function resetPage() { limit = pageSize; list(); }
async function start() {
  const res = await fetch('data.json', {cache: 'no-cache'});
  if (!res.ok) throw Error('Snapshot unavailable');
  data = await res.json();
  $('language').onclick = () => {
    lang = tr('zh', 'en');
    const next = new URL(location.href);
    next.searchParams.set('lang', lang);
    history.replaceState(null, '', next);
    render();
  };
  $('more').onclick = () => { limit += pageSize; list(); };
  $('search').oninput = $('domain').onchange = $('sort').onchange = $('hideArchived').onchange = resetPage;
  $('reset').onclick = () => {
    $('search').value = '';
    $('hideArchived').checked = false;
    $('domain').value = '';
    category = 'all';
    resetPage();
  };
  render();
  if (['#projects','#papers','#systems'].includes(location.hash)) $(location.hash.slice(1)).scrollIntoView();
}
start().catch(err => {
  console.error(err);
  $('error').hidden = false;
  $('error').append(link({url:'https://github.com/caimingshuo/AI-Research-Agent-Stack#readme'},
    tr('Could not load the snapshot. Browse the directory on GitHub ↗', '快照加载失败，前往 GitHub 查看目录 ↗')));
});

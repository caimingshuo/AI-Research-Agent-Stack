#!/usr/bin/env python3
"""Refresh public GitHub metadata and render both READMEs and the Pages snapshot."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
import time

ROOT = Path(__file__).resolve().parent
SITE = "https://caimingshuo.github.io/AI-Research-Agent-Stack/"
FILES = ("data.json", "docs/data.json", "README.md", "README_CN.md")


def github(*args):
    for attempt in range(3):
        try:
            response = subprocess.run(["gh", "api", *args], check=True, timeout=35,
                                      capture_output=True, text=True)
            return json.loads(response.stdout)
        except (subprocess.CalledProcessError, subprocess.TimeoutExpired) as exc:
            if attempt == 2:
                raise RuntimeError(f"GitHub request failed for {args[-1]}: {exc.stderr}") from exc
            time.sleep(2 ** attempt)


def refresh(project):
    # Stable IDs follow renames without silently adopting a different repository.
    repo = github(f"repositories/{int(project['githubId'])}")
    if repo["id"] != project["githubId"] or repo["visibility"] != "public":
        raise ValueError(f"Unavailable public repository: {project['id']}")
    return dict(project, owner=repo["owner"]["login"], name=repo["name"],
                url=repo["html_url"], stars=repo["stargazers_count"],
                created=repo["created_at"][:10], updated=repo["pushed_at"][:10],
                archived=repo["archived"])


def discover(data):
    known = {p["githubId"] for p in data["projects"]}
    for term in ('"autonomous research"', '"AI scientist"', '"research agent"'):
        query = f"{term} stars:>={data['metadata']['criteria']['minStars']} archived:false fork:false"
        results = github("-X", "GET", "-f", "q=" + query, "-f", "sort=updated",
                         "-f", "per_page=20", "search/repositories")
        for item in results["items"]:
            if item["id"] not in known:
                print(item["html_url"], item["stargazers_count"])
                known.add(item["id"])


def compile_data(data):
    projects = data["projects"]
    papers = data["papers"]
    domain_ids = {d["id"] for d in data["domains"]}
    if not projects or not papers:
        raise ValueError("Empty catalog")
    for rows, key in [(projects, "githubId"), (projects, "id"), (papers, "arxivId")]:
        if len({p[key] for p in rows}) != len(rows):
            raise ValueError(f"Duplicate {key}")
    paper_ids = {p["arxivId"] for p in papers}
    project_topics = {p["id"]: p["category"] for p in projects}
    for key, info in data["categories"].items():
        if project_topics.get(info["featured"]) != key:
            raise ValueError(f"Missing or mismatched featured repository for {key}")
        if not info["refs"] or not set(info["refs"]).issubset(paper_ids):
            raise ValueError(f"Unknown paper in chapter {key}")
        for field in ["question", "overview", "check", "gap"]:
            if not all(info[field][lang].strip() for lang in ("zh", "en")):
                raise ValueError(f"Missing chapter field: {key}/{field}")
    for p in projects:
        if p["kind"] not in {"system", "tool", "eval"}:
            raise ValueError(f"Unknown resource type: {p['id']}")
        slug = f"{p['owner']}/{p['name']}"
        if (not re.fullmatch(r'[\w.-]+/[\w.-]+', slug)
                or p['url'] != "https://github.com/" + slug
                or p['category'] not in data['categories'] or p['domain'] not in domain_ids
                or not isinstance(p['stars'], int) or p['stars'] < 0):
            raise ValueError(slug)
    for p in papers:
        if (p["url"] != "https://arxiv.org/abs/" + p["arxivId"]
                or not re.fullmatch(r"\d{4}\.\d{4,5}", p["arxivId"])
                or not p["authors"] or p["category"] not in data["categories"]
                or ("projectId" in p and p["projectId"] not in project_topics)):
            raise ValueError(p["title"])
    projects.sort(key=lambda p: (-p['stars'], p['id']))
    papers.sort(key=lambda p: p['published'], reverse=True)
    for domain in data["domains"]:
        domain["projects"] = [p['id'] for p in projects if p["domain"] == domain["id"]]
    data["statistics"] = dict(totalProjects=len(projects), totalPapers=len(papers),
                              totalStars=sum(p["stars"] for p in projects),
                              archived=sum(p["archived"] for p in projects),
                              lastUpdated=data["metadata"]["lastUpdated"][:10])


def readme(data, lang):
    def tr(en, zh):
        return zh if lang == "zh" else en
    stats = data["statistics"]
    lines = [
        '<img src="logo.svg" alt="" width="72">',
        '# AI Research Agent Stack',
        tr('[Interactive research atlas]', '[交互式科研图谱]') + f'({SITE}?lang={lang}) · ' +
        tr('[中文](README_CN.md)', '[English](README.md)') + ' · ' +
        tr('[Data](data.json)', '[数据](data.json)'),
        tr('A bilingual survey of research agents, scientific tools and evaluation. Explore the map, compare evidence and export selected papers to BibTeX.',
           '科研智能体双语综述。可在图谱中切换研究方向、比较评测依据，并按筛选结果导出 BibTeX。'),
        '**' + stats['lastUpdated'] + ' UTC** · ' +
        tr(f"{stats['totalProjects']} repositories · {stats['totalStars']:,} stars · {stats['totalPapers']} papers",
           f"{stats['totalProjects']} 个仓库 · {stats['totalStars']:,} 个星标 · {stats['totalPapers']} 篇论文"),
        tr(f"Counts include {stats['archived']} archived repositories. Stars measure GitHub popularity, not research quality.",
           f"统计包含 {stats['archived']} 个已归档仓库。星标反映 GitHub 关注度，科研质量需要单独评估。"),
        tr('## Survey guide', '## 综述导读'),
        tr('This narrative survey covers selected GitHub projects and arXiv records. Inclusion does not imply peer review or independent replication.',
           '这份叙述性综述选录 GitHub 项目和 arXiv 论文，收录不代表通过同行评审或独立复现。'),
        tr('[Compare benchmarks]', '[评测对比]') + f'({SITE}?lang={lang}#compare) · ' +
        tr('[Search papers]', '[检索论文]') + f'({SITE}?lang={lang}#papers)'
    ]
    papers = {p['arxivId']: p for p in data['papers']}
    for key, info in data['categories'].items():
        url = f'{SITE}?lang={lang}&chapter={key}#survey'
        links = ' · '.join(f"[{papers[aid]['short']}]({papers[aid]['url']})" for aid in info['refs'])
        lines.append(f"### [{info[lang]}]({url}) · {info['question'][lang]}")
        lines.append(info['overview'][lang])
        lines.append(tr('**How to check** ', '**如何验证** ') + info['check'][lang])
        lines.append(tr('**Open question** ', '**开放问题** ') + info['gap'][lang])
        lines.append(links)
    lines.append(tr('## Project directory', '## 项目目录'))
    for key, name in data["categories"].items():
        group = [p for p in data['projects'] if p['category'] == key]
        if not group:
            continue
        lines.append(f"### {name[lang]} ({len(group)})")
        table = [tr('| Repository | Stars | Last push | Use case |', '| 仓库 | 星标 | 最近推送 | 用途 |'),
                 '| --- | ---: | --- | --- |']
        for p in group:
            state = tr(' · Archived', ' · 已归档') if p['archived'] else ''
            desc = p['description'][lang].replace('|', r'\|')
            table.append(f"| [{p['owner']}/{p['name']}]({p['url']}){state} | {p['stars']:,} | {p['updated']} | {desc} |")
        lines.append('\n'.join(table))
    lines.append(tr('## Selected papers', '## 精选论文'))
    repos = {p['id']: p['url'] for p in data['projects']}
    for key, info in data['categories'].items():
        lines.append('### ' + info[lang])
        entries = []
        for p in data['papers']:
            if p['category'] != key:
                continue
            code = ''
            if 'projectId' in p:
                code = tr(' · [Code]', ' · [代码]') + '(' + repos[p['projectId']] + ')'
            author = p['authors'][0] + (' et al.' if len(p['authors']) > 1 else '')
            entries.append(f"- {p['published']} · {author} · [{p['title']}]({p['url']}){code} — {p['description'][lang]}")
        lines.append('\n'.join(entries))
    lines.append(tr('## Research systems', '## 科研系统'))
    lines.append('\n'.join(f"- [{s['name']}]({s['url']}) · {s['company']}" for s in data['media']['systems']))
    lines.append(tr('## Maintenance', '## 维护'))
    lines.append(tr('GitHub metadata refreshes daily. Projects and papers are reviewed manually.',
                    'GitHub 元数据按日刷新，新增项目和论文经人工核对后收录。') +
                 ' [Workflow](AUTO_UPDATE.md) · [Guide](MAINTAIN.md) · [Archive](trends/)')
    return '\n\n'.join(lines) + '\n'


def render(data):
    compile_data(data)
    snapshot = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    return dict(zip(FILES, (snapshot, snapshot, readme(data, 'en'), readme(data, 'zh'))))


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    actions = cli.add_mutually_exclusive_group()
    for flag in ('update-stars', 'check-new', 'all', 'render', 'check'):
        actions.add_argument('--' + flag, action='store_true')
    cli.add_argument('--commit', action='store_true', help='Commit and push generated files')
    args = cli.parse_args()
    data = json.loads((ROOT / 'data.json').read_text())
    if args.check_new or args.all:
        discover(data)
    if args.check_new:
        return
    if not (args.render or args.check):
        with ThreadPoolExecutor(max_workers=4) as pool:
            data['projects'] = list(pool.map(refresh, data['projects']))
        data['metadata']['lastUpdated'] = datetime.now(timezone.utc).isoformat(timespec='seconds')
    if args.check:
        app = (ROOT / 'docs/js/app.js').read_text()
        ids = {p['arxivId'] for p in data['papers']}
        unknown = set(re.findall(r"'(\d{4}\.\d{4,5})'", app)) - ids
        if unknown:
            raise SystemExit(f"Unknown benchmark papers: {unknown}")
        css = (ROOT / 'docs/css/style.css').read_text()
        if ('#wheel' not in css or 'document.getElementById(' in css
                or not re.search(r'(?m)^#cards\s*\{[^}]*display:\s*grid\b', css)):
            raise SystemExit('Invalid docs/css/style.css: expected the project grid stylesheet')
    outputs = render(data)
    for name, content in outputs.items():
        path = ROOT / name
        if args.check:
            if not path.exists() or path.read_bytes() != content.encode():
                raise SystemExit(f"Out of sync: {name}")
        else:
            path.write_bytes(content.encode())
    print(data['statistics'])
    if args.commit and not args.check:
        def git(*args):
            return subprocess.check_output(['git', *args], cwd=ROOT)
        if git('status', '--porcelain', '--', *FILES):
            git('add', '--', *FILES)
            git('commit', '-m', 'Refresh GitHub research catalog', '--', *FILES)
            git('push', 'origin', 'HEAD:main')


if __name__ == '__main__':
    main()

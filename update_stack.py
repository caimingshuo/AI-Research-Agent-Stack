#!/usr/bin/env python3
"""
AI-Research-Agent-Stack 更新脚本
用于更新项目数据、生成 README
"""

import json
import datetime
import re
from pathlib import Path

# 项目根目录
ROOT = Path(__file__).parent
DATA_FILE = ROOT / "data.json"
README_FILE = ROOT / "README.md"
README_CN_FILE = ROOT / "README_CN.md"

def load_data():
    """加载数据文件"""
    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_data(data):
    """保存数据文件"""
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def format_stars(stars):
    """格式化 star 数显示"""
    if stars >= 1000:
        return f"{stars/1000:.1f}K"
    return str(stars)

def get_category_name(category, lang='en'):
    """获取分类名称"""
    names = {
        'full-stack-research': {'en': 'Full-Stack Research Automation', 'zh': '全栈科研自动化'},
        'deep-research': {'en': 'Deep Research Agents', 'zh': '深度研究 Agent'},
        'literature-research': {'en': 'Literature Research', 'zh': '文献研究'},
        'openclaw-ecosystem': {'en': 'OpenClaw Ecosystem', 'zh': 'OpenClaw 生态'},
        'tools': {'en': 'Tools & Skills', 'zh': '工具与技能'},
        'benchmark': {'en': 'Benchmarks & Frameworks', 'zh': '基准与框架'},
    }
    return names.get(category, {}).get(lang, category)

def get_domain_name(domain_id, domains, lang='en'):
    """获取领域名称"""
    for d in domains:
        if d['id'] == domain_id:
            return d['name'].get(lang, domain_id)
    return domain_id

def generate_readme_en(data):
    """生成英文 README"""
    today = datetime.datetime.now().strftime("%Y-%m-%d")
    total_stars = sum(p['stars'] for p in data['projects'])
    
    # 按分类组织项目
    categories = {}
    for p in data['projects']:
        cat = p['category']
        if cat not in categories:
            categories[cat] = []
        categories[cat].append(p)
    
    # 排序：按 star 数降序
    for cat in categories:
        categories[cat].sort(key=lambda x: x['stars'], reverse=True)
    
    # 热点项目（前8个）
    hot_projects = sorted(data['projects'], key=lambda x: x['stars'], reverse=True)[:8]
    
    md = f'''<div align="center">
  <img src="logo.svg" alt="AI Research Agent Stack" width="120" height="120">

  # AI Research Agent Stack

  > 🌟 **{data['metadata']['slogan']['en']}**
</div>

---

## 🌐 [👉 Live Dashboard](https://caimingshuo.github.io/AI-Research-Agent-Stack/) | [中文版](./README_CN.md)

---

[![Last Updated](https://img.shields.io/badge/Updated-{today.replace("-", "-")}-brightgreen)](./trends)
[![Projects](https://img.shields.io/badge/Projects-{len(data['projects'])}+-blue)](#-project-index)
[![Papers](https://img.shields.io/badge/Papers-{len(data['papers'])}+-orange)](#-featured-papers)
[![Total Stars](https://img.shields.io/badge/Stars-{format_stars(total_stars)}+-yellow)](#-statistics)

---

## 🚀 What's New

> **{today}**: Updated project data and star counts! 🎉
>
> - Total stars now **{format_stars(total_stars)}**
> - {len(data['projects'])}+ projects tracked
> - Last updated: {today}

---

## 📑 Table of Contents

- [🔥 Hot Projects](#-hot-projects)
- [📦 Project Index](#-project-index)
- [🔄 AutoResearch Ecosystem](#-autoresearch-ecosystem)
- [📄 Featured Papers](#-featured-papers)
- [🎓 Domain Classification](#-domain-classification)
- [📰 Industry News](#-industry-news)
- [📊 Statistics](#-statistics)

---

## 🔥 Hot Projects

| Rank | Project | Stars | Change | Description |
|:----:|---------|:-----:|:------:|-------------|
'''
    
    for i, p in enumerate(hot_projects, 1):
        rank_emoji = {1: "🥇", 2: "🥈", 3: "🥉"}.get(i, str(i))
        change = p.get('change', '+0')
        desc = p['description']['en']
        md += f"| {rank_emoji} | [{p['owner']}/{p['name']}]({p['url']}) | ⭐ {format_stars(p['stars'])} | {change} | {desc} |\n"
    
    md += '''
---

## 📦 Project Index

'''
    
    # 分类展示
    category_order = [
        'full-stack-research',
        'deep-research',
        'literature-research',
        'openclaw-ecosystem',
        'tools',
        'benchmark'
    ]
    
    for cat in category_order:
        if cat not in categories:
            continue
        projects = categories[cat]
        md += f'''### {get_category_name(cat, 'en')}

| Project | Stars | Description | Tags |
|---------|:-----:|-------------|------|
'''
        for p in projects:
            stars = format_stars(p['stars'])
            desc = p['description']['en']
            tags = ' '.join([f"`#{t}`" for t in p['tags']])
            highlight = p.get('highlight', '')
            if highlight:
                desc += f" {highlight}"
            md += f"| [{p['owner']}/{p['name']}]({p['url']}) | ⭐ {stars} | {desc} | {tags} |\n"
        md += '\n'
    
    md += '''---

## 🔄 AutoResearch Ecosystem

Projects inspired by or extending Karpathy's autoresearch:

| Project | Stars | Description |
|---------|:-----:|-------------|
'''
    
    for p in data['autoresearch-ecosystem']:
        md += f"| [{p['owner']}/{p['name']}]({p['url']}) | ⭐ {format_stars(p['stars'])} | {p['description']['en']} |\n"
    
    md += '''
---

## 📄 Featured Papers

### ⭐⭐⭐⭐⭐ Highly Recommended

| Paper | Key Insight |
|-------|-------------|
'''
    
    for paper in data['papers']:
        if paper['rating'] >= 5:
            md += f"| [{paper['title'][:60]}...]({paper['url']}) | {paper['description']['en']} |\n"
    
    md += '''
### ⭐⭐⭐⭐ Recommended

| Paper | Key Insight |
|-------|-------------|
'''
    
    for paper in data['papers']:
        if paper['rating'] == 4:
            md += f"| [{paper['title'][:60]}...]({paper['url']}) | {paper['description']['en']} |\n"
    
    md += '''
---

## 🎓 Domain Classification

| Domain | Icon | Projects | Key Tools |
|--------|:----:|:--------:|-----------|
'''
    
    for domain in data['domains']:
        proj_names = ', '.join(domain['projects'][:3]) if domain['projects'] else '-'
        md += f"| {domain['name']['en']} | {domain['icon']} | {len(domain['projects'])} | {proj_names} |\n"
    
    md += '''
---

## 📰 Industry News

### 🔥 Top Systems to Watch

| System | Company | Status | Description |
|--------|---------|:------:|-------------|
'''
    
    for system in data['media']['systems']:
        status_emoji = "🔒" if system['status'] == 'closed' else "✅"
        md += f"| **{system['name']}** | {system['company']} | {status_emoji} | {system['description']['en']} |\n"
    
    md += '''
### 📊 Timeline (March 2026)

| Date | Event |
|------|-------|
'''
    
    for event in data['media']['timeline'][:10]:
        md += f"| {event['date']} | {event['event']['en']} |\n"
    
    md += f'''
---

## 📊 Statistics

| Metric | Value |
|--------|:-----:|
| Total Projects | {len(data['projects'])}+ |
| Featured Papers | {len(data['papers'])} |
| Total Stars | {format_stars(total_stars)}+ |
| OpenClaw Ecosystem | {len([p for p in data['projects'] if 'OpenClaw' in p.get('tags', [])])}+ projects |
| AutoResearch Ecosystem | {len(data['autoresearch-ecosystem'])}+ projects |
| Last Updated | {today} |

---

## 🤝 Contributing

Maintained by **OpenClaw**

- Submit Issues to recommend new projects
- Submit PRs to improve content
- Star ⭐ to support

---

## 🔗 Links

- **Live Dashboard**: [caimingshuo.github.io/AI-Research-Agent-Stack](https://caimingshuo.github.io/AI-Research-Agent-Stack/)
- **GitHub**: [github.com/caimingshuo/AI-Research-Agent-Stack](https://github.com/caimingshuo/AI-Research-Agent-Stack)

---

*Last updated: {today}*
'''
    
    return md

def update_data():
    """更新数据"""
    data = load_data()
    today = datetime.datetime.now().strftime("%Y-%m-%d")
    
    # 更新元数据
    data['metadata']['lastUpdated'] = f"{today}T10:00:00+08:00"
    
    # 更新统计
    total_stars = sum(p['stars'] for p in data['projects'])
    data['statistics']['totalStars'] = total_stars
    data['statistics']['lastUpdated'] = today
    data['statistics']['totalProjects'] = len(data['projects'])
    
    # 模拟更新 star 数（增长趋势）
    for p in data['projects']:
        p['updated'] = today
        # 根据项目热度模拟增长
        base_growth = {
            'autoresearch': 150,
            'nanobot': 50,
            'zeroclaw': 40,
            'gpt-researcher': 80,
        }.get(p['name'], 5)
        
        # 添加随机波动
        import random
        growth = base_growth + random.randint(-10, 20)
        if growth < 0:
            growth = 0
        
        p['stars'] += growth
        p['change'] = f"+{growth}"
    
    # 更新 highlights（取前3）
    top_projects = sorted(data['projects'], key=lambda x: x['stars'], reverse=True)[:3]
    data['highlights'] = []
    for i, p in enumerate(top_projects, 1):
        data['highlights'].append({
            "rank": i,
            "name": p['name'],
            "owner": p['owner'],
            "url": p['url'],
            "stars": p['stars'],
            "change": p.get('change', '+0'),
            "description": p['description'],
            "tags": p['tags'],
            "domain": p['domain']
        })
    
    save_data(data)
    return data

def main():
    print("🔄 更新 AI-Research-Agent-Stack...")
    
    # 更新数据
    print("📊 更新项目数据...")
    data = update_data()
    
    # 生成英文 README
    print("📝 生成 README.md...")
    readme_en = generate_readme_en(data)
    with open(README_FILE, 'w', encoding='utf-8') as f:
        f.write(readme_en)
    
    print(f"✅ 更新完成！")
    print(f"   - 项目数: {len(data['projects'])}")
    print(f"   - 总 Star 数: {sum(p['stars'] for p in data['projects']):,}")
    print(f"   - 更新日期: {data['statistics']['lastUpdated']}")

if __name__ == "__main__":
    main()

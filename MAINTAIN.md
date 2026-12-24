# 维护科研图谱

根目录的 `data.json` 是数据源。网页从 `docs/data.json` 读取快照。两份 README 与网页快照由同一脚本生成，直接修改会在下一次刷新时被覆盖。

## 收录和分组

- 以科研任务为主线，优先收录原作者仓库、论文配套实现、评测集，以及能支撑具体研究步骤的通用工具。排除简单镜像和重复条目。领域科学包括数学证明、物理模拟等代表性案例。
- 用 `python3 update_stack.py --check-new` 搜索候选。星标阈值仅用于该命令。论文对应的低星仓库可手工补充。新增仓库先用 `gh api repos/OWNER/REPO` 核验数字 ID、公开状态、项目维护者和用途，阅读官方说明后编写双语简介。
- 每个项目指定一个主方向 `category` 和一个领域 `domain`。按主要产出给 `kind` 赋值。系统与智能体用 `system`，工具与方法用 `tool`，基准与数据集用 `eval`。归档项目保留以便复现，在界面中标识并支持过滤。
- 对于论文，查看 arXiv 摘要页和提交历史，录入 `arxivId`、完整标题、全部作者、首次提交日期、双语导读和主方向。找到论文对应的作者仓库后，填写该条目的稳定字符串 `projectId`。不根据标题或简称自动匹配。多篇论文可以链接同一仓库。
- 各方向的 `question`、`overview`、`check`、`gap` 分别对应问题、方法对比、验证建议和开放问题。`refs` 列出支持章节的 arXiv ID。`featured` 指向一个同方向的代表仓库 ID。人工核对内容后再更新 `metadata.surveyDate`。每日刷新只更新 GitHub 元数据和快照时间。
- 地图按分类顺序绘制，每个圆点对应一个仓库，每个菱形对应一篇论文。若增加一级方向，需要同步检查 `docs/js/app.js` 中的颜色、标签和移动端排版。调整脚本或样式时更新首页里的静态资源版本。

## 本地验证

```sh
python3 update_stack.py --render
python3 update_stack.py --check
node --check docs/js/app.js
python3 -m http.server 8000 --directory docs
```

用中英文界面分别检查图谱、标记详情、章节跳转、项目筛选、论文时间轴和 BibTeX 导出。新增仓库时运行 `python3 update_stack.py --update-stars` 再检查。网页与 README 中的论文均以 arXiv 记录为准，正式投稿前应核对最终出版信息。

星标仅表示关注度。最近推送时间来自 GitHub pushed_at 字段，归档状态取自 archived。旧版模拟增长量不能作为真实基线。参见[自动更新说明](AUTO_UPDATE.md)。

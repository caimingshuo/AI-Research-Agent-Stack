# 目录维护指南

只编辑根目录的 `data.json` 和网页源码。网页读取的 `docs/data.json` 与中英文 README 均由脚本生成。

1. 优先收录与检索、实验、写作和评测直接相关的公开仓库。用 `python3 update_stack.py --check-new` 查看候选，逐项阅读项目主页，排除重复镜像。
2. 用 `gh api repos/OWNER/REPO` 核对数字 ID、公开状态和用途。沿用已有项目字段，为每个条目分配唯一的 id、一个分类和一个领域。仅使用公开资料编写双语简介。
3. 论文以 arXiv 摘要页为准，核对编号、完整标题、首次提交日期、双语摘要。short 与仓库名一致时，网页自动关联代码。
4. 更新项目后运行 `python3 update_stack.py --update-stars`。只改文字可运行 `python3 update_stack.py --render`。提交前运行 `python3 update_stack.py --check`，并检查语言切换、搜索和外链。

星标仅表示关注度。最近推送时间来自 GitHub pushed_at 字段，归档状态取自 archived。旧版增长量采用模拟值，不能作为真实基线。历史文章保留原样，当前数据以最新快照为准。

[自动更新说明](AUTO_UPDATE.md)

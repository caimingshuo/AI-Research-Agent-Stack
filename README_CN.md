<img src="logo.svg" alt="" width="72">

# AI Research Agent Stack

[交互式科研图谱](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh) · [English](README.md) · [数据](data.json)

科研智能体双语综述。可在图谱中切换研究方向、比较评测依据，并按筛选结果导出 BibTeX。

**2026-12-26 UTC** · 203 个仓库 · 2,972,508 个星标 · 137 篇论文

统计包含 13 个已归档仓库。星标反映 GitHub 关注度，科研质量需要单独评估。

## 综述导读

这份叙述性综述选录 GitHub 项目和 arXiv 论文，收录不代表通过同行评审或独立复现。

[评测对比](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh#compare) · [检索论文](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh#papers)

### [文献检索](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=literature-research#survey) · 搜到论文，离回答问题还有多远？

LitSearch 把终点设为目标论文是否进入候选集。PaperQA2 还要从候选中筛出证据，OpenScholar 则进一步把多篇材料合成带引文的长答案。把流程拆开，才能区分检索漏掉反例和写作时误读原文。

**如何验证** 固定检索结果再换生成器，逐句检查关键结论是否有原文支持。

**开放问题** 当结论只写在表格或附录里，系统还找得到吗？

[LitSearch](https://arxiv.org/abs/2407.18940) · [PaperQA2](https://arxiv.org/abs/2409.13740) · [OpenScholar](https://arxiv.org/abs/2411.14199)

### [多步调研](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=deep-research#survey) · 能找到冷门答案，就能写好调研报告吗？

STORM 先从不同视角提问，再将材料整理成大纲。BrowseComp 刻意把答案压缩成容易核验的短文本，DeepResearch Bench 则保留长报告的组织和引证要求。后续的 Bench II 从专家报告提炼评分细则，让遗漏的论点更容易定位。

**如何验证** 统一搜索预算，记录抓取时间，将事实准确率、议题覆盖率和引用支持率分开报告。

**开放问题** 多轮搜索加入的是独立证据，还是同一消息的转载？

[STORM](https://arxiv.org/abs/2402.14207) · [BrowseComp](https://arxiv.org/abs/2504.12516) · [DeepResearch Bench](https://arxiv.org/abs/2506.11763) · [DeepResearch Bench II](https://arxiv.org/abs/2601.08536)

### [选题构思](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=ideation#survey) · 怎样把新颖的想法变成可以否证的假设？

ResearchAgent 从论文关系出发反复修改提案，AI co-scientist 让多个角色生成、比较和改写假设。两者都会增加候选数量。研究者盲评和 AgentIdeaBench 提醒我们，评选题时还要看文献覆盖、可行性和候选间的重复。

**如何验证** 每个提案附最相近工作、预期差异，以及一条足以推翻假设的观察。

**开放问题** 在固定人力筛选预算下，生成更多方案还能带来多少独立方向？

[ResearchAgent](https://arxiv.org/abs/2404.07738) · [AI co-scientist](https://arxiv.org/abs/2502.18864) · [Novel ideas](https://arxiv.org/abs/2409.04109) · [AgentIdeaBench](https://arxiv.org/abs/2609.07611)

### [科研系统](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=full-stack-research#survey) · 从固定流程到树搜索，研究者在哪一步介入？

早期 AI Scientist 把构思、运行和写作串成一条线。v2 用树搜索同时推进多个实验分支，v3 研究如何协调编码智能体与人类合作者。搜索空间越大，越需要解释为什么保留某次成功、放弃其他结果。

**如何验证** 把候选、运行日志和最终图表连起来，单列人工介入次数与失败成本。

**开放问题** 换一个未见过的研究问题，哪些环节仍需要人指定评价标准？

[AI-Scientist](https://arxiv.org/abs/2408.06292) · [AI-Scientist-v2](https://arxiv.org/abs/2504.08066) · [AI-Scientist-v3](https://arxiv.org/abs/2610.18933) · [Verification gap](https://arxiv.org/abs/2608.05179)

### [数据分析](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=analysis#survey) · 程序能运行，分析过程就可靠吗？

Data Interpreter 将分析拆成可调整的任务图。DA-Code 关注能否把请求转为可执行代码，DSAgentBench 又加入跨工具、跨应用的真实工作环境。三类失败要分开定位，分别是计划不当、计算错误和中间状态丢失。

**如何验证** 用已知答案的小样本检查连接键、缺失值和分母，再从空环境重跑完整流程。

**开放问题** 当两种合理的数据清洗方案结论相反，报告是否说明了敏感性？

[Data Interpreter](https://arxiv.org/abs/2402.18679) · [DA-Code](https://arxiv.org/abs/2410.07331) · [DSAgentBench](https://arxiv.org/abs/2608.10366)

### [实验优化](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=experiments#survey) · 程序搜索到底优化了什么？

AIDE 在代码树中选择值得调试或改进的分支。AlphaEvolve 和 ShinkaEvolve 借助可执行评分器保留候选并产生变体。搜索越久，评分器的细小偏差越可能左右最终选择。

**如何验证** 用同样的总预算比较随机搜索、调参和代码搜索。保留独立测试集，报告重复运行的分布。

**开放问题** 在新数据和不同硬件上，最优候选是否仍然占优？

[AIDE](https://arxiv.org/abs/2502.13138) · [AlphaEvolve](https://arxiv.org/abs/2506.13131) · [ShinkaEvolve](https://arxiv.org/abs/2509.19349)

### [研究复现](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=reproduction#survey) · 复现代码、复现数字、复现结论有何区别？

PaperBench 将复现拆成可逐项打分的实现要求。RECLAIM 提前锁定需要重现的发现。ReproBoundary 同时追问是否忠实执行、是否超出预算。实现了多数模块，仍可能漏掉决定论文结论的对照组。

**如何验证** 为主结论保存数据版本、执行入口、基线、随机种子和误差容限，逐项给出重跑证据。

**开放问题** 精确数字难以重现时，效应方向与排序能否跨种子保持？

[PaperBench](https://arxiv.org/abs/2504.01848) · [RECLAIM](https://arxiv.org/abs/2609.28850) · [ReproBoundary](https://arxiv.org/abs/2612.03381)

### [写作配图](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=writing#survey) · 怎样让文字、图表和证据保持一致？

AutoSurvey 由大纲组织跨论文综合，ScholarCopilot 在写作位置预测引用。PaperBanana 将图示生成交给专门角色，交互版允许作者多轮修订。文字与图像都会引入源材料里没有的细节。

**如何验证** 把定量图绑定到数据文件，对照原文核对示意图的箭头、符号与适用条件。

**开放问题** 改动实验设置后，摘要、正文和图注能否同步更新？

[AutoSurvey](https://arxiv.org/abs/2406.10252) · [ScholarCopilot](https://arxiv.org/abs/2504.00824) · [PaperBanana](https://arxiv.org/abs/2601.23265) · [PaperBanana-Interact](https://arxiv.org/abs/2608.30241)

### [审稿核查](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=peer-review#survey) · 怎样让评审建议可供作者核查？

SciFact 要求找到能支持或反驳陈述的证据，FActScore 把长文本拆成逐条可验的事实。评审辅助研究把焦点移到人身上，考察反馈是否更清晰、哪些判断仍应由审稿人作出。

**如何验证** 给每条质疑附上原文位置、理由与可执行的修改建议。查不到证据时保留不确定性。

**开放问题** 模型评审与生成器来自同一家族时，对共同盲点有多敏感？

[SciFact](https://arxiv.org/abs/2004.14974) · [FActScore](https://arxiv.org/abs/2305.14251) · [Review Feedback](https://arxiv.org/abs/2504.09737) · [Evidence assistants](https://arxiv.org/abs/2612.25241)

### [评测基准](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=benchmark#survey) · 为什么科研智能体没有一个通用总分？

MLE-bench 用竞赛结果评价工程能力。RE-Bench 让人和智能体在不同时间预算下解研发问题。PaperBench 聚焦复现，ResearchClawBench 则覆盖完整研究任务。目标、信息权限和评分单位不同，跨表总分容易产生误导。

**如何验证** 比较前先列出可见数据、算力、工具权限、人工提示和独立验证方式。

**开放问题** 换掉评分模型或隐藏测试集后，方法排名会怎样变化？

[MLE-bench](https://arxiv.org/abs/2410.07095) · [RE-Bench](https://arxiv.org/abs/2411.15114) · [PaperBench](https://arxiv.org/abs/2504.01848) · [ResearchClawBench](https://arxiv.org/abs/2606.07591)

### [领域科学](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=domain-science#survey) · 不同领域如何定义一次有效验证？

LeanDojo 和 DeepSeek-Prover 可以把形式化证明交给证明助手。材料计算与无线仿真需要检查模拟条件、近似误差和物理约束。一个程序通过检查，只说明它满足了对应验证器的要求。

**如何验证** 核对形式命题是否表达原问题，或在独立模拟器和边界条件下重复结果。

**开放问题** 当验证一次的成本很高时，如何在探索新方向和重复测量之间分配预算？

[LeanDojo](https://arxiv.org/abs/2306.15626) · [DeepSeek-Prover V2](https://arxiv.org/abs/2504.21801) · [CompMat-Bench](https://arxiv.org/abs/2610.00636) · [WiScientist](https://arxiv.org/abs/2612.23943)

### [工具框架](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=zh&chapter=infrastructure#survey) · 增加角色、记忆或工具，哪一个带来了收益？

ReAct 让行动结果进入后续推理，Reflexion 复用上轮反馈，AutoGen 组织角色间通信，DSPy 通过指标优化多步调用。它们分别改变可见信息、历史状态、协作结构和优化目标，可以独立做消融。

**如何验证** 先跑单智能体基线，再逐项增加记忆、工具与分工，同时记录调用量、延迟和成功率。

**开放问题** 固定令牌和时间预算后，角色协作还优于同一模型重复采样吗？

[ReAct](https://arxiv.org/abs/2210.03629) · [Reflexion](https://arxiv.org/abs/2303.11366) · [AutoGen](https://arxiv.org/abs/2308.08155) · [DSPy](https://arxiv.org/abs/2310.03714)

## 项目目录

### 文献检索 (23)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 85,737 | 2026-12-26 | 从文档中分离文本、表格和公式 |
| [docling-project/docling](https://github.com/docling-project/docling) | 72,454 | 2026-12-26 | 将不同版式的文档解析为统一结构 |
| [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG) | 41,328 | 2026-12-25 | 联合使用图结构与向量进行检索 |
| [google/langextract](https://github.com/google/langextract) | 39,783 | 2026-12-23 | 将抽取结果定位回源文本片段 |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | 37,375 | 2026-12-21 | 围绕实体关系和社区摘要查询语料 |
| [allenai/olmocr](https://github.com/allenai/olmocr) | 19,885 | 2026-03-25 | 用视觉语言模型将 PDF 转为可检索文本 |
| [huggingface/sentence-transformers](https://github.com/huggingface/sentence-transformers) | 19,427 | 2026-12-24 | 训练和评测嵌入及重排序模型 |
| [zotero/zotero](https://github.com/zotero/zotero) | 16,306 | 2026-12-26 | 整理文献、批注与参考文献条目 |
| [facebookresearch/nougat](https://github.com/facebookresearch/nougat) | 10,099 | 2025-02-21 | 将学术文档页面转写为标记文本 |
| [Future-House/paper-qa](https://github.com/Future-House/paper-qa) | 9,827 | 2026-12-14 | 基于科学文献问答，并给出支持答案的引用。 |
| [grobidOrg/grobid](https://github.com/grobidOrg/grobid) | 5,286 | 2026-12-25 | 识别论文作者、章节和参考文献 |
| [stanford-futuredata/ColBERT](https://github.com/stanford-futuredata/ColBERT) | 3,972 | 2025-10-14 | 使用词元级后期交互为文档排序 |
| [juliye2025/evil-read-arxiv](https://github.com/juliye2025/evil-read-arxiv) | 1,852 | 2026-09-15 | Claude Code + Obsidian 论文阅读 |
| [AkariAsai/OpenScholar](https://github.com/AkariAsai/OpenScholar) | 1,703 | 2025-08-13 | 文献检索与带出处的长文综合 |
| [allenai/s2orc](https://github.com/allenai/s2orc) | 1,103 | 2024-04-26 | 利用论文语料和引文关联做语料研究 |
| [ZimoLiao/scholaraio](https://github.com/ZimoLiao/scholaraio) | 593 | 2026-11-16 | AI驱动的学术研究终端 |
| [allenai/s2orc-doc2json](https://github.com/allenai/s2orc-doc2json) | 479 | 2024-04-11 | 把论文全文转换为结构化 JSON |
| [allenai/scholarphi](https://github.com/allenai/scholarphi) | 429 | 2026-10-27 | 在阅读论文时就地查看符号释义 |
| [ymx10086/ResearchClaw](https://github.com/ymx10086/ResearchClaw) | 312 | 2026-04-04 | 基于OpenClaw的个人研究助手 |
| [allenai/s2-folks](https://github.com/allenai/s2-folks) · 已归档 | 278 | 2025-01-24 | 查阅 Semantic Scholar API 查询示例 |
| [allenai/SPECTER2](https://github.com/allenai/SPECTER2) | 148 | 2026-02-24 | 按论文级向量检索相似工作 |
| [ZakeryZhu/Agent-for-Research](https://github.com/ZakeryZhu/Agent-for-Research) | 114 | 2026-12-25 | 检索 Zotero 文献库，阅读 PDF 并核查来源。 |
| [allenai/aspire](https://github.com/allenai/aspire) | 55 | 2023-08-20 | 对论文局部内容做细粒度相似检索 |

### 多步调研 (15)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 87,695 | 2026-12-26 | 跨平台研究聚合，覆盖Reddit/X/YouTube/HN |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | 86,797 | 2026-12-26 | 通过沙盒工具和记忆管理长时间的检索与编程任务。 |
| [stanford-oval/storm](https://github.com/stanford-oval/storm) | 32,098 | 2025-09-30 | 从多个视角调查主题，撰写带出处的文章。 |
| [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) | 31,344 | 2026-12-19 | 检索网页或本地材料，形成带引用的报告。 |
| [Alibaba-NLP/DeepResearch](https://github.com/Alibaba-NLP/DeepResearch) | 20,241 | 2026-02-27 | 研究通义深度搜索智能体的训练和推理 |
| [dzhng/deep-research](https://github.com/dzhng/deep-research) | 20,012 | 2026-12-24 | 以可控深度和广度递归搜索主题 |
| [google-gemini/gemini-fullstack-langgraph-quickstart](https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart) | 18,446 | 2026-06-14 | 用搜索和反思节点搭建多轮调研流程 |
| [langchain-ai/open_deep_research](https://github.com/langchain-ai/open_deep_research) · 已归档 | 12,670 | 2026-08-10 | 开源深度研究Agent，支持多模型和MCP服务器 |
| [langchain-ai/local-deep-researcher](https://github.com/langchain-ai/local-deep-researcher) · 已归档 | 9,447 | 2026-10-15 | 使用本地模型多轮检索并修订报告 |
| [nickscamara/open-deep-research](https://github.com/nickscamara/open-deep-research) | 6,315 | 2025-05-07 | 结合网页抽取与推理生成调研结果 |
| [OpenBMB/UltraRAG](https://github.com/OpenBMB/UltraRAG) | 5,776 | 2026-12-21 | 配置和比较多步检索增强流程 |
| [jina-ai/node-DeepResearch](https://github.com/jina-ai/node-DeepResearch) | 5,268 | 2026-12-25 | 根据中间答案继续检索，直到用完预算或找到答案 |
| [stanford-oval/WikiChat](https://github.com/stanford-oval/WikiChat) | 1,638 | 2026-01-31 | 通过检索维基语料核查对话事实 |
| [TIGER-AI-Lab/OpenResearcher](https://github.com/TIGER-AI-Lab/OpenResearcher) | 1,305 | 2026-06-10 | 深度研究轨迹合成 |
| [jkudish/librarium](https://github.com/jkudish/librarium) | 137 | 2026-12-21 | 对照多个检索与问答服务的答案和来源。 |

### 选题构思 (7)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [RUC-NLPIR/Arbor](https://github.com/RUC-NLPIR/Arbor) | 1,177 | 2026-11-03 | 用实验结果逐步修正假设树。 |
| [CL-ML/open-collider](https://github.com/CL-ML/open-collider) | 354 | 2026-05-16 | 借用其他领域的机制探索新问题 |
| [HKUDS/DeepInnovator](https://github.com/HKUDS/DeepInnovator) | 294 | 2026-03-06 | 辅助探索文献线索并提出研究想法。 |
| [allenai/autodiscovery-neurips](https://github.com/allenai/autodiscovery-neurips) | 217 | 2026-08-13 | 基于贝叶斯惊异度寻找值得解释的规律 |
| [jataware/open-coscientist](https://github.com/jataware/open-coscientist) | 75 | 2026-02-25 | 受 Google AI co-scientist 启发的独立开源实现。 |
| [artificial-scientist-lab/SciMuse](https://github.com/artificial-scientist-lab/SciMuse) | 43 | 2026-12-08 | 用知识图谱和语言模型提出候选选题 |
| [Anikethh/IRIS-Interactive-Research-Ideation-System](https://github.com/Anikethh/IRIS-Interactive-Research-Ideation-System) | 42 | 2026-05-10 | 交互式提出、修改和比较研究假设 |

### 科研系统 (16)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 102,956 | 2026-03-26 | 在单张 GPU 上修改 nanochat 训练代码，用实验结果筛选改进。 |
| [microsoft/RD-Agent](https://github.com/microsoft/RD-Agent) | 15,931 | 2026-12-10 | 迭代提出研发任务并验证实现 |
| [SakanaAI/AI-Scientist](https://github.com/SakanaAI/AI-Scientist) | 15,182 | 2026-12-09 | 提出假设、运行代码并整理研究结果。 |
| [aiming-lab/AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw) | 15,122 | 2026-08-19 | 从想法到论文的全自动研究 |
| [SakanaAI/AI-Scientist-v2](https://github.com/SakanaAI/AI-Scientist-v2) | 7,661 | 2026-12-09 | 通过树搜索探索不同的实验方案。 |
| [SamuelSchmidgall/AgentLaboratory](https://github.com/SamuelSchmidgall/AgentLaboratory) | 5,979 | 2025-08-20 | 按研究阶段分配助手角色并允许人工反馈 |
| [HKUDS/AI-Researcher](https://github.com/HKUDS/AI-Researcher) | 5,975 | 2026-12-26 | 串联论文阅读、方案构思、实现和论文写作 |
| [EvoScientist/EvoScientist](https://github.com/EvoScientist/EvoScientist) | 5,077 | 2026-12-26 | 用历史实验记录指导多个智能体开展后续研究。 |
| [aipoch/open-science](https://github.com/aipoch/open-science) | 3,984 | 2026-12-25 | 在本地工作台组织文献与智能体工作流 |
| [ResearAI/DeepScientist](https://github.com/ResearAI/DeepScientist) | 3,500 | 2026-06-28 | 保留实验记忆并在本地迭代下一轮方案 |
| [OpenNSWM-Lab/FAROS](https://github.com/OpenNSWM-Lab/FAROS) | 3,000 | 2026-10-21 | 按研究计划组织任务步骤与证据。 |
| [InternScience/SageAgent](https://github.com/InternScience/SageAgent) | 1,484 | 2026-07-29 | 使用 InternAgent 规划并执行长周期科研任务。 |
| [Muuuun/luxas](https://github.com/Muuuun/luxas) | 1,177 | 2026-11-08 | 从研究问题出发，组织材料并编译论文。 |
| [SakanaAI/AI-Scientist-v3](https://github.com/SakanaAI/AI-Scientist-v3) | 910 | 2026-12-24 | 协调编程智能体运行实验、做消融并起草论文。 |
| [SpectrAI-Initiative/InnoScale](https://github.com/SpectrAI-Initiative/InnoScale) | 400 | 2026-12-26 | 原名 InnoClaw，提供科研任务组织与协作工具。 |
| [wanshuiyin/SuperARIS](https://github.com/wanshuiyin/SuperARIS) | 280 | 2026-12-15 | 用 ARIS 技能协调多个智能体分工完成科研任务。 |

### 数据分析 (11)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [openinterpreter/openinterpreter](https://github.com/openinterpreter/openinterpreter) | 69,124 | 2026-12-22 | 将自然语言分析任务交给本地代码解释器 |
| [sinaptik-ai/pandas-ai](https://github.com/sinaptik-ai/pandas-ai) | 24,006 | 2025-10-28 | 用自然语言查询数据表与数据库 |
| [microsoft/data-formulator](https://github.com/microsoft/data-formulator) | 17,850 | 2026-12-24 | 用自然语言和图形界面共同定义转换与图表 |
| [jupyterlab/jupyterlab](https://github.com/jupyterlab/jupyterlab) | 15,472 | 2026-12-23 | 交互检查代码单元、变量和输出 |
| [autogluon/autogluon](https://github.com/autogluon/autogluon) | 10,886 | 2026-12-23 | 为表格与时间序列构建自动建模基线 |
| [EpistasisLab/tpot](https://github.com/EpistasisLab/tpot) | 10,059 | 2025-09-11 | 以遗传编程搜索机器学习流水线 |
| [automl/auto-sklearn](https://github.com/automl/auto-sklearn) | 8,155 | 2026-12-15 | 自动选择预处理流程和分类或回归模型 |
| [microsoft/TaskWeaver](https://github.com/microsoft/TaskWeaver) · 已归档 | 6,153 | 2026-03-23 | 用代码和插件执行多步数据分析 |
| [ruc-datalab/DeepAnalyze](https://github.com/ruc-datalab/DeepAnalyze) | 4,897 | 2026-11-02 | 自主探索表格数据并撰写分析报告 |
| [jupyterlab/jupyter-ai](https://github.com/jupyterlab/jupyter-ai) | 4,469 | 2026-12-25 | 在交互式笔记本环境里使用 AI 助手 |
| [microsoft/FLAML](https://github.com/microsoft/FLAML) | 4,446 | 2026-12-25 | 在给定计算预算下搜索模型与参数 |

### 实验优化 (17)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 96,398 | 2026-12-26 | 让编码智能体执行和测试代码修改 |
| [labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations) | 67,869 | 2026-11-02 | 对照带注释的论文实现检查实验代码 |
| [SWE-agent/SWE-agent](https://github.com/SWE-agent/SWE-agent) | 21,039 | 2026-12-21 | 让智能体在代码仓库中解决具体问题 |
| [optuna/optuna](https://github.com/optuna/optuna) | 15,292 | 2026-12-11 | 按试验结果选择参数并提前停止低潜力实验 |
| [microsoft/nni](https://github.com/microsoft/nni) · 已归档 | 14,367 | 2024-07-03 | 组织自动调参与神经网络架构搜索 |
| [davebcn87/pi-autoresearch](https://github.com/davebcn87/pi-autoresearch) | 8,590 | 2026-12-04 | pi的自主实验循环扩展 |
| [algorithmicsuperintelligence/openevolve](https://github.com/algorithmicsuperintelligence/openevolve) | 8,130 | 2026-12-26 | 用评估器引导程序进化的开源实现 |
| [uditgoenka/autoresearch](https://github.com/uditgoenka/autoresearch) | 6,999 | 2026-12-01 | Claude自动研究技能 - 自主目标迭代 |
| [facebookresearch/nevergrad](https://github.com/facebookresearch/nevergrad) | 4,250 | 2026-12-24 | 为缺少梯度的目标搜索参数 |
| [hyperspaceai/agi](https://github.com/hyperspaceai/agi) | 2,105 | 2026-10-17 | 分布式AGI系统，自主AI Agent协作 |
| [trevin-creator/autoresearch-mlx](https://github.com/trevin-creator/autoresearch-mlx) | 1,923 | 2026-07-02 | Karpathy autoresearch的Apple Silicon移植版 |
| [WecoAI/aideml](https://github.com/WecoAI/aideml) | 1,670 | 2026-11-21 | 搜索代码修改树并以验证集分数选择分支 |
| [RightNow-AI/autokernel](https://github.com/RightNow-AI/autokernel) · 已归档 | 1,652 | 2026-12-22 | GPU内核优化的自动研究 |
| [SakanaAI/ShinkaEvolve](https://github.com/SakanaAI/ShinkaEvolve) | 1,634 | 2026-12-24 | 保留程序档案并迭代进化候选解 |
| [google-deepmind/funsearch](https://github.com/google-deepmind/funsearch) | 1,167 | 2024-02-05 | 根据评分筛选语言模型生成的程序 |
| [simple-agent-lab/RSIHub](https://github.com/simple-agent-lab/RSIHub) | 423 | 2026-12-25 | 固定评估器与可修改范围研究自改进 |
| [google-deepmind/alphaevolve_results](https://github.com/google-deepmind/alphaevolve_results) | 312 | 2026-01-05 | 查阅发布的算法发现结果和示例 |

### 研究复现 (21)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | 39,066 | 2026-12-26 | 追踪多步模型调用和提示版本 |
| [mlflow/mlflow](https://github.com/mlflow/mlflow) | 30,426 | 2026-12-26 | 记录参数、产物、指标和执行轨迹 |
| [PrefectHQ/prefect](https://github.com/PrefectHQ/prefect) | 24,384 | 2026-12-26 | 调度、重试并监控重复运行的实验任务 |
| [treeverse/dvc](https://github.com/treeverse/dvc) | 16,066 | 2026-12-25 | 版本化数据并复跑依赖数据的流水线 |
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | 12,815 | 2026-12-25 | 检查检索、工具调用与响应轨迹 |
| [wandb/wandb](https://github.com/wandb/wandb) | 11,396 | 2026-12-25 | 比较模型训练日志和实验产物 |
| [kedro-org/kedro](https://github.com/kedro-org/kedro) | 11,094 | 2026-12-18 | 将数据集目录与分析步骤分开管理 |
| [hydra-ecosystem/hydra](https://github.com/hydra-ecosystem/hydra) | 10,811 | 2026-12-26 | 组合配置并保存多组试验的参数 |
| [Netflix/metaflow](https://github.com/Netflix/metaflow) | 10,420 | 2026-12-25 | 管理数据科学流程及步骤产物 |
| [traceloop/openllmetry](https://github.com/traceloop/openllmetry) | 7,602 | 2026-12-24 | 用开放遥测标准记录模型调用 |
| [clearml/clearml](https://github.com/clearml/clearml) | 6,991 | 2026-12-22 | 追踪实验、模型和远程任务 |
| [nteract/papermill](https://github.com/nteract/papermill) | 6,507 | 2026-10-05 | 用参数批量执行笔记本并保存输出 |
| [aimhubio/aim](https://github.com/aimhubio/aim) | 6,311 | 2026-11-07 | 对比不同训练任务的指标与超参数 |
| [brycewang-stanford/Auto-Empirical-Research-Skills](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) | 5,696 | 2026-12-25 | 为社会科学实证研究提供可复现的分析流程。 |
| [sapientinc/PRAXIST](https://github.com/sapientinc/PRAXIST) | 3,647 | 2026-09-23 | 并行比较实验，追踪方案的历次改进及其证据。 |
| [snakemake/snakemake](https://github.com/snakemake/snakemake) | 2,922 | 2026-12-22 | 用文件依赖关系声明可重跑工作流 |
| [wandb/weave](https://github.com/wandb/weave) | 1,157 | 2026-12-23 | 记录模型交互并比较评估结果 |
| [allenai/tango](https://github.com/allenai/tango) | 572 | 2024-05-30 | 缓存实验步骤并复用中间产物 |
| [chutingyean/Agent-Cockpit](https://github.com/chutingyean/Agent-Cockpit) | 527 | 2026-11-06 | 用证据白板追溯科研论断的来源。 |
| [fcakyon/labrat](https://github.com/fcakyon/labrat) | 512 | 2026-12-25 | 用复现和结果比较技能核对实验 |
| [OpenSAE/EverResearch](https://github.com/OpenSAE/EverResearch) | 360 | 2026-11-30 | 组织、检查和复现研究项目 |

### 写作配图 (10)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [Imbad0202/academic-research-skills](https://github.com/Imbad0202/academic-research-skills) | 61,849 | 2026-12-26 | 在 Claude Code 中组织论文起草、审阅与修改。 |
| [jgm/pandoc](https://github.com/jgm/pandoc) | 47,385 | 2026-12-26 | 在多种文档格式间转换正文和引用 |
| [Imbad0202/academic-research-skills-codex](https://github.com/Imbad0202/academic-research-skills-codex) | 16,130 | 2026-12-26 | 在 Codex 中完成研究和写作任务，保留人工审阅环节。 |
| [James-Yu/LaTeX-Workshop](https://github.com/James-Yu/LaTeX-Workshop) | 12,460 | 2026-12-24 | 编辑、编译和预览 LaTeX 文档 |
| [google-research/paper-orchestra](https://github.com/google-research/paper-orchestra) | 8,346 | 2026-12-21 | 协调多个智能体，将研究材料整理成论文初稿。 |
| [dwzhu-pku/PaperBanana](https://github.com/dwzhu-pku/PaperBanana) | 8,150 | 2026-12-24 | AI科学家学术图表自动化 |
| [quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli) | 6,305 | 2026-12-22 | 将代码、分析结果和正文一起发布 |
| [Trae1ounG/paper-plot-skills](https://github.com/Trae1ounG/paper-plot-skills) | 1,072 | 2026-04-20 | 按论文图形范式生成科研绘图代码 |
| [AutoSurveys/AutoSurvey](https://github.com/AutoSurveys/AutoSurvey) | 483 | 2025-02-07 | 按大纲组织检索证据并生成综述章节 |
| [TIGER-AI-Lab/ScholarCopilot](https://github.com/TIGER-AI-Lab/ScholarCopilot) | 253 | 2026-12-09 | 在学术写作过程中推荐引文并续写 |

### 审稿核查 (9)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [princeton-nlp/ALCE](https://github.com/princeton-nlp/ALCE) | 535 | 2024-10-09 | 分开评估答案质量和引用支持度 |
| [shmsw25/FActScore](https://github.com/shmsw25/FActScore) | 466 | 2025-04-13 | 拆解长文本并逐条核查原子事实 |
| [amazon-science/RefChecker](https://github.com/amazon-science/RefChecker) · 已归档 | 438 | 2025-05-16 | 按细粒度主张检测与参考材料的冲突 |
| [allenai/PeerRead](https://github.com/allenai/PeerRead) | 434 | 2025-12-09 | 研究论文与评审意见配对语料 |
| [prometheus-eval/prometheus](https://github.com/prometheus-eval/prometheus) | 327 | 2023-11-11 | 用明确评分细则生成文本反馈 |
| [allenai/scifact](https://github.com/allenai/scifact) | 289 | 2023-10-15 | 定位支持或反驳科学主张的摘要证据 |
| [openreview/openreview-py](https://github.com/openreview/openreview-py) | 279 | 2026-12-23 | 通过 API 分析公开投稿与评审记录 |
| [allenai/scicite](https://github.com/allenai/scicite) | 133 | 2019-12-01 | 识别引文在上下文中的用途 |
| [allenai/aries](https://github.com/allenai/aries) | 57 | 2023-07-05 | 将评审建议与作者实际修改段落配对 |

### 评测基准 (30)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [openai/evals](https://github.com/openai/evals) | 20,008 | 2026-12-22 | 构建并运行模型评测集 |
| [vibrantlabsai/ragas](https://github.com/vibrantlabsai/ragas) | 16,695 | 2026-11-14 | 评估检索上下文和答案忠实度 |
| [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | 14,753 | 2026-12-21 | 统一运行和报告语言模型基准 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,721 | 2026-12-25 | 批量运行并比较通用模型基线 |
| [SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) | 6,375 | 2026-09-18 | 用仓库测试评估真实问题的修复补丁 |
| [THUDM/AgentBench](https://github.com/THUDM/AgentBench) | 3,867 | 2026-02-08 | 在多种交互环境中评估通用智能体 |
| [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai) | 3,664 | 2026-12-25 | 组织任务、求解器和评分器开展评测 |
| [embeddings-benchmark/mteb](https://github.com/embeddings-benchmark/mteb) | 3,555 | 2026-12-26 | 多任务比较文本嵌入模型 |
| [openai/human-eval](https://github.com/openai/human-eval) | 3,449 | 2026-10-16 | 用单元测试判断生成函数的正确性 |
| [xlang-ai/OSWorld](https://github.com/xlang-ai/OSWorld) | 3,339 | 2026-12-22 | 评估跨桌面应用的开放任务 |
| [stanford-crfm/helm](https://github.com/stanford-crfm/helm) | 2,997 | 2026-09-01 | 多场景多指标比较基础模型 |
| [huggingface/lighteval](https://github.com/huggingface/lighteval) | 2,619 | 2026-11-18 | 对比模型在统一任务配置下的评测结果 |
| [beir-cellar/beir](https://github.com/beir-cellar/beir) | 2,348 | 2025-10-16 | 比较跨数据集的信息检索泛化能力 |
| [openai/mle-bench](https://github.com/openai/mle-bench) | 1,829 | 2026-12-22 | 在竞赛数据集上测试机器学习工程 |
| [web-arena-x/webarena](https://github.com/web-arena-x/webarena) | 1,658 | 2025-11-26 | 在可复现网站中测试多步浏览任务 |
| [sierra-research/tau-bench](https://github.com/sierra-research/tau-bench) | 1,538 | 2026-03-18 | 评估多轮交互中工具调用的一致性 |
| [ServiceNow/BrowserGym](https://github.com/ServiceNow/BrowserGym) | 1,467 | 2026-12-18 | 为网页智能体提供统一测试环境 |
| [openai/frontier-evals](https://github.com/openai/frontier-evals) | 1,360 | 2026-10-12 | 包含 PaperBench 的前沿能力评测集合 |
| [bigcode-project/bigcode-evaluation-harness](https://github.com/bigcode-project/bigcode-evaluation-harness) | 1,064 | 2025-07-22 | 对多种编程基准统一执行模型评测 |
| [Ayanami0730/deep_research_bench](https://github.com/Ayanami0730/deep_research_bench) | 864 | 2026-09-29 | 评估长篇调研报告及其引证 |
| [facebookresearch/MLGym](https://github.com/facebookresearch/MLGym) · 已归档 | 624 | 2025-08-10 | AI研究Agent新框架和基准 |
| [snap-stanford/MLAgentBench](https://github.com/snap-stanford/MLAgentBench) | 363 | 2024-06-19 | 检查智能体能否完成机器学习实验 |
| [OSU-NLP-Group/ScienceAgentBench](https://github.com/OSU-NLP-Group/ScienceAgentBench) | 195 | 2026-11-16 | 从研究任务描述生成数据分析程序 |
| [METR/RE-Bench](https://github.com/METR/RE-Bench) · 已归档 | 171 | 2026-10-20 | 在多档时间预算下比较研发任务表现 |
| [facebookresearch/Mini-Frontier-Lab](https://github.com/facebookresearch/Mini-Frontier-Lab) | 156 | 2026-12-06 | 评测智能体完成从预训练到模型服务各环节任务的能力。 |
| [facebookresearch/airs-bench](https://github.com/facebookresearch/airs-bench) | 128 | 2026-10-10 | Meta的AI研究科学基准测试 |
| [princeton-nlp/LitSearch](https://github.com/princeton-nlp/LitSearch) | 115 | 2026-12-02 | 用真实来源的问题测试论文检索 |
| [InternScience/SciEvalKit](https://github.com/InternScience/SciEvalKit) | 88 | 2026-08-30 | 科学智能评估工具 |
| [GAIR-NLP/ResearcherBench](https://github.com/GAIR-NLP/ResearcherBench) | 57 | 2026-07-21 | 测试前沿科学问题的深度调研能力 |
| [allenai/SciRIFF](https://github.com/allenai/SciRIFF) | 49 | 2025-03-17 | 测试模型理解科学文献并遵循指令的能力 |

### 领域科学 (14)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [leanprover-community/mathlib4](https://github.com/leanprover-community/mathlib4) | 4,924 | 2026-12-26 | 为形式化证明提供数学定义与引理 |
| [google-deepmind/alphageometry](https://github.com/google-deepmind/alphageometry) | 4,921 | 2026-01-13 | 结合神经模型与符号推理求解几何题 |
| [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | 4,455 | 2026-12-24 | 构建与验证物理仿真代理模型 |
| [google-deepmind/alphatensor](https://github.com/google-deepmind/alphatensor) | 2,875 | 2024-04-22 | 研究自动发现的矩阵乘法算法 |
| [openai/prm800k](https://github.com/openai/prm800k) · 已归档 | 2,151 | 2023-06-01 | 分析数学推理的逐步反馈标签 |
| [google-deepmind/formal-conjectures](https://github.com/google-deepmind/formal-conjectures) | 1,574 | 2026-12-26 | 在形式化猜想集合上测试证明工具 |
| [deepseek-ai/DeepSeek-Prover-V2](https://github.com/deepseek-ai/DeepSeek-Prover-V2) | 1,344 | 2025-07-18 | 探索形式化证明中的子目标分解 |
| [microsoft/aurora](https://github.com/microsoft/aurora) | 1,060 | 2026-12-21 | 用地球系统预报模型构造预测基线 |
| [lean-dojo/LeanDojo](https://github.com/lean-dojo/LeanDojo) | 866 | 2026-12-20 | 从 Lean 提取训练数据并交互验证证明 |
| [google-deepmind/alphadev](https://github.com/google-deepmind/alphadev) · 已归档 | 740 | 2023-06-20 | 检查自动发现的排序算法实现 |
| [microsoft/mattersim](https://github.com/microsoft/mattersim) | 619 | 2026-12-22 | 评估材料原子尺度模拟模型 |
| [deepseek-ai/DeepSeek-Prover-V1.5](https://github.com/deepseek-ai/DeepSeek-Prover-V1.5) | 600 | 2024-08-16 | 研究结合证明助手反馈的搜索 |
| [Goedel-LM/Goedel-Prover](https://github.com/Goedel-LM/Goedel-Prover) | 247 | 2025-04-04 | 研究形式化语句与证明生成 |
| [lisresearchgroup/math-rsi](https://github.com/lisresearchgroup/math-rsi) | 84 | 2026-12-25 | 记录数学探索过程，迭代验证证明。 |

### 工具框架 (30)

| 仓库 | 星标 | 最近推送 | 用途 |
| --- | ---: | --- | --- |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 276,309 | 2026-12-26 | 从多次任务中提炼可复用技能的个人智能体。 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | 93,187 | 2026-12-26 | 查阅标准化工具接入的服务器示例 |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 62,262 | 2026-12-26 | 用角色与任务定义协作团队 |
| [microsoft/autogen](https://github.com/microsoft/autogen) · 已归档 | 62,035 | 2026-11-12 | 通过对话组织多个智能体 |
| [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | 61,767 | 2026-12-21 | 科学分析与计算任务的可复用技能集合。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,387 | 2026-12-22 | 把文档数据接入模型查询流程 |
| [HKUDS/nanobot](https://github.com/HKUDS/nanobot) | 51,008 | 2026-12-26 | 轻量个人助手，可连接聊天平台与外部工具。 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 46,821 | 2026-12-26 | 用有状态图编排可中断的任务 |
| [ray-project/ray](https://github.com/ray-project/ray) | 44,643 | 2026-12-25 | 在集群上并发调度实验与训练任务 |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | 39,666 | 2026-12-25 | 根据开发集上的指标优化语言模型程序 |
| [zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | 33,917 | 2026-12-26 | Rust实现的高速自主AI助手 |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 31,612 | 2026-03-24 | OpenClaw用例社区合集 |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | 31,579 | 2026-12-26 | 定义工具、交接流程与运行轨迹 |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | 30,989 | 2026-12-24 | 用代码表达工具调用和执行过程 |
| [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | 27,329 | 2026-12-25 | 搭建可组合的文档检索和生成链路 |
| [google/adk-python](https://github.com/google/adk-python) | 22,833 | 2026-12-24 | 搭建和评估多智能体应用 |
| [openai/swarm](https://github.com/openai/swarm) | 22,372 | 2026-04-15 | 学习轻量的智能体交接与协作示例 |
| [wanshuiyin/Auto-claude-code-research-in-sleep](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) | 21,338 | 2026-12-24 | 用 ARIS 技能探索选题、开展实验并交叉审阅。 |
| [microsoft/agent-lightning](https://github.com/microsoft/agent-lightning) | 19,258 | 2026-12-18 | 从智能体任务轨迹中学习 |
| [RightNow-AI/openfang](https://github.com/RightNow-AI/openfang) · 已归档 | 18,292 | 2026-12-22 | 开源Agent操作系统 |
| [camel-ai/camel](https://github.com/camel-ai/camel) | 18,166 | 2026-12-21 | 模拟分工协作的角色对话 |
| [QwenLM/Qwen-Agent](https://github.com/QwenLM/Qwen-Agent) | 17,349 | 2026-03-04 | 组合模型、工具调用和检索增强组件 |
| [cft0808/edict](https://github.com/cft0808/edict) | 17,180 | 2026-09-28 | 多Agent编排框架 |
| [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | 15,461 | 2026-10-11 | 覆盖机器学习实验与工程任务的技能库。 |
| [nearai/ironclaw](https://github.com/nearai/ironclaw) | 12,727 | 2026-11-09 | 用 Rust 构建的智能体运行环境，提供工具隔离和凭据管理。 |
| [OpenBMB/AgentVerse](https://github.com/OpenBMB/AgentVerse) | 5,184 | 2024-09-09 | 组建多智能体团队与模拟环境 |
| [mims-harvard/ToolUniverse](https://github.com/mims-harvard/ToolUniverse) | 1,963 | 2026-12-25 | 让智能体检索和调用科学计算与查询工具。 |
| [OpenBMB/AgentCPM](https://github.com/OpenBMB/AgentCPM) | 839 | 2026-10-22 | 研究智能体模型训练与部署流程 |
| [microsoft/agent-framework](https://github.com/microsoft/agent-framework) | 504 | 2026-12-24 | 组合智能体与长流程工作流 |
| [K-Dense-AI/science-superpowers](https://github.com/K-Dense-AI/science-superpowers) | 391 | 2026-09-13 | 用可组合的方法技能组织计算研究流程。 |

## 精选论文

### 文献检索

- 2026-09-27 · Ding, Jianrong et al. · [Inspire: Benchmarking Scientific Literature Search for Open Research Problems](https://arxiv.org/abs/2609.33233) — 隐藏问题的解法，检查检索能否找到破题线索。
- 2026-04-28 · Xiong, Lei et al. · [AutoResearchBench: Benchmarking AI Agents on Complex Scientific Literature Discovery](https://arxiv.org/abs/2604.25256) — 考察复杂科研需求下的多步文献发现。
- 2025-02-25 · Poznanski, Jake et al. · [olmOCR: Unlocking Trillions of Tokens in PDFs with Vision Language Models](https://arxiv.org/abs/2502.18443) · [代码](https://github.com/allenai/olmocr) — 研究如何批量把 PDF 转成保持阅读顺序的文本。
- 2024-11-21 · Asai, Akari et al. · [OpenScholar: Synthesizing Scientific Literature with Retrieval-augmented LMs](https://arxiv.org/abs/2411.14199) · [代码](https://github.com/AkariAsai/OpenScholar) — 在论文语料上检索、生成并修订带引用的长答案。
- 2024-10-08 · Guo, Zirui et al. · [LightRAG: Simple and Fast Retrieval-Augmented Generation](https://arxiv.org/abs/2410.05779) · [代码](https://github.com/HKUDS/LightRAG) — 把实体关系图与多层次检索结合。
- 2024-09-27 · Wang, Bin et al. · [MinerU: An Open-Source Solution for Precise Document Content Extraction](https://arxiv.org/abs/2409.18839) · [代码](https://github.com/opendatalab/MinerU) — 拆分文档布局、正文、数学表达式和表格。
- 2024-09-10 · Skarlinski, Michael D. et al. · [Language agents achieve superhuman synthesis of scientific knowledge](https://arxiv.org/abs/2409.13740) · [代码](https://github.com/Future-House/paper-qa) — 通过检索、证据筛选和综合回答真实文献问题。
- 2024-08-19 · Auer, Christoph et al. · [Docling Technical Report](https://arxiv.org/abs/2408.09869) · [代码](https://github.com/docling-project/docling) — 给出版面理解与表格结构识别的文档管线。
- 2024-07-10 · Ajith, Anirudh et al. · [LitSearch: A Retrieval Benchmark for Scientific Literature Search](https://arxiv.org/abs/2407.18940) · [代码](https://github.com/princeton-nlp/LitSearch) — 用自然语言提问，检查能否找到目标论文。
- 2024-06-10 · Wadden, David et al. · [SciRIFF: A Resource to Enhance Language Model Instruction-Following over Scientific Literature](https://arxiv.org/abs/2406.07835) · [代码](https://github.com/allenai/SciRIFF) — 用多类科研文本任务训练并评估指令遵循。
- 2024-04-24 · Edge, Darren et al. · [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](https://arxiv.org/abs/2404.16130) · [代码](https://github.com/microsoft/graphrag) — 通过实体社区摘要回答涉及整个语料的问题。
- 2023-12-08 · Lála, Jakub et al. · [PaperQA: Retrieval-Augmented Generative Agent for Scientific Research](https://arxiv.org/abs/2312.07559) · [代码](https://github.com/Future-House/paper-qa) — 检索文档片段，为回答保留可查证的来源。
- 2023-10-17 · Asai, Akari et al. · [Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection](https://arxiv.org/abs/2310.11511) — 学习何时检索以及如何评判生成内容。
- 2023-08-25 · Blecher, Lukas et al. · [Nougat: Neural Optical Understanding for Academic Documents](https://arxiv.org/abs/2308.13418) · [代码](https://github.com/facebookresearch/nougat) — 用视觉模型把学术页面转写成可解析标记。
- 2021-11-16 · Mysore, Sheshera et al. · [Multi-Vector Models with Textual Guidance for Fine-Grained Scientific Document Similarity](https://arxiv.org/abs/2111.08366) · [代码](https://github.com/allenai/aspire) — 针对具体方面而非整篇主题度量论文相似性。
- 2020-04-27 · Khattab, Omar et al. · [ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT](https://arxiv.org/abs/2004.12832) · [代码](https://github.com/stanford-futuredata/ColBERT) — 查询与文档分开编码，在词元层面匹配。

### 多步调研

- 2026-03-17 · Li, Zhuofeng et al. · [OpenResearcher: A Fully Open Pipeline for Long-Horizon Deep Research Trajectory Synthesis](https://arxiv.org/abs/2603.20278) · [代码](https://github.com/TIGER-AI-Lab/OpenResearcher) — 研究如何开放地合成长程深度检索轨迹。
- 2026-03-11 · Ren, Ruiyang et al. · [Emulating Clinician Cognition via Self-Evolving Deep Clinical Research](https://arxiv.org/abs/2603.10677) — 研究临床推理中的多轮证据检索。
- 2026-02-05 · Hu, Tiansheng et al. · [SAGE: Benchmarking and Improving Retrieval for Deep Research Agents](https://arxiv.org/abs/2602.05975) — 检查不同检索器如何影响多步调研。
- 2026-01-13 · Li, Ruizhe et al. · [DeepResearch Bench II: Diagnosing Deep Research Agents via Rubrics from Expert Reports](https://arxiv.org/abs/2601.08536) · [代码](https://github.com/Ayanami0730/deep_research_bench) — 从专家报告中提取细粒度的调研评分要求。
- 2025-10-28 · Tongyi DeepResearch Team et al. · [Tongyi DeepResearch Technical Report](https://arxiv.org/abs/2510.24701) · [代码](https://github.com/Alibaba-NLP/DeepResearch) — 分析长程搜索智能体的数据、训练和推理设计。
- 2025-07-22 · Xu, Tianze et al. · [ResearcherBench: Evaluating Deep AI Research Systems on the Frontiers of Scientific Inquiry](https://arxiv.org/abs/2507.16280) · [代码](https://github.com/GAIR-NLP/ResearcherBench) — 把深度检索置于前沿研究问题中考察。
- 2025-07-20 · Tao, Zhengwei et al. · [WebShaper: Agentically Data Synthesizing via Information-Seeking Formalization](https://arxiv.org/abs/2507.15061) · [代码](https://github.com/Alibaba-NLP/DeepResearch) — 用形式化信息查找任务合成训练样本。
- 2025-07-03 · Li, Kuan et al. · [WebSailor: Navigating Super-human Reasoning for Web Agent](https://arxiv.org/abs/2507.02592) · [代码](https://github.com/Alibaba-NLP/DeepResearch) — 研究复杂搜索问题中的多步推理训练。
- 2025-06-13 · Du, Mingxuan et al. · [DeepResearch Bench: A Comprehensive Benchmark for Deep Research Agents](https://arxiv.org/abs/2506.11763) · [代码](https://github.com/Ayanami0730/deep_research_bench) — 分开评估长报告的内容与引文支持。
- 2025-05-28 · Wu, Jialong et al. · [WebDancer: Towards Autonomous Information Seeking Agency](https://arxiv.org/abs/2505.22648) · [代码](https://github.com/Alibaba-NLP/DeepResearch) — 用检索轨迹训练自主信息查找策略。
- 2025-05-06 · FutureSearch et al. · [Deep Research Bench: Evaluating AI Web Research Agents](https://arxiv.org/abs/2506.06287) — 用受控网页环境减少网页变化对评测的干扰。
- 2025-04-16 · Wei, Jason et al. · [BrowseComp: A Simple Yet Challenging Benchmark for Browsing Agents](https://arxiv.org/abs/2504.12516) — 用线索复杂但答案简短的问题隔离检索能力。
- 2025-02-07 · Wu, Junde et al. · [Agentic Reasoning: A Streamlined Framework for Enhancing LLM Reasoning with Agentic Tools](https://arxiv.org/abs/2502.04644) — 在推理过程中选择网页、代码和记忆工具。
- 2025-01-13 · Wu, Jialong et al. · [WebWalker: Benchmarking LLMs in Web Traversal](https://arxiv.org/abs/2501.07572) · [代码](https://github.com/Alibaba-NLP/DeepResearch) — 检验能否从网站内部导航到多层页面的证据。
- 2024-08-27 · Jiang, Yucheng et al. · [Into the Unknown Unknowns: Engaged Human Learning through Participation in Language Model Agent Conversations](https://arxiv.org/abs/2408.15232) · [代码](https://github.com/stanford-oval/storm) — 让读者参与智能体对话，主动补充尚未想到的问题。
- 2024-02-22 · Shao, Yijia et al. · [Assisting in Writing Wikipedia-like Articles From Scratch with Large Language Models](https://arxiv.org/abs/2402.14207) · [代码](https://github.com/stanford-oval/storm) — 模拟多视角访谈，先研究主题再拟大纲和撰文。

### 选题构思

- 2026-10-16 · Zhong, Jianyuan et al. · [DiscoveryRSI: Recursively Learning to Discover Valuable Hypotheses](https://arxiv.org/abs/2610.23839) — 研究递归学习能否提高后续假设的价值。
- 2026-09-27 · Huang, Nan et al. · [DISCERN: Can AI Agents Work Like Scientists and Guide Discovery?](https://arxiv.org/abs/2609.33357) — 考察智能体能否根据证据引导后续发现。
- 2026-09-07 · Mo, Yunxiang et al. · [AgentIdeaBench: Benchmarking Scientific Ideation in the Agent Era](https://arxiv.org/abs/2609.07611) — 在智能体工作流中比较科学选题表现。
- 2026-06-10 · Jin, Jiajie et al. · [Toward Generalist Autonomous Research via Hypothesis-Tree Refinement](https://arxiv.org/abs/2606.11926) · [代码](https://github.com/RUC-NLPIR/Arbor) — 研究假设树如何指导下一轮实验选择。
- 2026-03-11 · Schopf, Tim et al. · [Is this Idea Novel? An Automated Benchmark for Judgment of Research Ideas](https://arxiv.org/abs/2603.10303) — 把提出想法和判断已有想法是否新颖分开评测。
- 2025-04-23 · Garikaparthi, Aniketh et al. · [IRIS: Interactive Research Ideation System for Accelerating Scientific Discovery](https://arxiv.org/abs/2504.16728) · [代码](https://github.com/Anikethh/IRIS-Interactive-Research-Ideation-System) — 让研究者在生成过程中主动修改假设。
- 2025-02-26 · Gottweis, Juraj et al. · [Accelerating scientific discovery with Co-Scientist](https://arxiv.org/abs/2502.18864) — 由多个智能体提出和评议科学假设。
- 2024-09-06 · Si, Chenglei et al. · [Can LLMs Generate Novel Research Ideas? A Large-Scale Human Study with 100+ NLP Researchers](https://arxiv.org/abs/2409.04109) — 由研究者盲评人和模型提出的选题，区分新意和可行性。
- 2024-05-27 · Gu, Xuemei et al. · [Generating Interesting Scientific Ideas using Knowledge Graphs and LLMs: Evaluations with 100 Research Group Leaders](https://arxiv.org/abs/2405.17044) · [代码](https://github.com/artificial-scientist-lab/SciMuse) — 用知识图谱组合跨域概念，让研究组负责人评价想法。
- 2024-04-11 · Baek, Jinheon et al. · [ResearchAgent: Iterative Research Idea Generation over Scientific Literature with Large Language Models](https://arxiv.org/abs/2404.07738) — 从关联论文提炼问题，用迭代评议修订方案。

### 科研系统

- 2026-12-07 · Ou, Shigang et al. · [Playground Platform: Exploring Verification Stacks for Agentic Science in the Wild](https://arxiv.org/abs/2612.10165) — 分析工具权限、算力与验证方式如何影响科研智能体。
- 2026-12-06 · Wu, Jieke et al. · [ResearchWorld: Evaluating and Improving AI Research Agents](https://arxiv.org/abs/2612.09905) — 将项目状态与可替换的编程智能体分开，评测长期科研任务。
- 2026-10-13 · Lange, Robert Tjarko et al. · [The Agentic Scientist: Orchestrating Coding Agents for Automated Scientific (Co-)Discovery](https://arxiv.org/abs/2610.18933) · [代码](https://github.com/SakanaAI/AI-Scientist-v3) — 研究编程智能体如何分工开展实验和论文写作。
- 2026-10-06 · Du, Wenyu et al. · [Can AI Agents Make Open-Ended Scientific Discovery? Evidence from Station](https://arxiv.org/abs/2610.08927) — 观察多个智能体在开放环境中的长期发现行为。
- 2026-06-30 · Tang, Qiong et al. · [FARS: A Fully Automated Research System Deployed at Scale](https://arxiv.org/abs/2606.31651) — 在共享工作区中考察多课题科研自动化。
- 2026-06-29 · Ding, Tianyu et al. · [Autonomous Research Agents: A Survey of AI Scientists and the Verification Gap](https://arxiv.org/abs/2608.05179) — 沿科研流程归纳自动化能力，追问结论由谁验证。
- 2026-05-19 · Liu, Jiaqi et al. · [AutoResearchClaw: Self-Reinforcing Autonomous Research with Human-AI Collaboration](https://arxiv.org/abs/2605.20025) · [代码](https://github.com/aiming-lab/AutoResearchClaw) — 跨轮次积累失败记录和反馈，改变后续尝试。
- 2026-03-09 · Lyu, Yougang et al. · [EvoScientist: Towards Multi-Agent Evolving AI Scientists for End-to-End Scientific Discovery](https://arxiv.org/abs/2603.08127) · [代码](https://github.com/EvoScientist/EvoScientist) — 研究科研智能体如何复用过去任务的经验。
- 2026-02-09 · Feng, Shiyang et al. · [InternAgent-1.5: A Unified Agentic Framework for Long-Horizon Autonomous Scientific Discovery](https://arxiv.org/abs/2602.08990) · [代码](https://github.com/InternScience/SageAgent) — 介绍跨学科长周期科研任务的智能体框架。
- 2025-05-24 · Tang, Jiabin et al. · [AI-Researcher: Autonomous Scientific Innovation](https://arxiv.org/abs/2505.18705) · [代码](https://github.com/HKUDS/AI-Researcher) — 串联论文、方案、代码与成稿，考察自主创新流程。
- 2025-04-10 · Yamada, Yutaro et al. · [The AI Scientist-v2: Workshop-Level Automated Scientific Discovery via Agentic Tree Search](https://arxiv.org/abs/2504.08066) · [代码](https://github.com/SakanaAI/AI-Scientist-v2) — 用树搜索探索多个实验方向。
- 2025-01-08 · Schmidgall, Samuel et al. · [Agent Laboratory: Using LLM Agents as Research Assistants](https://arxiv.org/abs/2501.04227) · [代码](https://github.com/SamuelSchmidgall/AgentLaboratory) — 研究人类反馈如何插入分工明确的智能体流程。
- 2024-08-12 · Lu, Chris et al. · [The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery](https://arxiv.org/abs/2408.06292) · [代码](https://github.com/SakanaAI/AI-Scientist) — 串联选题、代码执行和论文撰写。

### 数据分析

- 2026-08-11 · Rahman, Mizanur et al. · [DSAgentBench: Can Agents Automate End-to-End Data-Science Workflows in Real Computer Environments?](https://arxiv.org/abs/2608.10366) — 在真实计算机环境中测试跨工具完成数据分析的能力。
- 2025-10-19 · Zhang, Shaolei et al. · [DeepAnalyze: Agentic Large Language Models for Autonomous Data Science](https://arxiv.org/abs/2510.16872) · [代码](https://github.com/ruc-datalab/DeepAnalyze) — 用面向数据科学的智能体模型完成探索与报告。
- 2025-05-20 · Yang, Xu et al. · [R&D-Agent: An LLM-Agent Framework Towards Autonomous Data Science](https://arxiv.org/abs/2505.14738) · [代码](https://github.com/microsoft/RD-Agent) — 在数据科学任务中循环提出方案、实现并比较结果。
- 2025-02-19 · Zhang, Dan et al. · [DataSciBench: An LLM Agent Benchmark for Data Science](https://arxiv.org/abs/2502.13897) — 覆盖多个数据科学阶段，按任务选择验证方式。
- 2024-10-09 · Huang, Yiming et al. · [DA-Code: Agent Data Science Code Generation Benchmark for Large Language Models](https://arxiv.org/abs/2410.07331) — 从自然语言分析请求生成并运行数据科学代码。
- 2024-02-28 · Hong, Sirui et al. · [Data Interpreter: An LLM Agent For Data Science](https://arxiv.org/abs/2402.18679) — 将数据问题组织为动态任务图并逐步执行。

### 实验优化

- 2025-09-17 · Lange, Robert Tjarko et al. · [ShinkaEvolve: Towards Open-Ended And Sample-Efficient Program Evolution](https://arxiv.org/abs/2509.19349) · [代码](https://github.com/SakanaAI/ShinkaEvolve) — 通过候选选择与评估反馈减少程序进化试验量。
- 2025-06-16 · Novikov, Alexander et al. · [AlphaEvolve: A coding agent for scientific and algorithmic discovery](https://arxiv.org/abs/2506.13131) · [代码](https://github.com/google-deepmind/alphaevolve_results) — 用可执行评分器引导语言模型修改算法。
- 2025-02-18 · Jiang, Zhengyao et al. · [AIDE: AI-Driven Exploration in the Space of Code](https://arxiv.org/abs/2502.13138) · [代码](https://github.com/WecoAI/aideml) — 在代码候选树上安排生成、调试和改进。
- 2024-05-06 · Yang, John et al. · [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) · [代码](https://github.com/SWE-agent/SWE-agent) — 分析智能体与代码环境的接口如何影响补丁生成。
- 2023-10-05 · Huang, Qian et al. · [MLAgentBench: Evaluating Language Agents on Machine Learning Experimentation](https://arxiv.org/abs/2310.03302) · [代码](https://github.com/snap-stanford/MLAgentBench) — 记录机器学习任务中的实验执行与迭代。
- 2023-09-07 · Yang, Chengrun et al. · [Large Language Models as Optimizers](https://arxiv.org/abs/2309.03409) — 根据历史候选和评分提出新的优化方向。

### 研究复现

- 2026-12-02 · Sun, Suping et al. · [ReproBoundary: How Reliably Can Coding Agents Reproduce AI Research Papers?](https://arxiv.org/abs/2612.03381) — 同时检查执行忠实度、资源上限与结果有效性。
- 2026-11-17 · Zhang, Yuchen et al. · [SciWorkBench: A Benchmark for Real Scientific Workflows](https://arxiv.org/abs/2611.22490) — 用真实科学工作流检查智能体的连续任务执行。
- 2026-09-23 · Salunkhe, Mithil et al. · [RECLAIM: Can Agents Reproduce the Claims of Machine Learning Papers?](https://arxiv.org/abs/2609.28850) — 提前指定待验证的核心结果，检查结论能否复现。
- 2026-08-26 · Li, Jin et al. · [Praxist: From Experimental Artifacts to Solution Lineages](https://arxiv.org/abs/2608.25955) · [代码](https://github.com/sapientinc/PRAXIST) — 追踪方案在多轮相关实验中的演变。
- 2025-04-02 · Starace, Giulio et al. · [PaperBench: Evaluating AI's Ability to Replicate AI Research](https://arxiv.org/abs/2504.01848) · [代码](https://github.com/openai/frontier-evals) — 把论文复现要求拆成可逐项核查的评分细则。

### 写作配图

- 2026-08-31 · Wu, Xueqing et al. · [PaperBanana-Interact: Scientific Diagram Refinement with Multi-Turn Human Feedback](https://arxiv.org/abs/2608.30241) — 利用多轮作者反馈修改科研示意图。
- 2026-04-06 · Song, Yiwen et al. · [PaperOrchestra: A Multi-Agent Framework for Automated AI Research Paper Writing](https://arxiv.org/abs/2604.05018) · [代码](https://github.com/google-research/paper-orchestra) — 将论文写作拆分成多个智能体协作完成的任务。
- 2026-01-30 · Zhu, Dawei et al. · [PaperBanana: Automating Academic Illustration for AI Scientists](https://arxiv.org/abs/2601.23265) · [代码](https://github.com/dwzhu-pku/PaperBanana) — 研究如何自动生成学术插图。
- 2025-04-01 · Wang, Yubo et al. · [ScholarCopilot: Training Large Language Models for Academic Writing with Accurate Citations](https://arxiv.org/abs/2504.00824) · [代码](https://github.com/TIGER-AI-Lab/ScholarCopilot) — 联合学习学术续写和参考文献推荐。
- 2024-06-10 · Wang, Yidong et al. · [AutoSurvey: Large Language Models Can Automatically Write Surveys](https://arxiv.org/abs/2406.10252) · [代码](https://github.com/AutoSurveys/AutoSurvey) — 按检索、大纲、分节写作和整合组织长综述。
- 2023-06-21 · D'Arcy, Mike et al. · [ARIES: A Corpus of Scientific Paper Edits Made in Response to Peer Reviews](https://arxiv.org/abs/2306.12587) · [代码](https://github.com/allenai/aries) — 把审稿意见对齐到论文版本间的实际修改。
- 2023-05-24 · Gao, Tianyu et al. · [Enabling Large Language Models to Generate Text with Citations](https://arxiv.org/abs/2305.14627) · [代码](https://github.com/princeton-nlp/ALCE) — 分开衡量答案正确性、流畅度与引用质量。
- 2019-04-02 · Cohan, Arman et al. · [Structural Scaffolds for Citation Intent Classification in Scientific Publications](https://arxiv.org/abs/1904.01608) · [代码](https://github.com/allenai/scicite) — 根据上下文区分背景、方法和结果等引用意图。

### 审稿核查

- 2026-10-21 · Wang, Zhouyang et al. · [From AI Reviewers to Evidence Assistants: Quantifying the Human-AI Responsibility Boundary in Peer Review](https://arxiv.org/abs/2612.25241) — 区分定位证据与独立做出审稿判断的责任。
- 2026-07-10 · Goo, Taewan et al. · [Evaluating and Guarding Citation Faithfulness in Agentic Scientific Synthesis](https://arxiv.org/abs/2607.20527) — 检验负责判断引文支持关系的评判器是否可靠。
- 2025-08-14 · Zeng, Sihang et al. · [ReviewRL: Towards Automated Scientific Review with RL](https://arxiv.org/abs/2508.10308) — 探索用强化学习改善审稿反馈质量。
- 2025-04-13 · Thakkar, Nitya et al. · [Can LLM feedback enhance review quality? A randomized study of 20K reviews at ICLR 2025](https://arxiv.org/abs/2504.09737) — 用随机试验研究反馈助手对人类评审的影响。
- 2024-05-23 · Hu, Xiangkun et al. · [RefChecker: Reference-based Fine-grained Hallucination Checker and Benchmark for Large Language Models](https://arxiv.org/abs/2405.14486) · [代码](https://github.com/amazon-science/RefChecker) — 抽取细粒度主张并检查参考文本中的依据。
- 2023-10-12 · Kim, Seungone et al. · [Prometheus: Inducing Fine-grained Evaluation Capability in Language Models](https://arxiv.org/abs/2310.08491) · [代码](https://github.com/prometheus-eval/prometheus) — 用明确评分量表和参考答案生成评语。
- 2023-05-23 · Min, Sewon et al. · [FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation](https://arxiv.org/abs/2305.14251) · [代码](https://github.com/shmsw25/FActScore) — 把长文拆成原子事实，逐项对照可信材料。
- 2023-05-19 · Gou, Zhibin et al. · [CRITIC: Large Language Models Can Self-Correct with Tool-Interactive Critiquing](https://arxiv.org/abs/2305.11738) — 引入外部工具反馈核对并修订模型答案。
- 2022-10-25 · Wadden, David et al. · [SciFact-Open: Towards open-domain scientific claim verification](https://arxiv.org/abs/2210.13777) — 把主张核验扩展到开放检索语料。
- 2020-04-30 · Wadden, David et al. · [Fact or Fiction: Verifying Scientific Claims](https://arxiv.org/abs/2004.14974) · [代码](https://github.com/allenai/scifact) — 检索相关摘要并定位支持或反驳主张的证据。
- 2018-04-25 · Kang, Dongyeop et al. · [A Dataset of Peer Reviews (PeerRead): Collection, Insights and NLP Applications](https://arxiv.org/abs/1804.09635) · [代码](https://github.com/allenai/PeerRead) — 整理投稿及其评审意见，研究评审文本和结果。

### 评测基准

- 2026-12-10 · Zhu, Jiacheng et al. · [Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?](https://arxiv.org/abs/2612.17333) · [代码](https://github.com/facebookresearch/Mini-Frontier-Lab) — 测试智能体能否接续使用同一个语言模型，完成多个训练阶段。
- 2026-12-07 · He, Jianbiao et al. · [AutoResearch Arena: An Evidence-Linked Benchmark for Auto-research Agents](https://arxiv.org/abs/2612.10395) — 在保留框架工作流的同时将研究得分关联到证据。
- 2026-11-25 · Zhou, Zeqi et al. · [REE: A Scientific Research Entrance Exam for AI Agents](https://arxiv.org/abs/2611.34646) — 比较开放研究问题上相对已有基线的进展。
- 2026-10-13 · Kim, Seungone et al. · [Into the Unknown: Benchmarking AI agents on open scientific research problems](https://arxiv.org/abs/2610.19159) — 给定起始论文和研究方向，评价后续研究。
- 2026-09-30 · Geng, Jiayi et al. · [EurekaBench: Measuring Agentic Ability to Discover New Scientific Insights](https://arxiv.org/abs/2610.00492) — 考察能否从观测中提出新的解释。
- 2026-05-28 · Xu, Wanghan et al. · [ResearchClawBench: A Benchmark for End-to-End Autonomous Scientific Research](https://arxiv.org/abs/2606.07591) — 从已发表的工作构造跨领域端到端研究任务。
- 2026-03-12 · Maniparambil, Mayug et al. · [TopoBench: Benchmarking LLMs on Hard Topological Reasoning](https://arxiv.org/abs/2603.12133) — 评估语言模型解决拓扑推理问题的能力。
- 2026-02-06 · Lupidi, Alisia et al. · [AIRS-Bench: a Suite of Tasks for Frontier AI Research Science Agents](https://arxiv.org/abs/2602.06855) · [代码](https://github.com/facebookresearch/airs-bench) — 用完整科研任务评估智能体的表现。
- 2025-02-20 · Nathani, Deepak et al. · [MLGym: A New Framework and Benchmark for Advancing AI Research Agents](https://arxiv.org/abs/2502.14499) · [代码](https://github.com/facebookresearch/MLGym) — 构造可运行的研究环境，比较智能体改进基线的能力。
- 2024-11-22 · Wijk, Hjalmar et al. · [RE-Bench: Evaluating frontier AI R&D capabilities of language model agents against human experts](https://arxiv.org/abs/2411.15114) · [代码](https://github.com/METR/RE-Bench) — 在不同时间预算下比较智能体与人类专家。
- 2024-10-09 · Chan, Jun Shern et al. · [MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering](https://arxiv.org/abs/2410.07095) · [代码](https://github.com/openai/mle-bench) — 用竞赛中的隐藏测试集衡量机器学习工程。
- 2024-10-07 · Chen, Ziru et al. · [ScienceAgentBench: Toward Rigorous Assessment of Language Agents for Data-Driven Scientific Discovery](https://arxiv.org/abs/2410.05080) · [代码](https://github.com/OSU-NLP-Group/ScienceAgentBench) — 从科学任务描述出发，检查生成程序的结果。
- 2024-06-17 · Yao, Shunyu et al. · [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045) · [代码](https://github.com/sierra-research/tau-bench) — 检查智能体在用户交互中能否稳定地调用工具。
- 2024-04-11 · Xie, Tianbao et al. · [OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments](https://arxiv.org/abs/2404.07972) · [代码](https://github.com/xlang-ai/OSWorld) — 在真实电脑环境里评测跨应用操作。
- 2023-10-10 · Jimenez, Carlos E. et al. · [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) · [代码](https://github.com/SWE-bench/SWE-bench) — 从真实问题出发，用软件测试验证代码修复。
- 2023-08-07 · Liu, Xiao et al. · [AgentBench: Evaluating LLMs as Agents](https://arxiv.org/abs/2308.03688) · [代码](https://github.com/THUDM/AgentBench) — 在多环境中检查交互决策能力。
- 2023-07-25 · Zhou, Shuyan et al. · [WebArena: A Realistic Web Environment for Building Autonomous Agents](https://arxiv.org/abs/2307.13854) · [代码](https://github.com/web-arena-x/webarena) — 用可执行网页任务评估浏览智能体。
- 2022-11-16 · Liang, Percy et al. · [Holistic Evaluation of Language Models](https://arxiv.org/abs/2211.09110) · [代码](https://github.com/stanford-crfm/helm) — 结合多种场景与指标描述语言模型表现。
- 2022-10-13 · Muennighoff, Niklas et al. · [MTEB: Massive Text Embedding Benchmark](https://arxiv.org/abs/2210.07316) · [代码](https://github.com/embeddings-benchmark/mteb) — 跨任务评估文本向量的适用范围。
- 2021-07-07 · Chen, Mark et al. · [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374) · [代码](https://github.com/openai/human-eval) — 用隐藏测试检查生成函数的行为。
- 2021-04-17 · Thakur, Nandan et al. · [BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models](https://arxiv.org/abs/2104.08663) · [代码](https://github.com/beir-cellar/beir) — 在异构数据集上比较检索器的迁移表现。

### 领域科学

- 2026-12-21 · Fu, Yuming et al. · [Measuring progress in embodied AI for autonomous scientific experimentation](https://arxiv.org/abs/2612.35038) — 考察具身系统能否执行指定实验并提供回答问题的证据。
- 2026-12-15 · Guo, Yuan et al. · [An AI scientist for verifiable wireless communications research](https://arxiv.org/abs/2612.23943) — 检查无线通信研究结果能否追溯到代码、数据和验证记录。
- 2026-11-06 · Hsiang, Ryan et al. · [LeanDojo-v2: A Comprehensive Library for AI-Assisted Theorem Proving in Lean](https://arxiv.org/abs/2611.09048) — 将数据提取、训练与交互证明接入同一工具库。
- 2026-10-14 · He, Gaolei et al. · [IneqAgent: Agentic Inequality Proving in Lean with Symbolic Computation](https://arxiv.org/abs/2610.20681) — 把符号计算与 Lean 中的不等式证明结合。
- 2026-09-30 · Zhang, Chenmu et al. · [CompMat-Bench: Benchmarking AI Agents for Computational Materials Science](https://arxiv.org/abs/2610.00636) — 研究如何评测需要昂贵模拟的计算材料任务。
- 2026-09-01 · Kang, Kaiyue et al. · [RingMoClaw: An Experience-Inspired Multi-Agent Framework for Self-Evolving Research in Remote Sensing](https://arxiv.org/abs/2609.00814) — 研究在遥感任务中积累和复用经验的多智能体。
- 2026-05-21 · Tsoukalas, George et al. · [Advancing Mathematics Research with AI-Driven Formal Proof Search](https://arxiv.org/abs/2605.22763) — 研究形式化证明搜索在开放数学问题上的适用性。
- 2025-04-30 · Ren, Z. Z. et al. · [DeepSeek-Prover-V2: Advancing Formal Mathematical Reasoning via Reinforcement Learning for Subgoal Decomposition](https://arxiv.org/abs/2504.21801) · [代码](https://github.com/deepseek-ai/DeepSeek-Prover-V2) — 将复杂证明分解为子目标并组合验证。
- 2025-02-11 · Lin, Yong et al. · [Goedel-Prover: A Frontier Model for Open-Source Automated Theorem Proving](https://arxiv.org/abs/2502.07640) · [代码](https://github.com/Goedel-LM/Goedel-Prover) — 研究由形式化语句生成扩充的证明训练数据。
- 2024-08-15 · Xin, Huajian et al. · [DeepSeek-Prover-V1.5: Harnessing Proof Assistant Feedback for Reinforcement Learning and Monte-Carlo Tree Search](https://arxiv.org/abs/2408.08152) · [代码](https://github.com/deepseek-ai/DeepSeek-Prover-V1.5) — 用证明助手反馈和树搜索探索形式化证明。
- 2024-05-20 · Bodnar, Cristian et al. · [A Foundation Model for the Earth System](https://arxiv.org/abs/2405.13063) · [代码](https://github.com/microsoft/aurora) — 研究如何用同一地球系统模型处理多类预报任务。
- 2024-05-08 · Yang, Han et al. · [MatterSim: A Deep Learning Atomistic Model Across Elements, Temperatures and Pressures](https://arxiv.org/abs/2405.04967) · [代码](https://github.com/microsoft/mattersim) — 评估不同物理条件下原子模拟的泛化。
- 2023-06-27 · Yang, Kaiyu et al. · [LeanDojo: Theorem Proving with Retrieval-Augmented Language Models](https://arxiv.org/abs/2306.15626) · [代码](https://github.com/lean-dojo/LeanDojo) — 检索已有前提，在 Lean 中交互检验证明步骤。
- 2023-05-31 · Lightman, Hunter et al. · [Let's Verify Step by Step](https://arxiv.org/abs/2305.20050) · [代码](https://github.com/openai/prm800k) — 比较数学推理中步骤级监督与最终结果监督。

### 工具框架

- 2026-03-11 · Zhang, Linghao · [Nurture-First Agent Development: Building Domain-Expert AI Agents Through Conversational Knowledge Crystallization](https://arxiv.org/abs/2603.10808) — 将对话中积累的知识用于构建专业智能体。
- 2025-08-05 · Luo, Xufang et al. · [Agent Lightning: Train ANY AI Agents with Reinforcement Learning](https://arxiv.org/abs/2508.03680) · [代码](https://github.com/microsoft/agent-lightning) — 将任务执行轨迹与强化学习更新解耦。
- 2023-10-05 · Khattab, Omar et al. · [DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines](https://arxiv.org/abs/2310.03714) · [代码](https://github.com/stanfordnlp/dspy) — 用样例和度量编译多步语言模型调用。
- 2023-08-22 · Wang, Lei et al. · [A Survey on Large Language Model based Autonomous Agents](https://arxiv.org/abs/2308.11432) — 按智能体的组成和应用回顾早期研究。
- 2023-08-21 · Chen, Weize et al. · [AgentVerse: Facilitating Multi-Agent Collaboration and Exploring Emergent Behaviors](https://arxiv.org/abs/2308.10848) · [代码](https://github.com/OpenBMB/AgentVerse) — 组织分工、交互和反馈，研究多智能体协作。
- 2023-08-16 · Wu, Qingyun et al. · [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155) · [代码](https://github.com/microsoft/autogen) — 用智能体间的对话组织协作和执行。
- 2023-08-01 · Hong, Sirui et al. · [MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework](https://arxiv.org/abs/2308.00352) — 将标准流程引入多角色软件协作。
- 2023-05-17 · Yao, Shunyu et al. · [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](https://arxiv.org/abs/2305.10601) — 生成多条推理路径并对中间状态评分。
- 2023-03-31 · Li, Guohao et al. · [CAMEL: Communicative Agents for "Mind" Exploration of Large Language Model Society](https://arxiv.org/abs/2303.17760) · [代码](https://github.com/camel-ai/camel) — 通过角色分工研究合作式问题求解。
- 2023-03-20 · Shinn, Noah et al. · [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366) — 用文本反馈形成跨轮次可复用的经验。
- 2022-10-06 · Yao, Shunyu et al. · [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — 交替生成推理与动作，让环境反馈进入下一步。

## 科研系统

- [AI co-scientist](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/) · Google Research
- [FARS](https://arxiv.org/abs/2606.31651) · Analemma

## 维护

GitHub 元数据按日刷新，新增项目和论文经人工核对后收录。 [Workflow](AUTO_UPDATE.md) · [Guide](MAINTAIN.md) · [Archive](trends/)

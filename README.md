<img src="logo.svg" alt="" width="72">

# AI Research Agent Stack

[Interactive research atlas](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en) · [中文](README_CN.md) · [Data](data.json)

A bilingual survey of research agents, scientific tools and evaluation. Explore the map, compare evidence and export selected papers to BibTeX.

**2026-12-25 UTC** · 203 repositories · 2,970,378 stars · 137 papers

Counts include 13 archived repositories. Stars measure GitHub popularity, not research quality.

## Survey guide

This narrative survey covers selected GitHub projects and arXiv records. Inclusion does not imply peer review or independent replication.

[Compare benchmarks](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en#compare) · [Search papers](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en#papers)

### [Literature](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=literature-research#survey) · How far is a retrieved paper from an answer?

LitSearch stops at retrieving target papers. PaperQA2 must select evidence within those results. OpenScholar goes on to synthesize cited answers across sources. Separating these steps reveals whether a counterexample was missed in search or misread during writing.

**How to check** Swap generators over the same retrieved passages and check support for each central claim.

**Open question** Can a system find evidence confined to tables or appendices?

[LitSearch](https://arxiv.org/abs/2407.18940) · [PaperQA2](https://arxiv.org/abs/2409.13740) · [OpenScholar](https://arxiv.org/abs/2411.14199)

### [Web research](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=deep-research#survey) · Does finding an obscure fact predict report quality?

STORM gathers perspectives before outlining. BrowseComp isolates the hunt for a short verifiable answer. DeepResearch Bench keeps the harder task of organizing and citing a report. Bench II derives rubrics from expert reports to expose missing arguments.

**How to check** Match search budgets, record access times and separate factual accuracy, coverage and citation support.

**Open question** Do more searches add independent evidence or copies of one source?

[STORM](https://arxiv.org/abs/2402.14207) · [BrowseComp](https://arxiv.org/abs/2504.12516) · [DeepResearch Bench](https://arxiv.org/abs/2506.11763) · [DeepResearch Bench II](https://arxiv.org/abs/2601.08536)

### [Ideation](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=ideation#survey) · How does a novel idea become a falsifiable hypothesis?

ResearchAgent revises proposals from linked papers. AI co-scientist distributes generation, comparison and revision across roles. Both can expand the pool. Expert evaluations and AgentIdeaBench motivate checking feasibility, retrieval coverage and duplication alongside novelty.

**How to check** Require the closest prior work, the predicted difference and an observation that would refute it.

**Open question** With fixed expert time, how many distinct directions survive a larger candidate pool?

[ResearchAgent](https://arxiv.org/abs/2404.07738) · [AI co-scientist](https://arxiv.org/abs/2502.18864) · [Novel ideas](https://arxiv.org/abs/2409.04109) · [AgentIdeaBench](https://arxiv.org/abs/2609.07611)

### [AI scientists](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=full-stack-research#survey) · Where should a researcher intervene in an automated study?

The first AI Scientist connects ideation, execution and reporting. Version two branches into a tree of experiments. Version three studies coordination with coding agents and human collaborators. As the search expands, the choice of which successes and failures to report matters more.

**How to check** Link proposals to logs and figures. Report interventions and failed-run costs separately.

**Open question** Which criteria still need a human author on an unfamiliar problem?

[AI-Scientist](https://arxiv.org/abs/2408.06292) · [AI-Scientist-v2](https://arxiv.org/abs/2504.08066) · [AI-Scientist-v3](https://arxiv.org/abs/2610.18933) · [Verification gap](https://arxiv.org/abs/2608.05179)

### [Analysis](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=analysis#survey) · Does running code imply sound analysis?

Data Interpreter represents analysis as a changing task graph. DA-Code tests executable solutions. DSAgentBench adds real desktop workflows across tools. This separates failures in planning, numerical work and state transfer.

**How to check** Check join keys, missing values and denominators on a known example before rerunning from a clean state.

**Open question** Does the report flag conclusions that change under plausible cleaning choices?

[Data Interpreter](https://arxiv.org/abs/2402.18679) · [DA-Code](https://arxiv.org/abs/2410.07331) · [DSAgentBench](https://arxiv.org/abs/2608.10366)

### [Experiments](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=experiments#survey) · What does a program search actually optimize?

AIDE chooses branches for debugging and improvement. AlphaEvolve and ShinkaEvolve use executable evaluators to retain candidates and propose variants. Small biases in an evaluator can dominate selection after many trials.

**How to check** Compare random search, tuning and code search at equal total cost. Keep a separate test set and report variation across runs.

**Open question** Does the winner transfer to different data and hardware?

[AIDE](https://arxiv.org/abs/2502.13138) · [AlphaEvolve](https://arxiv.org/abs/2506.13131) · [ShinkaEvolve](https://arxiv.org/abs/2509.19349)

### [Replication](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=reproduction#survey) · Did we reproduce the code, the number or the conclusion?

PaperBench decomposes implementation into rubric items. RECLAIM fixes target findings in advance. ReproBoundary considers both execution fidelity and resource limits. A high implementation score can coexist with a missing decisive control.

**How to check** Record data versions, commands, baselines, seeds and tolerances for each claim. Attach rerun evidence.

**Open question** If values vary, are the direction of the effect and method ranking stable?

[PaperBench](https://arxiv.org/abs/2504.01848) · [RECLAIM](https://arxiv.org/abs/2609.28850) · [ReproBoundary](https://arxiv.org/abs/2612.03381)

### [Writing](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=writing#survey) · How can prose, figures and evidence stay aligned?

AutoSurvey organizes synthesis around an outline. ScholarCopilot suggests citations in context. PaperBanana delegates diagram creation to specialized roles and its interactive extension supports revision. Both prose and diagrams can introduce details absent from the evidence.

**How to check** Bind quantitative plots to data files. Check diagram arrows, symbols and conditions against the source.

**Open question** Will a change to the experiment reach the abstract, body and captions?

[AutoSurvey](https://arxiv.org/abs/2406.10252) · [ScholarCopilot](https://arxiv.org/abs/2504.00824) · [PaperBanana](https://arxiv.org/abs/2601.23265) · [PaperBanana-Interact](https://arxiv.org/abs/2608.30241)

### [Review](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=peer-review#survey) · What makes a review comment actionable?

SciFact asks for evidence supporting or refuting a statement. FActScore decomposes long text into verifiable facts. Research on review assistance shifts attention to the reviewer, asking whether comments become clearer and which decisions require human judgment.

**How to check** Attach a passage, rationale and possible revision to each critique. Keep unresolved points explicit.

**Open question** Can a judge detect blind spots shared with the authoring model?

[SciFact](https://arxiv.org/abs/2004.14974) · [FActScore](https://arxiv.org/abs/2305.14251) · [Review Feedback](https://arxiv.org/abs/2504.09737) · [Evidence assistants](https://arxiv.org/abs/2612.25241)

### [Benchmarks](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=benchmark#survey) · Why is there no universal research-agent score?

MLE-bench measures competition performance. RE-Bench varies time budgets for humans and agents. PaperBench targets replication. ResearchClawBench covers complete studies. Their objectives, allowed information and scoring units differ.

**How to check** Match visible data, compute, tool permissions, human guidance and independent checks.

**Open question** How stable are rankings under a new judge or held-out test set?

[MLE-bench](https://arxiv.org/abs/2410.07095) · [RE-Bench](https://arxiv.org/abs/2411.15114) · [PaperBench](https://arxiv.org/abs/2504.01848) · [ResearchClawBench](https://arxiv.org/abs/2606.07591)

### [Domain AI](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=domain-science#survey) · What counts as verification in different fields?

LeanDojo and DeepSeek-Prover can submit formal proofs to a proof assistant. Materials and wireless simulations require checks on conditions, approximations and physical constraints. Passing a verifier establishes only the properties it checks.

**How to check** Inspect whether a formal statement matches the original problem or repeat simulations under independent conditions.

**Open question** When verification is expensive, how should a budget balance exploration and repeated measurement?

[LeanDojo](https://arxiv.org/abs/2306.15626) · [DeepSeek-Prover V2](https://arxiv.org/abs/2504.21801) · [CompMat-Bench](https://arxiv.org/abs/2610.00636) · [WiScientist](https://arxiv.org/abs/2612.23943)

### [Agent stack](https://caimingshuo.github.io/AI-Research-Agent-Stack/?lang=en&chapter=infrastructure#survey) · Which component earned its extra cost?

ReAct feeds observations into reasoning. Reflexion retains feedback between trials. AutoGen organizes conversations. DSPy optimizes model calls against a metric. They modify different parts of the system and can be ablated separately.

**How to check** Start with one agent. Add memory, tools and roles one at a time while tracking calls, latency and success.

**Open question** At fixed token and time budgets, do multiple roles beat repeated sampling?

[ReAct](https://arxiv.org/abs/2210.03629) · [Reflexion](https://arxiv.org/abs/2303.11366) · [AutoGen](https://arxiv.org/abs/2308.08155) · [DSPy](https://arxiv.org/abs/2310.03714)

## Project directory

### Literature (23)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 85,693 | 2026-12-25 | Extract text, tables and equations from documents |
| [docling-project/docling](https://github.com/docling-project/docling) | 72,426 | 2026-12-24 | Parse diverse page layouts into structured documents |
| [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG) | 41,321 | 2026-12-25 | Combine graph and vector retrieval |
| [google/langextract](https://github.com/google/langextract) | 39,780 | 2026-12-23 | Map structured extractions to source spans |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | 37,209 | 2026-12-21 | Query entity relationships and community summaries |
| [allenai/olmocr](https://github.com/allenai/olmocr) | 19,884 | 2026-03-25 | Use a vision-language model to read PDFs in sequence |
| [huggingface/sentence-transformers](https://github.com/huggingface/sentence-transformers) | 19,427 | 2026-12-24 | Train and evaluate embedding and reranking models |
| [zotero/zotero](https://github.com/zotero/zotero) | 16,296 | 2026-12-24 | Organize references, annotations and citations |
| [facebookresearch/nougat](https://github.com/facebookresearch/nougat) | 10,099 | 2025-02-21 | Transcribe academic page images into markup |
| [Future-House/paper-qa](https://github.com/Future-House/paper-qa) | 9,824 | 2026-12-14 | Answer questions over scientific documents with supporting citations. |
| [grobidOrg/grobid](https://github.com/grobidOrg/grobid) | 5,285 | 2026-12-24 | Extract authors, sections and bibliographic references |
| [stanford-futuredata/ColBERT](https://github.com/stanford-futuredata/ColBERT) | 3,972 | 2025-10-14 | Rank documents with late interaction between tokens |
| [juliye2025/evil-read-arxiv](https://github.com/juliye2025/evil-read-arxiv) | 1,852 | 2026-09-15 | Claude Code + Obsidian for papers |
| [AkariAsai/OpenScholar](https://github.com/AkariAsai/OpenScholar) | 1,703 | 2025-08-13 | Retrieve papers and synthesize cited answers |
| [allenai/s2orc](https://github.com/allenai/s2orc) | 1,104 | 2024-04-26 | Study scholarly documents and citation links at corpus scale |
| [ZimoLiao/scholaraio](https://github.com/ZimoLiao/scholaraio) | 593 | 2026-11-16 | AI agent-powered academic research terminal |
| [allenai/s2orc-doc2json](https://github.com/allenai/s2orc-doc2json) | 479 | 2024-04-11 | Convert scholarly full text into structured JSON |
| [allenai/scholarphi](https://github.com/allenai/scholarphi) | 429 | 2026-10-27 | Inspect symbol definitions while reading a paper |
| [ymx10086/ResearchClaw](https://github.com/ymx10086/ResearchClaw) | 312 | 2026-04-04 | Personal AI research assistant built on OpenClaw |
| [allenai/s2-folks](https://github.com/allenai/s2-folks) · Archived | 278 | 2025-01-24 | Explore query examples for Semantic Scholar APIs |
| [allenai/SPECTER2](https://github.com/allenai/SPECTER2) | 148 | 2026-02-24 | Find related papers using document embeddings |
| [ZakeryZhu/Agent-for-Research](https://github.com/ZakeryZhu/Agent-for-Research) | 104 | 2026-12-24 | Search a Zotero library, ask questions about PDFs and check sources. |
| [allenai/aspire](https://github.com/allenai/aspire) | 55 | 2023-08-20 | Retrieve papers by similarity of specific aspects |

### Web research (15)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 87,455 | 2026-12-25 | Cross-platform research aggregation across Reddit, X, YouTube, HN |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | 86,773 | 2026-12-25 | Run long research and coding tasks with sandboxed tools and memory. |
| [stanford-oval/storm](https://github.com/stanford-oval/storm) | 32,095 | 2025-09-30 | Research a topic from multiple perspectives and draft a sourced article. |
| [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) | 31,327 | 2026-12-19 | Investigate web or local sources and produce a report with citations. |
| [Alibaba-NLP/DeepResearch](https://github.com/Alibaba-NLP/DeepResearch) | 20,239 | 2026-02-27 | Explore training and inference for Tongyi DeepResearch |
| [dzhng/deep-research](https://github.com/dzhng/deep-research) | 20,011 | 2026-12-24 | Explore a question with adjustable search depth and breadth |
| [google-gemini/gemini-fullstack-langgraph-quickstart](https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart) | 18,441 | 2026-06-14 | Connect search and reflection nodes in a research workflow |
| [langchain-ai/open_deep_research](https://github.com/langchain-ai/open_deep_research) · Archived | 12,668 | 2026-08-10 | Open source deep research agent supporting multiple models and MCP servers |
| [langchain-ai/local-deep-researcher](https://github.com/langchain-ai/local-deep-researcher) · Archived | 9,448 | 2026-10-15 | Search and refine a report with local models |
| [nickscamara/open-deep-research](https://github.com/nickscamara/open-deep-research) | 6,316 | 2025-05-07 | Combine web extraction and reasoning for research reports |
| [OpenBMB/UltraRAG](https://github.com/OpenBMB/UltraRAG) | 5,777 | 2026-12-21 | Configure and compare multi-step retrieval pipelines |
| [jina-ai/node-DeepResearch](https://github.com/jina-ai/node-DeepResearch) | 5,268 | 2026-12-25 | Iterate between retrieval and reasoning under a token budget |
| [stanford-oval/WikiChat](https://github.com/stanford-oval/WikiChat) | 1,638 | 2026-01-31 | Ground a conversation in retrieved Wikipedia passages |
| [TIGER-AI-Lab/OpenResearcher](https://github.com/TIGER-AI-Lab/OpenResearcher) | 1,304 | 2026-06-10 | Deep research trajectory synthesis |
| [jkudish/librarium](https://github.com/jkudish/librarium) | 137 | 2026-12-21 | Compare answers and sources across research providers. |

### Ideation (7)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [RUC-NLPIR/Arbor](https://github.com/RUC-NLPIR/Arbor) | 1,176 | 2026-11-03 | Refine a tree of hypotheses as experimental evidence accumulates. |
| [CL-ML/open-collider](https://github.com/CL-ML/open-collider) | 354 | 2026-05-16 | Generate research ideas by transferring mechanisms across fields |
| [HKUDS/DeepInnovator](https://github.com/HKUDS/DeepInnovator) | 294 | 2026-03-06 | Explore prior work and propose research ideas. |
| [allenai/autodiscovery-neurips](https://github.com/allenai/autodiscovery-neurips) | 217 | 2026-08-13 | Use Bayesian surprise to prioritize unexpected findings |
| [jataware/open-coscientist](https://github.com/jataware/open-coscientist) | 75 | 2026-02-25 | An independent implementation inspired by Google's AI co-scientist. |
| [artificial-scientist-lab/SciMuse](https://github.com/artificial-scientist-lab/SciMuse) | 43 | 2026-12-08 | Generate candidate ideas from a knowledge graph and language models |
| [Anikethh/IRIS-Interactive-Research-Ideation-System](https://github.com/Anikethh/IRIS-Interactive-Research-Ideation-System) | 42 | 2026-05-10 | Develop and revise hypotheses interactively |

### AI scientists (16)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 102,912 | 2026-03-26 | Run and evaluate changes to nanochat training on a single GPU. |
| [microsoft/RD-Agent](https://github.com/microsoft/RD-Agent) | 15,919 | 2026-12-10 | Propose R&D tasks and evaluate successive implementations |
| [SakanaAI/AI-Scientist](https://github.com/SakanaAI/AI-Scientist) | 15,178 | 2026-12-09 | Generate hypotheses, run code and write up the results. |
| [aiming-lab/AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw) | 15,118 | 2026-08-19 | Fully autonomous research from idea to paper |
| [SakanaAI/AI-Scientist-v2](https://github.com/SakanaAI/AI-Scientist-v2) | 7,660 | 2026-12-09 | Explore experiment branches with agentic tree search. |
| [SamuelSchmidgall/AgentLaboratory](https://github.com/SamuelSchmidgall/AgentLaboratory) | 5,978 | 2025-08-20 | Divide research stages among assistants with human feedback |
| [HKUDS/AI-Researcher](https://github.com/HKUDS/AI-Researcher) | 5,973 | 2026-12-24 | Connect paper reading, ideation, implementation and writing |
| [EvoScientist/EvoScientist](https://github.com/EvoScientist/EvoScientist) | 5,074 | 2026-12-25 | Use previous experiments to guide a team of research agents. |
| [aipoch/open-science](https://github.com/aipoch/open-science) | 3,957 | 2026-12-25 | Organize sources and agent workflows in a local workbench |
| [ResearAI/DeepScientist](https://github.com/ResearAI/DeepScientist) | 3,498 | 2026-06-28 | Carry findings across local experimental rounds |
| [OpenNSWM-Lab/FAROS](https://github.com/OpenNSWM-Lab/FAROS) | 2,999 | 2026-10-21 | Plan research workflows around explicit steps and supporting evidence. |
| [InternScience/SageAgent](https://github.com/InternScience/SageAgent) | 1,484 | 2026-07-29 | Plan and execute long scientific investigations with InternAgent. |
| [Muuuun/luxas](https://github.com/Muuuun/luxas) | 1,177 | 2026-11-08 | Work from a research question to a compiled manuscript. |
| [SakanaAI/AI-Scientist-v3](https://github.com/SakanaAI/AI-Scientist-v3) | 907 | 2026-12-24 | Coordinate coding agents to run experiments, ablations and draft a paper. |
| [SpectrAI-Initiative/InnoScale](https://github.com/SpectrAI-Initiative/InnoScale) | 400 | 2026-12-25 | Organize scientific research with the agent formerly called InnoClaw. |
| [wanshuiyin/SuperARIS](https://github.com/wanshuiyin/SuperARIS) | 280 | 2026-12-15 | Assign research work to a team of agents using ARIS skills. |

### Analysis (11)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [openinterpreter/openinterpreter](https://github.com/openinterpreter/openinterpreter) | 69,121 | 2026-12-22 | Translate analysis requests into local code execution |
| [sinaptik-ai/pandas-ai](https://github.com/sinaptik-ai/pandas-ai) | 24,004 | 2025-10-28 | Ask natural language questions over tables and databases |
| [microsoft/data-formulator](https://github.com/microsoft/data-formulator) | 17,847 | 2026-12-24 | Specify transformations and charts with language and a visual interface |
| [jupyterlab/jupyterlab](https://github.com/jupyterlab/jupyterlab) | 15,469 | 2026-12-23 | Inspect notebook cells and their outputs interactively |
| [autogluon/autogluon](https://github.com/autogluon/autogluon) | 10,886 | 2026-12-23 | Build automated baselines for tables and time series |
| [EpistasisLab/tpot](https://github.com/EpistasisLab/tpot) | 10,060 | 2025-09-11 | Evolve machine learning pipelines with genetic programming |
| [automl/auto-sklearn](https://github.com/automl/auto-sklearn) | 8,155 | 2026-12-15 | Select preprocessing and prediction pipelines automatically |
| [microsoft/TaskWeaver](https://github.com/microsoft/TaskWeaver) · Archived | 6,153 | 2026-03-23 | Plan multi-step analysis with code and plugins |
| [ruc-datalab/DeepAnalyze](https://github.com/ruc-datalab/DeepAnalyze) | 4,895 | 2026-11-02 | Explore tabular data and produce analytical reports |
| [jupyterlab/jupyter-ai](https://github.com/jupyterlab/jupyter-ai) | 4,468 | 2026-12-25 | Bring AI assistance into interactive notebooks |
| [microsoft/FLAML](https://github.com/microsoft/FLAML) | 4,445 | 2026-12-25 | Search models and hyperparameters under a compute budget |

### Experiments (17)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 96,328 | 2026-12-25 | Run and test changes with a coding agent |
| [labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations) | 67,864 | 2026-11-02 | Inspect annotated implementations of deep learning methods |
| [SWE-agent/SWE-agent](https://github.com/SWE-agent/SWE-agent) | 21,029 | 2026-12-21 | Give an agent a repository issue and inspect its patch |
| [optuna/optuna](https://github.com/optuna/optuna) | 15,280 | 2026-12-11 | Select hyperparameters and prune unpromising trials |
| [microsoft/nni](https://github.com/microsoft/nni) · Archived | 14,366 | 2024-07-03 | Run tuning and neural architecture search experiments |
| [davebcn87/pi-autoresearch](https://github.com/davebcn87/pi-autoresearch) | 8,586 | 2026-12-04 | Autonomous experiment loop extension for pi |
| [algorithmicsuperintelligence/openevolve](https://github.com/algorithmicsuperintelligence/openevolve) | 8,117 | 2026-12-24 | Evolve programs under a user-defined evaluator |
| [uditgoenka/autoresearch](https://github.com/uditgoenka/autoresearch) | 6,995 | 2026-12-01 | Claude Autoresearch Skill — Autonomous goal-directed iteration |
| [facebookresearch/nevergrad](https://github.com/facebookresearch/nevergrad) | 4,249 | 2026-12-24 | Optimize black-box objectives without gradients |
| [hyperspaceai/agi](https://github.com/hyperspaceai/agi) | 2,105 | 2026-10-17 | Distributed AGI system with autonomous AI agents |
| [trevin-creator/autoresearch-mlx](https://github.com/trevin-creator/autoresearch-mlx) | 1,923 | 2026-07-02 | Apple Silicon (MLX) port of Karpathy's autoresearch |
| [WecoAI/aideml](https://github.com/WecoAI/aideml) | 1,670 | 2026-11-21 | Search code variants and select branches by validation score |
| [RightNow-AI/autokernel](https://github.com/RightNow-AI/autokernel) · Archived | 1,652 | 2026-12-22 | Autoresearch for GPU kernels optimization |
| [SakanaAI/ShinkaEvolve](https://github.com/SakanaAI/ShinkaEvolve) | 1,632 | 2026-12-24 | Maintain a program archive to evolve candidate solutions |
| [google-deepmind/funsearch](https://github.com/google-deepmind/funsearch) | 1,166 | 2024-02-05 | Score and select programs proposed by a language model |
| [simple-agent-lab/RSIHub](https://github.com/simple-agent-lab/RSIHub) | 423 | 2026-12-25 | Study self-improvement within fixed evaluation and edit boundaries |
| [google-deepmind/alphaevolve_results](https://github.com/google-deepmind/alphaevolve_results) | 312 | 2026-01-05 | Inspect published examples of algorithm discoveries |

### Replication (21)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | 39,038 | 2026-12-25 | Trace model calls and prompt versions |
| [mlflow/mlflow](https://github.com/mlflow/mlflow) | 30,083 | 2026-12-25 | Record run parameters, artifacts, metrics and traces |
| [PrefectHQ/prefect](https://github.com/PrefectHQ/prefect) | 24,377 | 2026-12-24 | Schedule, retry and observe recurring experiment jobs |
| [treeverse/dvc](https://github.com/treeverse/dvc) | 16,066 | 2026-12-25 | Version datasets and rerun dependent pipelines |
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | 12,801 | 2026-12-25 | Inspect retrieval, tool and response traces |
| [wandb/wandb](https://github.com/wandb/wandb) | 11,394 | 2026-12-25 | Compare training histories and artifacts |
| [kedro-org/kedro](https://github.com/kedro-org/kedro) | 11,094 | 2026-12-18 | Separate dataset catalogs from pipeline steps |
| [hydra-ecosystem/hydra](https://github.com/hydra-ecosystem/hydra) | 10,809 | 2026-12-25 | Compose configurations for reproducible parameter sweeps |
| [Netflix/metaflow](https://github.com/Netflix/metaflow) | 10,421 | 2026-12-21 | Track steps and artifacts in data science workflows |
| [traceloop/openllmetry](https://github.com/traceloop/openllmetry) | 7,597 | 2026-12-24 | Record model calls with OpenTelemetry |
| [clearml/clearml](https://github.com/clearml/clearml) | 6,989 | 2026-12-22 | Track experiments, models and remote jobs |
| [nteract/papermill](https://github.com/nteract/papermill) | 6,509 | 2026-10-05 | Execute parameterized notebooks and retain outputs |
| [aimhubio/aim](https://github.com/aimhubio/aim) | 6,311 | 2026-11-07 | Compare metrics and hyperparameters across runs |
| [brycewang-stanford/Auto-Empirical-Research-Skills](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) | 5,694 | 2026-12-24 | Support reproducible empirical work in the social sciences. |
| [sapientinc/PRAXIST](https://github.com/sapientinc/PRAXIST) | 3,647 | 2026-09-23 | Compare parallel experiments and trace a solution through successive revisions. |
| [snakemake/snakemake](https://github.com/snakemake/snakemake) | 2,922 | 2026-12-22 | Declare rerunnable workflows with file dependencies |
| [wandb/weave](https://github.com/wandb/weave) | 1,157 | 2026-12-23 | Capture model interactions and compare evaluations |
| [allenai/tango](https://github.com/allenai/tango) | 572 | 2024-05-30 | Cache experiment steps and reuse intermediate results |
| [chutingyean/Agent-Cockpit](https://github.com/chutingyean/Agent-Cockpit) | 527 | 2026-11-06 | Trace a research claim to its source on a shared evidence board. |
| [fcakyon/labrat](https://github.com/fcakyon/labrat) | 512 | 2026-12-23 | Use reproduction and comparison skills to inspect experiments |
| [OpenSAE/EverResearch](https://github.com/OpenSAE/EverResearch) | 349 | 2026-11-30 | Organize, inspect and reproduce research projects |

### Writing (10)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [Imbad0202/academic-research-skills](https://github.com/Imbad0202/academic-research-skills) | 61,759 | 2026-12-25 | Take a manuscript through drafting, review and revision in Claude Code. |
| [jgm/pandoc](https://github.com/jgm/pandoc) | 47,376 | 2026-12-24 | Convert documents and citations between formats |
| [Imbad0202/academic-research-skills-codex](https://github.com/Imbad0202/academic-research-skills-codex) | 16,111 | 2026-12-22 | Run research and manuscript workflows with human review in Codex. |
| [James-Yu/LaTeX-Workshop](https://github.com/James-Yu/LaTeX-Workshop) | 12,460 | 2026-12-24 | Edit, build and preview LaTeX manuscripts |
| [google-research/paper-orchestra](https://github.com/google-research/paper-orchestra) | 8,303 | 2026-12-21 | Coordinate agents to turn research materials into a paper draft. |
| [dwzhu-pku/PaperBanana](https://github.com/dwzhu-pku/PaperBanana) | 8,135 | 2026-12-24 | Automating Academic Illustration For AI Scientists |
| [quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli) | 6,301 | 2026-12-22 | Publish code, analysis results and prose together |
| [Trae1ounG/paper-plot-skills](https://github.com/Trae1ounG/paper-plot-skills) | 1,069 | 2026-04-20 | Create plotting code for common research figure types |
| [AutoSurveys/AutoSurvey](https://github.com/AutoSurveys/AutoSurvey) | 483 | 2025-02-07 | Turn retrieved evidence into an outlined survey |
| [TIGER-AI-Lab/ScholarCopilot](https://github.com/TIGER-AI-Lab/ScholarCopilot) | 253 | 2026-12-09 | Suggest citations and continue academic prose |

### Review (9)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [princeton-nlp/ALCE](https://github.com/princeton-nlp/ALCE) | 535 | 2024-10-09 | Evaluate answer quality and citation support separately |
| [shmsw25/FActScore](https://github.com/shmsw25/FActScore) | 466 | 2025-04-13 | Decompose long answers into individually verifiable facts |
| [amazon-science/RefChecker](https://github.com/amazon-science/RefChecker) · Archived | 438 | 2025-05-16 | Check fine-grained claims against reference material |
| [allenai/PeerRead](https://github.com/allenai/PeerRead) | 434 | 2025-12-09 | Analyze paired manuscripts and peer reviews |
| [prometheus-eval/prometheus](https://github.com/prometheus-eval/prometheus) | 327 | 2023-11-11 | Give feedback using an explicit scoring rubric |
| [allenai/scifact](https://github.com/allenai/scifact) | 289 | 2023-10-15 | Locate abstract evidence for or against scientific claims |
| [openreview/openreview-py](https://github.com/openreview/openreview-py) | 279 | 2026-12-23 | Analyze public submissions and reviews through the API |
| [allenai/scicite](https://github.com/allenai/scicite) | 133 | 2019-12-01 | Classify the intent of a citation in context |
| [allenai/aries](https://github.com/allenai/aries) | 57 | 2023-07-05 | Match peer feedback to manuscript revisions |

### Benchmarks (30)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [openai/evals](https://github.com/openai/evals) | 20,002 | 2026-12-22 | Build and run model evaluation suites |
| [vibrantlabsai/ragas](https://github.com/vibrantlabsai/ragas) | 16,685 | 2026-11-14 | Assess retrieved context and answer faithfulness |
| [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | 14,748 | 2026-12-21 | Run language model benchmarks in a common harness |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,718 | 2026-12-25 | Run and compare general language model baselines |
| [SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) | 6,372 | 2026-09-18 | Use repository tests to score patches for real issues |
| [THUDM/AgentBench](https://github.com/THUDM/AgentBench) | 3,866 | 2026-02-08 | Evaluate general agents in multiple environments |
| [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai) | 3,643 | 2026-12-25 | Compose evaluation tasks, solvers and scorers |
| [embeddings-benchmark/mteb](https://github.com/embeddings-benchmark/mteb) | 3,555 | 2026-12-25 | Compare text embedding models across tasks |
| [openai/human-eval](https://github.com/openai/human-eval) | 3,449 | 2026-10-16 | Score generated functions using unit tests |
| [xlang-ai/OSWorld](https://github.com/xlang-ai/OSWorld) | 3,338 | 2026-12-22 | Evaluate open-ended tasks across desktop applications |
| [stanford-crfm/helm](https://github.com/stanford-crfm/helm) | 2,996 | 2026-09-01 | Compare models across scenarios and metrics |
| [huggingface/lighteval](https://github.com/huggingface/lighteval) | 2,619 | 2026-11-18 | Compare models on shared task configurations |
| [beir-cellar/beir](https://github.com/beir-cellar/beir) | 2,348 | 2025-10-16 | Compare retrieval generalization across datasets |
| [openai/mle-bench](https://github.com/openai/mle-bench) | 1,829 | 2026-12-22 | Test ML engineering on competition datasets |
| [web-arena-x/webarena](https://github.com/web-arena-x/webarena) | 1,658 | 2025-11-26 | Test multi-step browsing in reproducible websites |
| [sierra-research/tau-bench](https://github.com/sierra-research/tau-bench) | 1,538 | 2026-03-18 | Test consistency in multi-turn tool use |
| [ServiceNow/BrowserGym](https://github.com/ServiceNow/BrowserGym) | 1,466 | 2026-12-18 | Run browser agents through a shared evaluation interface |
| [openai/frontier-evals](https://github.com/openai/frontier-evals) | 1,360 | 2026-10-12 | Run frontier capability evaluations including PaperBench |
| [bigcode-project/bigcode-evaluation-harness](https://github.com/bigcode-project/bigcode-evaluation-harness) | 1,064 | 2025-07-22 | Evaluate code generation on multiple task suites |
| [Ayanami0730/deep_research_bench](https://github.com/Ayanami0730/deep_research_bench) | 864 | 2026-09-29 | Assess long-form research reports and references |
| [facebookresearch/MLGym](https://github.com/facebookresearch/MLGym) · Archived | 624 | 2025-08-10 | A New Framework and Benchmark for Advancing AI Research Agents |
| [snap-stanford/MLAgentBench](https://github.com/snap-stanford/MLAgentBench) | 363 | 2024-06-19 | Evaluate agent performance on ML experimentation tasks |
| [OSU-NLP-Group/ScienceAgentBench](https://github.com/OSU-NLP-Group/ScienceAgentBench) | 195 | 2026-11-16 | Evaluate programs on data-driven science tasks |
| [METR/RE-Bench](https://github.com/METR/RE-Bench) · Archived | 171 | 2026-10-20 | Compare R&D performance across time budgets |
| [facebookresearch/Mini-Frontier-Lab](https://github.com/facebookresearch/Mini-Frontier-Lab) | 152 | 2026-12-06 | Test agents on language model training tasks from pretraining to serving. |
| [facebookresearch/airs-bench](https://github.com/facebookresearch/airs-bench) | 128 | 2026-10-10 | Meta's AI Research Science benchmark |
| [princeton-nlp/LitSearch](https://github.com/princeton-nlp/LitSearch) | 115 | 2026-12-02 | Evaluate paper retrieval from natural queries |
| [InternScience/SciEvalKit](https://github.com/InternScience/SciEvalKit) | 88 | 2026-08-30 | Scientific intelligence evaluation |
| [GAIR-NLP/ResearcherBench](https://github.com/GAIR-NLP/ResearcherBench) | 57 | 2026-07-21 | Probe deep research on frontier scientific questions |
| [allenai/SciRIFF](https://github.com/allenai/SciRIFF) | 49 | 2025-03-17 | Test instruction following on scientific literature |

### Domain AI (14)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [google-deepmind/alphageometry](https://github.com/google-deepmind/alphageometry) | 4,919 | 2026-01-13 | Combine learned proposals with symbolic geometry reasoning |
| [leanprover-community/mathlib4](https://github.com/leanprover-community/mathlib4) | 4,913 | 2026-12-25 | Reuse formal definitions and lemmas in Lean |
| [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | 4,445 | 2026-12-24 | Build and validate physics simulation surrogates |
| [google-deepmind/alphatensor](https://github.com/google-deepmind/alphatensor) | 2,875 | 2024-04-22 | Study discovered matrix multiplication algorithms |
| [openai/prm800k](https://github.com/openai/prm800k) · Archived | 2,151 | 2023-06-01 | Study step-level feedback for mathematical reasoning |
| [google-deepmind/formal-conjectures](https://github.com/google-deepmind/formal-conjectures) | 1,572 | 2026-12-25 | Test proof tools on formalized conjectures |
| [deepseek-ai/DeepSeek-Prover-V2](https://github.com/deepseek-ai/DeepSeek-Prover-V2) | 1,343 | 2025-07-18 | Explore subgoal decomposition in formal theorem proving |
| [microsoft/aurora](https://github.com/microsoft/aurora) | 1,060 | 2026-12-21 | Build baselines for Earth system forecasting |
| [lean-dojo/LeanDojo](https://github.com/lean-dojo/LeanDojo) | 866 | 2026-12-20 | Extract Lean data and check proofs interactively |
| [google-deepmind/alphadev](https://github.com/google-deepmind/alphadev) · Archived | 740 | 2023-06-20 | Inspect discovered sorting algorithms |
| [microsoft/mattersim](https://github.com/microsoft/mattersim) | 619 | 2026-12-22 | Evaluate atomistic models for materials simulations |
| [deepseek-ai/DeepSeek-Prover-V1.5](https://github.com/deepseek-ai/DeepSeek-Prover-V1.5) | 600 | 2024-08-16 | Study search guided by proof assistant feedback |
| [Goedel-LM/Goedel-Prover](https://github.com/Goedel-LM/Goedel-Prover) | 246 | 2025-04-04 | Explore formal statements and machine-generated proofs |
| [lisresearchgroup/math-rsi](https://github.com/lisresearchgroup/math-rsi) | 83 | 2026-12-24 | Iterate on mathematical ideas with workspace memory and verifiable proofs. |

### Agent stack (30)

| Repository | Stars | Last push | Use case |
| --- | ---: | --- | --- |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 276,077 | 2026-12-25 | A personal agent that learns reusable skills across sessions. |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | 93,163 | 2026-12-21 | Explore reference servers for standardized tool integration |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 62,238 | 2026-12-25 | Compose agent teams around roles and tasks |
| [microsoft/autogen](https://github.com/microsoft/autogen) · Archived | 62,036 | 2026-11-12 | Coordinate multiple agents through conversation |
| [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | 61,680 | 2026-12-21 | A collection of reusable skills for scientific analysis and computing. |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,381 | 2026-12-22 | Connect document collections to model queries |
| [HKUDS/nanobot](https://github.com/HKUDS/nanobot) | 50,992 | 2026-12-25 | Lightweight personal agent with chat and tool integrations. |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 46,777 | 2026-12-22 | Compose resumable tasks as stateful graphs |
| [ray-project/ray](https://github.com/ray-project/ray) | 44,639 | 2026-12-25 | Schedule parallel training and experiment jobs |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | 39,658 | 2026-12-25 | Optimize language model programs against development metrics |
| [zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | 33,908 | 2026-12-25 | Fast autonomous AI assistant in Rust |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 31,617 | 2026-03-24 | Community collection of OpenClaw use cases |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | 31,554 | 2026-12-25 | Define agent tools, handoffs and traces |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | 30,976 | 2026-12-24 | Express tool calls and actions in code |
| [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | 27,326 | 2026-12-24 | Build modular retrieval and generation pipelines |
| [google/adk-python](https://github.com/google/adk-python) | 22,817 | 2026-12-24 | Develop and evaluate multi-agent applications |
| [openai/swarm](https://github.com/openai/swarm) | 22,366 | 2026-04-15 | Study lightweight examples of agent handoffs |
| [wanshuiyin/Auto-claude-code-research-in-sleep](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) | 21,310 | 2026-12-24 | Use ARIS skills for idea discovery, experiments and cross-model review. |
| [microsoft/agent-lightning](https://github.com/microsoft/agent-lightning) | 19,179 | 2026-12-18 | Train agents using execution traces |
| [RightNow-AI/openfang](https://github.com/RightNow-AI/openfang) · Archived | 18,294 | 2026-12-22 | Open-source Agent Operating System |
| [camel-ai/camel](https://github.com/camel-ai/camel) | 18,164 | 2026-12-21 | Simulate role-based collaboration |
| [QwenLM/Qwen-Agent](https://github.com/QwenLM/Qwen-Agent) | 17,346 | 2026-03-04 | Combine language models with tools and retrieval |
| [cft0808/edict](https://github.com/cft0808/edict) | 17,181 | 2026-09-28 | Multi-Agent Orchestration |
| [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | 15,446 | 2026-10-11 | Reusable skills for machine learning research and engineering. |
| [nearai/ironclaw](https://github.com/nearai/ironclaw) | 12,727 | 2026-11-09 | A Rust agent runtime with isolated tools and private credentials. |
| [OpenBMB/AgentVerse](https://github.com/OpenBMB/AgentVerse) | 5,184 | 2024-09-09 | Build multi-agent teams and simulation environments |
| [mims-harvard/ToolUniverse](https://github.com/mims-harvard/ToolUniverse) | 1,963 | 2026-12-25 | Connect agents to a searchable collection of scientific tools. |
| [OpenBMB/AgentCPM](https://github.com/OpenBMB/AgentCPM) | 840 | 2026-10-22 | Explore agent model training and deployment |
| [microsoft/agent-framework](https://github.com/microsoft/agent-framework) | 494 | 2026-12-24 | Compose agents and long-running workflows |
| [K-Dense-AI/science-superpowers](https://github.com/K-Dense-AI/science-superpowers) | 391 | 2026-09-13 | Build computational research workflows from reusable methodology skills. |

## Selected papers

### Literature

- 2026-09-27 · Ding, Jianrong et al. · [Inspire: Benchmarking Scientific Literature Search for Open Research Problems](https://arxiv.org/abs/2609.33233) — Seek helpful prior work when the solution is withheld.
- 2026-04-28 · Xiong, Lei et al. · [AutoResearchBench: Benchmarking AI Agents on Complex Scientific Literature Discovery](https://arxiv.org/abs/2604.25256) — Probe multi-step discovery for complex literature needs.
- 2025-02-25 · Poznanski, Jake et al. · [olmOCR: Unlocking Trillions of Tokens in PDFs with Vision Language Models](https://arxiv.org/abs/2502.18443) · [Code](https://github.com/allenai/olmocr) — Study PDF linearization with vision-language models.
- 2024-11-21 · Asai, Akari et al. · [OpenScholar: Synthesizing Scientific Literature with Retrieval-augmented LMs](https://arxiv.org/abs/2411.14199) · [Code](https://github.com/AkariAsai/OpenScholar) — Retrieve papers and revise long answers with citations.
- 2024-10-08 · Guo, Zirui et al. · [LightRAG: Simple and Fast Retrieval-Augmented Generation](https://arxiv.org/abs/2410.05779) · [Code](https://github.com/HKUDS/LightRAG) — Combine graph indexing with retrieval at different levels.
- 2024-09-27 · Wang, Bin et al. · [MinerU: An Open-Source Solution for Precise Document Content Extraction](https://arxiv.org/abs/2409.18839) · [Code](https://github.com/opendatalab/MinerU) — Separate document layouts, text, formulas and tables.
- 2024-09-10 · Skarlinski, Michael D. et al. · [Language agents achieve superhuman synthesis of scientific knowledge](https://arxiv.org/abs/2409.13740) · [Code](https://github.com/Future-House/paper-qa) — Compare literature agents and humans on evidence synthesis tasks.
- 2024-08-19 · Auer, Christoph et al. · [Docling Technical Report](https://arxiv.org/abs/2408.09869) · [Code](https://github.com/docling-project/docling) — Combine layout analysis with table structure recognition.
- 2024-07-10 · Ajith, Anirudh et al. · [LitSearch: A Retrieval Benchmark for Scientific Literature Search](https://arxiv.org/abs/2407.18940) · [Code](https://github.com/princeton-nlp/LitSearch) — Measure whether natural queries retrieve target papers.
- 2024-06-10 · Wadden, David et al. · [SciRIFF: A Resource to Enhance Language Model Instruction-Following over Scientific Literature](https://arxiv.org/abs/2406.07835) · [Code](https://github.com/allenai/SciRIFF) — Train and assess instruction following across scholarly tasks.
- 2024-04-24 · Edge, Darren et al. · [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](https://arxiv.org/abs/2404.16130) · [Code](https://github.com/microsoft/graphrag) — Use community summaries to answer corpus-wide questions.
- 2023-12-08 · Lála, Jakub et al. · [PaperQA: Retrieval-Augmented Generative Agent for Scientific Research](https://arxiv.org/abs/2312.07559) · [Code](https://github.com/Future-House/paper-qa) — Retrieve passages and retain sources for answers.
- 2023-10-17 · Asai, Akari et al. · [Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection](https://arxiv.org/abs/2310.11511) — Learn when to retrieve and how to critique generations.
- 2023-08-25 · Blecher, Lukas et al. · [Nougat: Neural Optical Understanding for Academic Documents](https://arxiv.org/abs/2308.13418) · [Code](https://github.com/facebookresearch/nougat) — Transcribe academic pages into structured markup.
- 2021-11-16 · Mysore, Sheshera et al. · [Multi-Vector Models with Textual Guidance for Fine-Grained Scientific Document Similarity](https://arxiv.org/abs/2111.08366) · [Code](https://github.com/allenai/aspire) — Measure similarity on specific aspects of scientific documents.
- 2020-04-27 · Khattab, Omar et al. · [ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT](https://arxiv.org/abs/2004.12832) · [Code](https://github.com/stanford-futuredata/ColBERT) — Encode queries and documents separately and match tokens late.

### Web research

- 2026-03-17 · Li, Zhuofeng et al. · [OpenResearcher: A Fully Open Pipeline for Long-Horizon Deep Research Trajectory Synthesis](https://arxiv.org/abs/2603.20278) · [Code](https://github.com/TIGER-AI-Lab/OpenResearcher) — Synthesize long research trajectories with an open pipeline.
- 2026-03-11 · Ren, Ruiyang et al. · [Emulating Clinician Cognition via Self-Evolving Deep Clinical Research](https://arxiv.org/abs/2603.10677) — Studies iterative evidence gathering for clinical reasoning.
- 2026-02-05 · Hu, Tiansheng et al. · [SAGE: Benchmarking and Improving Retrieval for Deep Research Agents](https://arxiv.org/abs/2602.05975) — Test retrievers inside multi-step research workflows.
- 2026-01-13 · Li, Ruizhe et al. · [DeepResearch Bench II: Diagnosing Deep Research Agents via Rubrics from Expert Reports](https://arxiv.org/abs/2601.08536) · [Code](https://github.com/Ayanami0730/deep_research_bench) — Derive detailed evaluation rubrics from expert reports.
- 2025-10-28 · Tongyi DeepResearch Team et al. · [Tongyi DeepResearch Technical Report](https://arxiv.org/abs/2510.24701) · [Code](https://github.com/Alibaba-NLP/DeepResearch) — Examine training data, learning and inference for extended web search.
- 2025-07-22 · Xu, Tianze et al. · [ResearcherBench: Evaluating Deep AI Research Systems on the Frontiers of Scientific Inquiry](https://arxiv.org/abs/2507.16280) · [Code](https://github.com/GAIR-NLP/ResearcherBench) — Study deep research on frontier scientific questions.
- 2025-07-20 · Tao, Zhengwei et al. · [WebShaper: Agentically Data Synthesizing via Information-Seeking Formalization](https://arxiv.org/abs/2507.15061) · [Code](https://github.com/Alibaba-NLP/DeepResearch) — Generate training examples by formalizing search tasks.
- 2025-07-03 · Li, Kuan et al. · [WebSailor: Navigating Super-human Reasoning for Web Agent](https://arxiv.org/abs/2507.02592) · [Code](https://github.com/Alibaba-NLP/DeepResearch) — Study reasoning training for difficult browsing tasks.
- 2025-06-13 · Du, Mingxuan et al. · [DeepResearch Bench: A Comprehensive Benchmark for Deep Research Agents](https://arxiv.org/abs/2506.11763) · [Code](https://github.com/Ayanami0730/deep_research_bench) — Evaluate report quality and citation support separately.
- 2025-05-28 · Wu, Jialong et al. · [WebDancer: Towards Autonomous Information Seeking Agency](https://arxiv.org/abs/2505.22648) · [Code](https://github.com/Alibaba-NLP/DeepResearch) — Train search policies from information-seeking trajectories.
- 2025-05-06 · FutureSearch et al. · [Deep Research Bench: Evaluating AI Web Research Agents](https://arxiv.org/abs/2506.06287) — Control changes in web content across multi-step research tests.
- 2025-04-16 · Wei, Jason et al. · [BrowseComp: A Simple Yet Challenging Benchmark for Browsing Agents](https://arxiv.org/abs/2504.12516) — Use hard-to-find short answers to isolate browsing ability.
- 2025-02-07 · Wu, Junde et al. · [Agentic Reasoning: A Streamlined Framework for Enhancing LLM Reasoning with Agentic Tools](https://arxiv.org/abs/2502.04644) — Route reasoning steps to search, code and memory tools.
- 2025-01-13 · Wu, Jialong et al. · [WebWalker: Benchmarking LLMs in Web Traversal](https://arxiv.org/abs/2501.07572) · [Code](https://github.com/Alibaba-NLP/DeepResearch) — Test navigation to evidence buried in websites.
- 2024-08-27 · Jiang, Yucheng et al. · [Into the Unknown Unknowns: Engaged Human Learning through Participation in Language Model Agent Conversations](https://arxiv.org/abs/2408.15232) · [Code](https://github.com/stanford-oval/storm) — Let readers steer agent conversations toward overlooked questions.
- 2024-02-22 · Shao, Yijia et al. · [Assisting in Writing Wikipedia-like Articles From Scratch with Large Language Models](https://arxiv.org/abs/2402.14207) · [Code](https://github.com/stanford-oval/storm) — Collect perspectives through simulated interviews before outlining.

### Ideation

- 2026-10-16 · Zhong, Jianyuan et al. · [DiscoveryRSI: Recursively Learning to Discover Valuable Hypotheses](https://arxiv.org/abs/2610.23839) — Study recursive learning for hypothesis discovery.
- 2026-09-27 · Huang, Nan et al. · [DISCERN: Can AI Agents Work Like Scientists and Guide Discovery?](https://arxiv.org/abs/2609.33357) — Examine evidence-guided discovery decisions.
- 2026-09-07 · Mo, Yunxiang et al. · [AgentIdeaBench: Benchmarking Scientific Ideation in the Agent Era](https://arxiv.org/abs/2609.07611) — Compare scientific ideation under agentic workflows.
- 2026-06-10 · Jin, Jiajie et al. · [Toward Generalist Autonomous Research via Hypothesis-Tree Refinement](https://arxiv.org/abs/2606.11926) · [Code](https://github.com/RUC-NLPIR/Arbor) — Tests how hypothesis trees guide the choice of the next experiment.
- 2026-03-11 · Schopf, Tim et al. · [Is this Idea Novel? An Automated Benchmark for Judgment of Research Ideas](https://arxiv.org/abs/2603.10303) — Evaluate judging novelty separately from generating ideas.
- 2025-04-23 · Garikaparthi, Aniketh et al. · [IRIS: Interactive Research Ideation System for Accelerating Scientific Discovery](https://arxiv.org/abs/2504.16728) · [Code](https://github.com/Anikethh/IRIS-Interactive-Research-Ideation-System) — Keep researchers involved while hypotheses evolve.
- 2025-02-26 · Gottweis, Juraj et al. · [Accelerating scientific discovery with Co-Scientist](https://arxiv.org/abs/2502.18864) — Generates and critiques scientific hypotheses with multiple agents.
- 2024-09-06 · Si, Chenglei et al. · [Can LLMs Generate Novel Research Ideas? A Large-Scale Human Study with 100+ NLP Researchers](https://arxiv.org/abs/2409.04109) — Separate novelty from feasibility in expert judgments of ideas.
- 2024-05-27 · Gu, Xuemei et al. · [Generating Interesting Scientific Ideas using Knowledge Graphs and LLMs: Evaluations with 100 Research Group Leaders](https://arxiv.org/abs/2405.17044) · [Code](https://github.com/artificial-scientist-lab/SciMuse) — Join concepts in a knowledge graph and gather expert ratings.
- 2024-04-11 · Baek, Jinheon et al. · [ResearchAgent: Iterative Research Idea Generation over Scientific Literature with Large Language Models](https://arxiv.org/abs/2404.07738) — Develop ideas from linked papers and iteratively critique proposals.

### AI scientists

- 2026-12-07 · Ou, Shigang et al. · [Playground Platform: Exploring Verification Stacks for Agentic Science in the Wild](https://arxiv.org/abs/2612.10165) — Study how tool access, compute and verification shape outcomes.
- 2026-12-06 · Wu, Jieke et al. · [ResearchWorld: Evaluating and Improving AI Research Agents](https://arxiv.org/abs/2612.09905) — Separates persistent project state from replaceable coding agents for evaluation.
- 2026-10-13 · Lange, Robert Tjarko et al. · [The Agentic Scientist: Orchestrating Coding Agents for Automated Scientific (Co-)Discovery](https://arxiv.org/abs/2610.18933) · [Code](https://github.com/SakanaAI/AI-Scientist-v3) — Studies how coding agents divide experiments and paper writing.
- 2026-10-06 · Du, Wenyu et al. · [Can AI Agents Make Open-Ended Scientific Discovery? Evidence from Station](https://arxiv.org/abs/2610.08927) — Study open-ended discovery among interacting agents.
- 2026-06-30 · Tang, Qiong et al. · [FARS: A Fully Automated Research System Deployed at Scale](https://arxiv.org/abs/2606.31651) — Examines research automation across many topics using a shared workspace.
- 2026-06-29 · Ding, Tianyu et al. · [Autonomous Research Agents: A Survey of AI Scientists and the Verification Gap](https://arxiv.org/abs/2608.05179) — Survey research automation through the lens of claim verification.
- 2026-05-19 · Liu, Jiaqi et al. · [AutoResearchClaw: Self-Reinforcing Autonomous Research with Human-AI Collaboration](https://arxiv.org/abs/2605.20025) · [Code](https://github.com/aiming-lab/AutoResearchClaw) — Reuse feedback and failed attempts across research cycles.
- 2026-03-09 · Lyu, Yougang et al. · [EvoScientist: Towards Multi-Agent Evolving AI Scientists for End-to-End Scientific Discovery](https://arxiv.org/abs/2603.08127) · [Code](https://github.com/EvoScientist/EvoScientist) — Studies how research agents reuse lessons from previous tasks.
- 2026-02-09 · Feng, Shiyang et al. · [InternAgent-1.5: A Unified Agentic Framework for Long-Horizon Autonomous Scientific Discovery](https://arxiv.org/abs/2602.08990) · [Code](https://github.com/InternScience/SageAgent) — Presents a framework for long investigations across scientific domains.
- 2025-05-24 · Tang, Jiabin et al. · [AI-Researcher: Autonomous Scientific Innovation](https://arxiv.org/abs/2505.18705) · [Code](https://github.com/HKUDS/AI-Researcher) — Connect literature, plans, implementation and reporting.
- 2025-04-10 · Yamada, Yutaro et al. · [The AI Scientist-v2: Workshop-Level Automated Scientific Discovery via Agentic Tree Search](https://arxiv.org/abs/2504.08066) · [Code](https://github.com/SakanaAI/AI-Scientist-v2) — Uses tree search to explore research directions.
- 2025-01-08 · Schmidgall, Samuel et al. · [Agent Laboratory: Using LLM Agents as Research Assistants](https://arxiv.org/abs/2501.04227) · [Code](https://github.com/SamuelSchmidgall/AgentLaboratory) — Examine human feedback across stages of a research workflow.
- 2024-08-12 · Lu, Chris et al. · [The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery](https://arxiv.org/abs/2408.06292) · [Code](https://github.com/SakanaAI/AI-Scientist) — Connects idea generation to code execution and manuscript preparation.

### Analysis

- 2026-08-11 · Rahman, Mizanur et al. · [DSAgentBench: Can Agents Automate End-to-End Data-Science Workflows in Real Computer Environments?](https://arxiv.org/abs/2608.10366) — Test tool switching across end-to-end desktop workflows.
- 2025-10-19 · Zhang, Shaolei et al. · [DeepAnalyze: Agentic Large Language Models for Autonomous Data Science](https://arxiv.org/abs/2510.16872) · [Code](https://github.com/ruc-datalab/DeepAnalyze) — Study an agentic model for exploratory analysis and reporting.
- 2025-05-20 · Yang, Xu et al. · [R&D-Agent: An LLM-Agent Framework Towards Autonomous Data Science](https://arxiv.org/abs/2505.14738) · [Code](https://github.com/microsoft/RD-Agent) — Iterate between proposals, implementation and evaluation in data science.
- 2025-02-19 · Zhang, Dan et al. · [DataSciBench: An LLM Agent Benchmark for Data Science](https://arxiv.org/abs/2502.13897) — Assess multiple data science stages with task-specific checks.
- 2024-10-09 · Huang, Yiming et al. · [DA-Code: Agent Data Science Code Generation Benchmark for Large Language Models](https://arxiv.org/abs/2410.07331) — Test executable code for natural-language analysis tasks.
- 2024-02-28 · Hong, Sirui et al. · [Data Interpreter: An LLM Agent For Data Science](https://arxiv.org/abs/2402.18679) — Execute analysis through a dynamic graph of tasks.

### Experiments

- 2025-09-17 · Lange, Robert Tjarko et al. · [ShinkaEvolve: Towards Open-Ended And Sample-Efficient Program Evolution](https://arxiv.org/abs/2509.19349) · [Code](https://github.com/SakanaAI/ShinkaEvolve) — Study sample efficiency in evolutionary program search.
- 2025-06-16 · Novikov, Alexander et al. · [AlphaEvolve: A coding agent for scientific and algorithmic discovery](https://arxiv.org/abs/2506.13131) · [Code](https://github.com/google-deepmind/alphaevolve_results) — Guide algorithm changes with executable evaluators.
- 2025-02-18 · Jiang, Zhengyao et al. · [AIDE: AI-Driven Exploration in the Space of Code](https://arxiv.org/abs/2502.13138) · [Code](https://github.com/WecoAI/aideml) — Search a tree of code drafts, repairs and improvements.
- 2024-05-06 · Yang, John et al. · [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://arxiv.org/abs/2405.15793) · [Code](https://github.com/SWE-agent/SWE-agent) — Study how agent-computer interfaces affect patch generation.
- 2023-10-05 · Huang, Qian et al. · [MLAgentBench: Evaluating Language Agents on Machine Learning Experimentation](https://arxiv.org/abs/2310.03302) · [Code](https://github.com/snap-stanford/MLAgentBench) — Track experiment execution and iteration in ML tasks.
- 2023-09-07 · Yang, Chengrun et al. · [Large Language Models as Optimizers](https://arxiv.org/abs/2309.03409) — Propose new candidates from prior solutions and scores.

### Replication

- 2026-12-02 · Sun, Suping et al. · [ReproBoundary: How Reliably Can Coding Agents Reproduce AI Research Papers?](https://arxiv.org/abs/2612.03381) — Assess faithful execution and valid results under resource limits.
- 2026-11-17 · Zhang, Yuchen et al. · [SciWorkBench: A Benchmark for Real Scientific Workflows](https://arxiv.org/abs/2611.22490) — Assess agents on linked steps in scientific workflows.
- 2026-09-23 · Salunkhe, Mithil et al. · [RECLAIM: Can Agents Reproduce the Claims of Machine Learning Papers?](https://arxiv.org/abs/2609.28850) — Specify target findings before evaluating reproduction.
- 2026-08-26 · Li, Jin et al. · [Praxist: From Experimental Artifacts to Solution Lineages](https://arxiv.org/abs/2608.25955) · [Code](https://github.com/sapientinc/PRAXIST) — Tracks how solutions evolve across related experiments.
- 2025-04-02 · Starace, Giulio et al. · [PaperBench: Evaluating AI's Ability to Replicate AI Research](https://arxiv.org/abs/2504.01848) · [Code](https://github.com/openai/frontier-evals) — Break replication requirements into fine-grained rubric items.

### Writing

- 2026-08-31 · Wu, Xueqing et al. · [PaperBanana-Interact: Scientific Diagram Refinement with Multi-Turn Human Feedback](https://arxiv.org/abs/2608.30241) — Uses multiple rounds of author feedback to revise scientific diagrams.
- 2026-04-06 · Song, Yiwen et al. · [PaperOrchestra: A Multi-Agent Framework for Automated AI Research Paper Writing](https://arxiv.org/abs/2604.05018) · [Code](https://github.com/google-research/paper-orchestra) — Divides paper writing into tasks for collaborating agents.
- 2026-01-30 · Zhu, Dawei et al. · [PaperBanana: Automating Academic Illustration for AI Scientists](https://arxiv.org/abs/2601.23265) · [Code](https://github.com/dwzhu-pku/PaperBanana) — Studies automatic creation of academic figures.
- 2025-04-01 · Wang, Yubo et al. · [ScholarCopilot: Training Large Language Models for Academic Writing with Accurate Citations](https://arxiv.org/abs/2504.00824) · [Code](https://github.com/TIGER-AI-Lab/ScholarCopilot) — Learn to continue academic text and suggest references together.
- 2024-06-10 · Wang, Yidong et al. · [AutoSurvey: Large Language Models Can Automatically Write Surveys](https://arxiv.org/abs/2406.10252) · [Code](https://github.com/AutoSurveys/AutoSurvey) — Organize retrieval, outlining, section drafting and integration.
- 2023-06-21 · D'Arcy, Mike et al. · [ARIES: A Corpus of Scientific Paper Edits Made in Response to Peer Reviews](https://arxiv.org/abs/2306.12587) · [Code](https://github.com/allenai/aries) — Align reviewer requests with edits across manuscript versions.
- 2023-05-24 · Gao, Tianyu et al. · [Enabling Large Language Models to Generate Text with Citations](https://arxiv.org/abs/2305.14627) · [Code](https://github.com/princeton-nlp/ALCE) — Score correctness, fluency and citation quality separately.
- 2019-04-02 · Cohan, Arman et al. · [Structural Scaffolds for Citation Intent Classification in Scientific Publications](https://arxiv.org/abs/1904.01608) · [Code](https://github.com/allenai/scicite) — Distinguish background, method and result citations in context.

### Review

- 2026-10-21 · Wang, Zhouyang et al. · [From AI Reviewers to Evidence Assistants: Quantifying the Human-AI Responsibility Boundary in Peer Review](https://arxiv.org/abs/2612.25241) — Distinguish locating evidence from making an editorial judgment.
- 2026-07-10 · Goo, Taewan et al. · [Evaluating and Guarding Citation Faithfulness in Agentic Scientific Synthesis](https://arxiv.org/abs/2607.20527) — Audit the judges that assess citation support.
- 2025-08-14 · Zeng, Sihang et al. · [ReviewRL: Towards Automated Scientific Review with RL](https://arxiv.org/abs/2508.10308) — Explore reinforcement learning for scientific review feedback.
- 2025-04-13 · Thakkar, Nitya et al. · [Can LLM feedback enhance review quality? A randomized study of 20K reviews at ICLR 2025](https://arxiv.org/abs/2504.09737) — Study reviewer assistance in a randomized trial at ICLR.
- 2024-05-23 · Hu, Xiangkun et al. · [RefChecker: Reference-based Fine-grained Hallucination Checker and Benchmark for Large Language Models](https://arxiv.org/abs/2405.14486) · [Code](https://github.com/amazon-science/RefChecker) — Compare extracted claims with reference passages.
- 2023-10-12 · Kim, Seungone et al. · [Prometheus: Inducing Fine-grained Evaluation Capability in Language Models](https://arxiv.org/abs/2310.08491) · [Code](https://github.com/prometheus-eval/prometheus) — Study fine-grained feedback conditioned on rubrics and references.
- 2023-05-23 · Min, Sewon et al. · [FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation](https://arxiv.org/abs/2305.14251) · [Code](https://github.com/shmsw25/FActScore) — Check atomic facts in long generations against trusted sources.
- 2023-05-19 · Gou, Zhibin et al. · [CRITIC: Large Language Models Can Self-Correct with Tool-Interactive Critiquing](https://arxiv.org/abs/2305.11738) — Use external tool feedback to check and revise answers.
- 2022-10-25 · Wadden, David et al. · [SciFact-Open: Towards open-domain scientific claim verification](https://arxiv.org/abs/2210.13777) — Extend scientific claim verification to open retrieval.
- 2020-04-30 · Wadden, David et al. · [Fact or Fiction: Verifying Scientific Claims](https://arxiv.org/abs/2004.14974) · [Code](https://github.com/allenai/scifact) — Retrieve abstracts and locate supporting or refuting sentences.
- 2018-04-25 · Kang, Dongyeop et al. · [A Dataset of Peer Reviews (PeerRead): Collection, Insights and NLP Applications](https://arxiv.org/abs/1804.09635) · [Code](https://github.com/allenai/PeerRead) — Analyze manuscripts alongside review text and decisions.

### Benchmarks

- 2026-12-10 · Zhu, Jiacheng et al. · [Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?](https://arxiv.org/abs/2612.17333) · [Code](https://github.com/facebookresearch/Mini-Frontier-Lab) — Tests whether agents can carry one language model across a sequence of training tasks.
- 2026-12-07 · He, Jianbiao et al. · [AutoResearch Arena: An Evidence-Linked Benchmark for Auto-research Agents](https://arxiv.org/abs/2612.10395) — Link evaluation to evidence while preserving native workflows.
- 2026-11-25 · Zhou, Zeqi et al. · [REE: A Scientific Research Entrance Exam for AI Agents](https://arxiv.org/abs/2611.34646) — Measure improvement over existing research baselines.
- 2026-10-13 · Kim, Seungone et al. · [Into the Unknown: Benchmarking AI agents on open scientific research problems](https://arxiv.org/abs/2610.19159) — Evaluate follow-up research from a seed paper and direction.
- 2026-09-30 · Geng, Jiayi et al. · [EurekaBench: Measuring Agentic Ability to Discover New Scientific Insights](https://arxiv.org/abs/2610.00492) — Probe discovery of explanations from observations.
- 2026-05-28 · Xu, Wanghan et al. · [ResearchClawBench: A Benchmark for End-to-End Autonomous Scientific Research](https://arxiv.org/abs/2606.07591) — Construct cross-domain research tasks from published studies.
- 2026-03-12 · Maniparambil, Mayug et al. · [TopoBench: Benchmarking LLMs on Hard Topological Reasoning](https://arxiv.org/abs/2603.12133) — Tests how language models solve topology problems.
- 2026-02-06 · Lupidi, Alisia et al. · [AIRS-Bench: a Suite of Tasks for Frontier AI Research Science Agents](https://arxiv.org/abs/2602.06855) · [Code](https://github.com/facebookresearch/airs-bench) — Evaluates agents on end-to-end research tasks.
- 2025-02-20 · Nathani, Deepak et al. · [MLGym: A New Framework and Benchmark for Advancing AI Research Agents](https://arxiv.org/abs/2502.14499) · [Code](https://github.com/facebookresearch/MLGym) — Evaluate improvements over baselines in executable environments.
- 2024-11-22 · Wijk, Hjalmar et al. · [RE-Bench: Evaluating frontier AI R&D capabilities of language model agents against human experts](https://arxiv.org/abs/2411.15114) · [Code](https://github.com/METR/RE-Bench) — Compare agents and human experts at different time budgets.
- 2024-10-09 · Chan, Jun Shern et al. · [MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering](https://arxiv.org/abs/2410.07095) · [Code](https://github.com/openai/mle-bench) — Assess ML engineering using held-out competition scores.
- 2024-10-07 · Chen, Ziru et al. · [ScienceAgentBench: Toward Rigorous Assessment of Language Agents for Data-Driven Scientific Discovery](https://arxiv.org/abs/2410.05080) · [Code](https://github.com/OSU-NLP-Group/ScienceAgentBench) — Verify program outputs for data-driven science tasks.
- 2024-06-17 · Yao, Shunyu et al. · [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045) · [Code](https://github.com/sierra-research/tau-bench) — Measure consistency in user-facing tool interactions.
- 2024-04-11 · Xie, Tianbao et al. · [OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments](https://arxiv.org/abs/2404.07972) · [Code](https://github.com/xlang-ai/OSWorld) — Evaluate cross-application actions in computer environments.
- 2023-10-10 · Jimenez, Carlos E. et al. · [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770) · [Code](https://github.com/SWE-bench/SWE-bench) — Test proposed fixes against real repository issues.
- 2023-08-07 · Liu, Xiao et al. · [AgentBench: Evaluating LLMs as Agents](https://arxiv.org/abs/2308.03688) · [Code](https://github.com/THUDM/AgentBench) — Assess interactive decisions across environments.
- 2023-07-25 · Zhou, Shuyan et al. · [WebArena: A Realistic Web Environment for Building Autonomous Agents](https://arxiv.org/abs/2307.13854) · [Code](https://github.com/web-arena-x/webarena) — Test agents on executable website tasks.
- 2022-11-16 · Liang, Percy et al. · [Holistic Evaluation of Language Models](https://arxiv.org/abs/2211.09110) · [Code](https://github.com/stanford-crfm/helm) — Evaluate models across scenarios and metrics.
- 2022-10-13 · Muennighoff, Niklas et al. · [MTEB: Massive Text Embedding Benchmark](https://arxiv.org/abs/2210.07316) · [Code](https://github.com/embeddings-benchmark/mteb) — Evaluate text embeddings on varied tasks.
- 2021-07-07 · Chen, Mark et al. · [Evaluating Large Language Models Trained on Code](https://arxiv.org/abs/2107.03374) · [Code](https://github.com/openai/human-eval) — Check generated functions with held-out tests.
- 2021-04-17 · Thakur, Nandan et al. · [BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models](https://arxiv.org/abs/2104.08663) · [Code](https://github.com/beir-cellar/beir) — Compare zero-shot retrieval across heterogeneous corpora.

### Domain AI

- 2026-12-21 · Fu, Yuming et al. · [Measuring progress in embodied AI for autonomous scientific experimentation](https://arxiv.org/abs/2612.35038) — Study evidence collection during prescribed physical experiments.
- 2026-12-15 · Guo, Yuan et al. · [An AI scientist for verifiable wireless communications research](https://arxiv.org/abs/2612.23943) — Trace a wireless research result back to its code, data and verification record.
- 2026-11-06 · Hsiang, Ryan et al. · [LeanDojo-v2: A Comprehensive Library for AI-Assisted Theorem Proving in Lean](https://arxiv.org/abs/2611.09048) — Unify data extraction, training and proof interaction.
- 2026-10-14 · He, Gaolei et al. · [IneqAgent: Agentic Inequality Proving in Lean with Symbolic Computation](https://arxiv.org/abs/2610.20681) — Combine symbolic computation and Lean for inequality proofs.
- 2026-09-30 · Zhang, Chenmu et al. · [CompMat-Bench: Benchmarking AI Agents for Computational Materials Science](https://arxiv.org/abs/2610.00636) — Evaluate agents where repeated materials simulations are costly.
- 2026-09-01 · Kang, Kaiyue et al. · [RingMoClaw: An Experience-Inspired Multi-Agent Framework for Self-Evolving Research in Remote Sensing](https://arxiv.org/abs/2609.00814) — Study experience reuse in remote sensing research.
- 2026-05-21 · Tsoukalas, George et al. · [Advancing Mathematics Research with AI-Driven Formal Proof Search](https://arxiv.org/abs/2605.22763) — Examine formal proof search on open mathematical questions.
- 2025-04-30 · Ren, Z. Z. et al. · [DeepSeek-Prover-V2: Advancing Formal Mathematical Reasoning via Reinforcement Learning for Subgoal Decomposition](https://arxiv.org/abs/2504.21801) · [Code](https://github.com/deepseek-ai/DeepSeek-Prover-V2) — Decompose proofs into subgoals and verify their composition.
- 2025-02-11 · Lin, Yong et al. · [Goedel-Prover: A Frontier Model for Open-Source Automated Theorem Proving](https://arxiv.org/abs/2502.07640) · [Code](https://github.com/Goedel-LM/Goedel-Prover) — Explore proof training with generated formal statements.
- 2024-08-15 · Xin, Huajian et al. · [DeepSeek-Prover-V1.5: Harnessing Proof Assistant Feedback for Reinforcement Learning and Monte-Carlo Tree Search](https://arxiv.org/abs/2408.08152) · [Code](https://github.com/deepseek-ai/DeepSeek-Prover-V1.5) — Use proof assistant feedback and tree search in formal proofs.
- 2024-05-20 · Bodnar, Cristian et al. · [A Foundation Model for the Earth System](https://arxiv.org/abs/2405.13063) · [Code](https://github.com/microsoft/aurora) — Explore shared modeling across Earth forecasting tasks.
- 2024-05-08 · Yang, Han et al. · [MatterSim: A Deep Learning Atomistic Model Across Elements, Temperatures and Pressures](https://arxiv.org/abs/2405.04967) · [Code](https://github.com/microsoft/mattersim) — Study generalization of atomistic simulation across physical conditions.
- 2023-06-27 · Yang, Kaiyu et al. · [LeanDojo: Theorem Proving with Retrieval-Augmented Language Models](https://arxiv.org/abs/2306.15626) · [Code](https://github.com/lean-dojo/LeanDojo) — Retrieve premises and validate proof steps in Lean.
- 2023-05-31 · Lightman, Hunter et al. · [Let's Verify Step by Step](https://arxiv.org/abs/2305.20050) · [Code](https://github.com/openai/prm800k) — Compare step-level and outcome supervision in math reasoning.

### Agent stack

- 2026-03-11 · Zhang, Linghao · [Nurture-First Agent Development: Building Domain-Expert AI Agents Through Conversational Knowledge Crystallization](https://arxiv.org/abs/2603.10808) — Builds domain-specific agents from accumulated conversations.
- 2025-08-05 · Luo, Xufang et al. · [Agent Lightning: Train ANY AI Agents with Reinforcement Learning](https://arxiv.org/abs/2508.03680) · [Code](https://github.com/microsoft/agent-lightning) — Separate agent execution traces from reinforcement learning updates.
- 2023-10-05 · Khattab, Omar et al. · [DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines](https://arxiv.org/abs/2310.03714) · [Code](https://github.com/stanfordnlp/dspy) — Optimize multi-step model calls from examples and metrics.
- 2023-08-22 · Wang, Lei et al. · [A Survey on Large Language Model based Autonomous Agents](https://arxiv.org/abs/2308.11432) — Survey early agent components and applications.
- 2023-08-21 · Chen, Weize et al. · [AgentVerse: Facilitating Multi-Agent Collaboration and Exploring Emergent Behaviors](https://arxiv.org/abs/2308.10848) · [Code](https://github.com/OpenBMB/AgentVerse) — Study multi-agent coordination and emergent behavior.
- 2023-08-16 · Wu, Qingyun et al. · [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155) · [Code](https://github.com/microsoft/autogen) — Coordinate agents and execution through conversations.
- 2023-08-01 · Hong, Sirui et al. · [MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework](https://arxiv.org/abs/2308.00352) — Structure multi-role collaboration around operating procedures.
- 2023-05-17 · Yao, Shunyu et al. · [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](https://arxiv.org/abs/2305.10601) — Branch and evaluate intermediate reasoning states.
- 2023-03-31 · Li, Guohao et al. · [CAMEL: Communicative Agents for "Mind" Exploration of Large Language Model Society](https://arxiv.org/abs/2303.17760) · [Code](https://github.com/camel-ai/camel) — Study cooperation through role-playing agents.
- 2023-03-20 · Shinn, Noah et al. · [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366) — Store verbal feedback across attempts.
- 2022-10-06 · Yao, Shunyu et al. · [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — Interleave reasoning and actions with observations.

## Research systems

- [AI co-scientist](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/) · Google Research
- [FARS](https://arxiv.org/abs/2606.31651) · Analemma

## Maintenance

GitHub metadata refreshes daily. Projects and papers are reviewed manually. [Workflow](AUTO_UPDATE.md) · [Guide](MAINTAIN.md) · [Archive](trends/)

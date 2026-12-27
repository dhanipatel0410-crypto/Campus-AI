import type { DocumentPage } from '../types';

export const AICTE_PAGES_PART_2: DocumentPage[] = [
  {
    pageNumber: 25,
    section: 'Section 4: Year 2 Syllabi',
    title: 'BSC201 — Optimization Methods & Numerical Analysis (3-1-0, 4 Credits)',
    text: `Course Code: BSC201 | Semester: III | Credits: 4 | Prerequisite: BSC101.

Unit I — Numerical Error & Root Finding (9 hrs): Truncation and round-off errors, condition numbers, bisection, Newton-Raphson, secant method, fixed-point iteration, numerical stability of softmax and log-sum-exp tricks.
Unit II — Linear Programming & Duality (9 hrs): Simplex method, Big-M and two-phase methods, primal-dual relationship, complementary slackness, economic shadow prices, interior-point intuition.
Unit III — Convex Sets & Convex Functions (9 hrs): Hyperplanes, half-spaces, polyhedra, epigraphs, Jensen's inequality, first- and second-order convexity conditions, strongly convex functions, Lipschitz smoothness, Bregman divergence.
Unit IV — Unconstrained Continuous Optimization (9 hrs): Gradient descent convergence rates, stochastic gradient descent (SGD), Polyak momentum, Nesterov acceleration, AdaGrad, RMSProp, Adam and AdamW optimizers, learning-rate warmup and cosine decay schedules, Newton and BFGS quasi-Newton methods.
Unit V — Constrained Optimization & KKT Conditions (9 hrs): Lagrange multipliers, Karush-Kuhn-Tucker (KKT) optimality conditions, support vector machine dual derivation, projected gradient descent, proximal operators (L1 Lasso shrinkage), ADMM overview.

Textbooks: Stephen Boyd & Lieven Vandenberghe, "Convex Optimization"; Jorge Nocedal & Stephen Wright, "Numerical Optimization".`,
  },
  {
    pageNumber: 26,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC204 — Data Wrangling & Exploratory Analysis Lab (0-0-4, 2 Credits)',
    text: `Course Code: PCC204 | Semester: III | Credits: 2 | Lab: 4 hrs/week.

Lab Objective: Build fluent hands-on discipline converting messy real-world tabular, JSON, log, and time-series datasets into reproducible, validated analysis artifacts prior to machine learning modeling.

Core Weekly Exercises (12 Weeks):
Weeks 1–2: Tidy data principles, ingestion of CSV/Parquet/JSON/SQL sources with Pandas and Polars, schema validation with Pydantic or Pandera.
Weeks 3–4: Missing value taxonomy (MCAR, MAR, MNAR), imputation strategies (median, KNN, MICE), duplicate detection and fuzzy entity matching.
Weeks 5–6: Outlier diagnostics (IQR, MAD, z-score, isolation intuition), distribution skewness transforms (Box-Cox, Yeo-Johnson), leakage-safe train/validation/test splitting.
Weeks 7–8: Feature engineering — target encoding with out-of-fold regularization, datetime cyclicity, TF-IDF text signals, geospatial haversine features.
Weeks 9–10: Exploratory Data Visualization using Matplotlib, Seaborn, and Altair — perceptual color palettes, small multiples, error bars, avoiding misleading truncated axes.
Weeks 11–12: Reproducible EDA notebook capstone using an Indian open government dataset (data.gov.in) with published data dictionary and data quality audit report.`,
  },
  {
    pageNumber: 27,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC205 — Design & Analysis of Algorithms (3-0-2, 4 Credits)',
    text: `Course Code: PCC205 | Semester: IV | Credits: 4 | Prerequisite: PCC201.

Unit I — Divide & Conquer + Recurrences (9 hrs): Master theorem, substitution method, Strassen's matrix multiplication, Karatsuba multiplication, Fast Fourier Transform (FFT), closest pair of points.
Unit II — Greedy Algorithms (9 hrs): Greedy-choice property, optimal substructure, activity selection, fractional knapsack, Huffman coding (entropy connection), job sequencing, matroid intuition.
Unit III — Dynamic Programming (9 hrs): Memoization vs tabulation, matrix chain multiplication, longest common subsequence, edit distance (Levenshtein), 0/1 knapsack, Viterbi algorithm for HMMs, Bellman-Held-Karp TSP, space optimization.
Unit IV — Backtracking, Branch-and-Bound & String Matching (9 hrs): N-Queens, graph coloring, subset sum, KMP prefix function, Rabin-Karp rolling hash, suffix arrays and Burrows-Wheeler Transform concepts.
Unit V — NP-Completeness & Approximation Algorithms (9 hrs): Classes P, NP, NP-Hard, NP-Complete; polynomial-time reductions (3-SAT → Clique → Vertex Cover → Set Cover); approximation ratios for Vertex Cover and Metric TSP; randomized algorithms (Miller-Rabin, Reservoir Sampling).

Textbooks: Jon Kleinberg & Éva Tardos, "Algorithm Design".`,
  },
  {
    pageNumber: 28,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC206 — Database Management Systems (3-0-2, 4 Credits)',
    text: `Course Code: PCC206 | Semester: IV | Credits: 4 | Lab: 2 hrs/week.

Unit I — Relational Modeling & Design (9 hrs): ER/EER diagrams, relational algebra, tuple relational calculus, schema refinement, functional dependencies, 1NF, 2NF, 3NF, BCNF, lossless-join and dependency-preserving decomposition.
Unit II — SQL & Analytical Querying (9 hrs): DDL/DML, complex joins, CTEs, window functions (ROW_NUMBER, RANK, LAG/LEAD, moving averages), materialized views, stored triggers, query plan inspection (EXPLAIN ANALYZE).
Unit III — Storage Internals & Indexing (9 hrs): Slotted-page layout, buffer pool replacement policies (LRU, Clock), B+ Tree vs LSM-Tree trade-offs, hash indexes, bitmap indexes, columnar storage (Parquet/DuckDB) for OLAP analytics.
Unit IV — Transactions & Concurrency Control (9 hrs): ACID properties, serializability, conflict graphs, Two-Phase Locking (2PL), deadlocks, MVCC (PostgreSQL snapshot isolation), Write-Ahead Logging (WAL), ARIES crash recovery.
Unit V — NoSQL, Distributed & Vector Databases (9 hrs): CAP and PACELC theorems, document stores (MongoDB), key-value stores (Redis), wide-column (Cassandra), vector similarity indexes (IVFFlat, HNSW, PQ) powering local Retrieval-Augmented Generation (RAG).

Textbooks: Silberschatz, Korth & Sudarshan, "Database System Concepts", 7th Ed.`,
  },
  {
    pageNumber: 29,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC207 & PCC208 — Operating Systems & Foundations of AI',
    text: `PCC207 — Operating Systems & Systems Programming (Semester IV, 3-0-2, 4 Credits):
Process lifecycle, POSIX threads, CPU scheduling (CFS, MLFQ), synchronization (mutexes, semaphores, condition variables, lock-free atomics), deadlocks (Banker's algorithm), paging, page replacement (LRU, Clock), copy-on-write fork, Linux ext4/VFS file systems, cgroups/namespaces underpinning Docker containers, and GPU device scheduling basics.

PCC208 — Foundations of Artificial Intelligence (Semester IV, 3-0-2, 4 Credits):
Intelligent agents and PEAS environments; uninformed search (BFS, DFS, IDS, uniform-cost); informed heuristic search (greedy best-first, A*, admissible and consistent heuristics); adversarial search (Minimax, Alpha-Beta pruning, Monte Carlo Tree Search); constraint satisfaction problems (AC-3, backtracking); propositional and first-order logic resolution; classical STRIPS planning; Bayesian Belief Networks, d-separation, variable elimination, and Markov Decision Processes (MDPs) with value iteration and policy iteration.

Textbook for PCC208: Stuart Russell & Peter Norvig, "Artificial Intelligence: A Modern Approach", 4th Ed.`,
  },
  {
    pageNumber: 30,
    section: 'Section 5: Year 3 Syllabi',
    title: 'ESC201, HMC201 & HMC203 — Networks, Economics & Design Thinking',
    text: `ESC201 — Computer Networks & Web Protocols (Semester IV, 3-0-0, 3 Credits):
OSI & TCP/IP layers, Ethernet/Wi-Fi MAC, IPv4/IPv6 CIDR, routing (OSPF, BGP), TCP congestion control (Reno, BBR), QUIC/HTTP/3, DNS, TLS 1.3 handshake, REST/gRPC/WebSockets, edge CDN caching, and privacy implications of zero-cloud on-device execution.

HMC201 — Engineering Economics & Accounting (Semester III, 2-0-0, 2 Credits):
Time value of money, NPV, IRR, break-even analysis, depreciation, balance sheet and income statement reading, unit economics of SaaS and cloud GPU inference vs local client-side deployment.

HMC203 — Design Thinking & Product Innovation (Semester IV, 1-0-2, 2 Credits):
Empathize, Define, Ideate, Prototype, Test framework; contextual user interviews; problem reframing; low-fidelity wireframes; accessibility standards (WCAG 2.2 AA); designing human-AI trust cues such as inline citations, uncertainty disclosures, and reversible actions.`,
  },
  {
    pageNumber: 31,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PCC301 — Machine Learning: Supervised & Unsupervised (3-0-2, 4 Credits)',
    text: `Course Code: PCC301 | Semester: V | Credits: 4 | Prerequisites: BSC103, BSC201, PCC201.

Unit I — Statistical Learning Framework (9 hrs): Empirical risk minimization, bias-variance decomposition, PAC learning intuition, VC dimension, cross-validation (k-fold, stratified, group, time-series), evaluation metrics (ROC-AUC, PR-AUC, F1, MCC, calibration curves, Brier score).
Unit II — Linear Models & Regularization (9 hrs): Ordinary least squares, Ridge (L2), Lasso (L1), Elastic Net, Logistic Regression, Softmax multiclass regression, generalized linear models, feature scaling and multicollinearity diagnostics (VIF).
Unit III — Kernel Methods & Tree Ensembles (9 hrs): Support Vector Machines (soft margin, hinge loss, RBF/polynomial kernels), Decision Trees (ID3, CART, Gini/entropy), Random Forests, Extra Trees, Gradient Boosted Decision Trees (XGBoost, LightGBM, CatBoost), SHAP value attribution.
Unit IV — Unsupervised Learning & Manifold Discovery (9 hrs): k-Means and k-Means++, Hierarchical clustering, DBSCAN, Gaussian Mixture Models via EM algorithm, PCA, t-SNE, UMAP, Autoencoders for anomaly detection.
Unit V — Probabilistic & Semi-Supervised Methods (9 hrs): Naive Bayes variants, Bayesian Linear Regression, Gaussian Processes, active learning, label propagation, conformal prediction for distribution-free uncertainty intervals.

Textbooks: Trevor Hastie, Robert Tibshirani & Jerome Friedman, "The Elements of Statistical Learning"; Christopher Bishop, "Pattern Recognition and Machine Learning".`,
  },
  {
    pageNumber: 32,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PCC302 — Data Warehousing & Data Mining (3-0-2, 4 Credits)',
    text: `Course Code: PCC302 | Semester: V | Credits: 4 | Prerequisite: PCC206.

Unit I — Data Warehouse Architecture (9 hrs): OLTP vs OLAP, ETL vs ELT pipelines, star schema, snowflake schema, fact constellations, slowly changing dimensions (SCD Type 1–3), lakehouse architectures (Delta Lake, Apache Iceberg).
Unit II — OLAP Operations & Dimensional Modeling (9 hrs): Roll-up, drill-down, slice, dice, pivot, materialized cubes, SQL GROUPING SETS/ROLLUP/CUBE, incremental partitioning, metadata catalogs and data lineage.
Unit III — Frequent Pattern & Association Mining (9 hrs): Market-basket analysis, support/confidence/lift, Apriori algorithm, FP-Growth compact prefix tree, sequential pattern mining (PrefixSpan), evaluating spurious associations.
Unit IV — Text, Web & Graph Mining (9 hrs): Inverted index, Boolean and vector-space retrieval, TF-IDF weighting, BM25 ranking formula (term frequency saturation and document length normalization), PageRank, HITS, community detection (Louvain algorithm).
Unit V — Anomaly Detection & Data Quality Mining (9 hrs): Local Outlier Factor (LOF), Isolation Forests, statistical control charts, concept drift detection (KS-test, PSI, ADWIN), deduplication via MinHash and Locality-Sensitive Hashing (LSH).

Textbooks: Jiawei Han, Jian Pei & Hanghang Tong, "Data Mining: Concepts and Techniques", 4th Ed.`,
  },
  {
    pageNumber: 33,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PCC303 — Big Data Analytics & Distributed Computing (3-0-2, 4 Credits)',
    text: `Course Code: PCC303 | Semester: V | Credits: 4 | Prerequisites: PCC206, PCC207.

Unit I — Distributed Foundations (9 hrs): Horizontal vs vertical scaling, consistent hashing, logical clocks (Lamport/vector), leader election (Raft overview), distributed file systems (HDFS, S3-compatible object storage), fault tolerance and replication.
Unit II — Batch Processing: MapReduce to Apache Spark (9 hrs): RDD lineage, DAG execution, DataFrames, Catalyst optimizer, Tungsten memory management, narrow vs wide shuffles, broadcast joins, data skew mitigation, PySpark pipelines.
Unit III — Stream Processing Systems (9 hrs): Apache Kafka architecture (topics, partitions, consumer groups, offsets), event-time vs processing-time, watermarks, tumbling/sliding/session windows, Apache Flink stateful streaming, exactly-once semantics.
Unit IV — Cloud-Native Data Engines & Governance (9 hrs): Apache Airflow / Dagster orchestration, dbt semantic transformations, DuckDB and Polars for single-node high-throughput analytics, fine-grained access control and encryption at rest/transit.
Unit V — Distributed Model Training & Feature Stores (9 hrs): Data parallelism (AllReduce/Ring-AllReduce), parameter servers, ZeRO sharding overview, offline vs online feature stores (Feast), serving latency SLAs.

Textbooks: Martin Kleppmann, "Designing Data-Intensive Applications".`,
  },
  {
    pageNumber: 34,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PCC304 — Deep Learning & Neural Architectures (3-0-2, 4 Credits)',
    text: `Course Code: PCC304 | Semester: VI | Credits: 4 | Prerequisites: PCC301, BSC201.

Unit I — Neural Networks & Backpropagation (9 hrs): Perceptron limitations, multilayer perceptrons, activation functions (ReLU, GELU, SiLU, SwiGLU), automatic differentiation (reverse-mode autodiff), weight initialization (Xavier, He), batch/layer/RMS normalization, dropout, label smoothing.
Unit II — Convolutional Architectures (9 hrs): 2D convolution, stride/padding, receptive fields, residual connections (ResNet), depthwise separable convolutions (MobileNet), ConvNeXt, EfficientNet, transfer learning, Grad-CAM visual attribution.
Unit III — Sequence Models & Attention (9 hrs): RNNs, vanishing/exploding gradients, LSTM, GRU, seq2seq encoder-decoder, scaled dot-product attention, multi-head self-attention, rotary positional embeddings (RoPE), KV cache optimization for autoregressive decoding.
Unit IV — Transformer & Small Language Model Architectures (9 hrs): Decoder-only transformers (Llama, Qwen, SmolLM families), grouped-query attention (GQA), FlashAttention memory tiling, scaling laws (Chinchilla compute-optimal), instruction tuning (SFT), LoRA/QLoRA parameter-efficient fine-tuning, DPO alignment.
Unit V — Generative Models & Efficient Inference (9 hrs): Variational Autoencoders (VAE), diffusion models (DDPM/DDIM), post-training quantization (GPTQ, AWQ, GGUF, INT4/ONNX), knowledge distillation, speculative decoding, running <4B parameter SLMs locally on CPU/WebGPU.

Textbooks: Goodfellow, Bengio & Courville, "Deep Learning"; Prince, "Understanding Deep Learning" (2023).`,
  },
  {
    pageNumber: 35,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PCC305 — Natural Language Processing (3-0-2, 4 Credits)',
    text: `Course Code: PCC305 | Semester: VI | Credits: 4 | Prerequisite: PCC301 (Co-requisite: PCC304).

Unit I — Text Representation & Tokenization (9 hrs): Unicode normalization, regex, morphological analysis, subword tokenizers (BPE, WordPiece, SentencePiece), vocabulary size trade-offs across English and Indic scripts (Devanagari, Tamil, Telugu, Gujarati, Bengali), n-gram language models and Kneser-Ney smoothing.
Unit II — Embeddings & Classical NLP Tasks (9 hrs): Word2Vec (CBOW/Skip-gram), GloVe, FastText, Part-of-Speech tagging (HMM/CRF), Named Entity Recognition (NER), dependency parsing, coreference resolution.
Unit III — Pretrained Language Models (9 hrs): Bidirectional encoders (BERT, RoBERTa, IndicBERT), sentence embeddings (bi-encoders vs cross-encoders, contrastive InfoNCE loss), encoder-decoder (T5), decoder-only causal models, perplexity and calibration.
Unit IV — Retrieval-Augmented Generation (RAG) & Grounding (9 hrs): Document chunking (fixed, recursive, semantic, page-aware), hybrid retrieval (BM25 + dense cosine vectors + Reciprocal Rank Fusion), rerankers, citation attribution, faithfulness verification, hallucination reduction strategies, context window management for small language models.
Unit V — Evaluation, Dialogue & Indic NLP (9 hrs): BLEU, ROUGE, BERTScore, RAGAS-style context precision/recall/faithfulness metrics, human evaluation rubrics, multilingual translation, ASR/TTS integration, low-resource Indic language benchmarks (AI4Bharat).

Textbooks: Dan Jurafsky & James H. Martin, "Speech and Language Processing", 3rd Ed. (Draft).`,
  },
  {
    pageNumber: 36,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PCC306 — Computer Vision & Image Analytics (3-0-2, 4 Credits)',
    text: `Course Code: PCC306 | Semester: VI | Credits: 4 | Prerequisite: PCC304 (or co-requisite).

Unit I — Image Formation & Classical Filtering (9 hrs): Pinhole camera model, intrinsic/extrinsic calibration, color spaces (RGB, HSV, Lab), linear spatial filtering, Gaussian/Sobel/Laplacian kernels, Canny edge detection, SIFT/ORB keypoints, homography estimation via RANSAC.
Unit II — Object Detection & Segmentation (9 hrs): Region-based detectors (Faster R-CNN), single-stage detectors (YOLO family, anchor-free heads), Vision Transformers (ViT, Swin, DETR), semantic segmentation (U-Net, DeepLab), instance and panoptic segmentation (Mask R-CNN, SAM).
Unit III — 3D Vision, Geometry & Motion (9 hrs): Epipolar geometry, stereo disparity and depth estimation, optical flow (Lucas-Kanade, RAFT), structure from motion (SfM), monocular depth estimation, 3D Gaussian Splatting and NeRF overview.
Unit IV — Video Understanding & Multimodal Models (9 hrs): Temporal action recognition, multi-object tracking (ByteTrack, SORT), vision-language contrastive pretraining (CLIP, SigLIP), OCR and layout-aware document understanding (LayoutLM, Donut, PDF table extraction).
Unit V — Edge Vision & Real-Time Deployment (9 hrs): Pruning, INT8 calibration, TensorRT/ONNX Runtime optimization, latency profiling on mobile NPUs and browser WebGPU, privacy-preserving face blurring and medical imaging DICOM compliance.`,
  },
  {
    pageNumber: 37,
    section: 'Section 5: Year 3 Syllabi',
    title: 'PRJ301, HMC301 & PRJ302 — Internship, Seminar & Mini-Project',
    text: `PRJ301 — Summer Internship I Evaluation (Semester V, 2 Credits):
Evaluation of the mandatory 4-week internship completed after Semester IV. Deliverables: signed employer completion certificate, structured 15-page technical report, reproducible code repository (sanitized of proprietary data), and 15-minute faculty panel presentation. Rubric: Problem Clarity (20%), Engineering Execution (35%), Testing & Documentation (25%), Oral Defense (20%).

HMC301 — Technical Seminar I (Semester V, 1 Credit):
Each student critically reviews 2 peer-reviewed research papers from top venues (NeurIPS, ICML, ICLR, ACL, CVPR, KDD, VLDB) published within the last 3 years, writes a 4-page critique analyzing assumptions, baselines, compute budgets, and failure modes, and delivers a seminar talk.

PRJ302 — AI Systems Mini-Project (Semester VI, 3 Credits):
Teams of 2–3 students engineer a working end-to-end AI application combining a data ingestion pipeline, retrieval or predictive model, evaluation harness (≥3 quantitative baselines), automated unit tests, and user-facing web or mobile interface. Sample approved themes: on-device syllabus Q&A assistant, local OCR receipt parser, agricultural leaf-disease edge detector, multilingual speech-to-notes tool.`,
  },
  {
    pageNumber: 38,
    section: 'Section 6: Year 4 Syllabi',
    title: 'PCC401 — MLOps, DataOps & Model Deployment (3-0-2, 4 Credits)',
    text: `Course Code: PCC401 | Semester: VII | Credits: 4 | Prerequisites: PCC301, PCC303, PCC304.

Unit I — Experiment Tracking & Reproducibility (9 hrs): Deterministic seeds, environment pinning (uv, conda, Docker), dataset versioning (DVC, LakeFS), experiment registries (MLflow, Weights & Biases), model cards and datasheets for datasets.
Unit II — Continuous Training & Model Serving (9 hrs): CI/CD/CT pipelines (GitHub Actions), model export standards (ONNX, TorchScript, SafeTensors, GGUF), serving engines (Triton, vLLM, llama.cpp, ONNX Runtime Web), dynamic batching, quantization-aware serving.
Unit III — On-Device, Edge & Browser Inference (9 hrs): Comparing cloud API latency/cost/privacy vs on-device deployment; WebGPU and WebAssembly (WASM) SIMD runtimes; browser Cache API model persistence; memory pressure and KV-cache eviction; energy per token (J/token) profiling.
Unit IV — Monitoring, Drift & Observability (9 hrs): Latency p50/p95/p99 SLAs, throughput (tokens/sec), data drift vs concept drift, shadow deployments, canary rollouts, A/B testing with statistical power, rollback triggers, groundedness auditing for RAG pipelines.
Unit V — Security & Supply-Chain Hardening (9 hrs): Model weight integrity hashes (SHA-256), avoiding arbitrary pickle deserialization (prefer SafeTensors), prompt injection defenses, data exfiltration controls, RBAC, secrets management.`,
  },
  {
    pageNumber: 39,
    section: 'Section 6: Year 4 Syllabi',
    title: 'PCC402 — Responsible AI, Ethics & Governance (2-0-0, 2 Credits)',
    text: `Course Code: PCC402 | Semester: VII | Credits: 2.

Unit I — Algorithmic Fairness & Bias Auditing (6 hrs): Sources of historical, representation, measurement, and aggregation bias; fairness metrics (demographic parity, equalized odds, equal opportunity, calibration across groups) and impossibility theorems; bias mitigation (pre-, in-, post-processing).
Unit II — Interpretability & Explainability (6 hrs): Intrinsic vs post-hoc explanations; LIME, SHAP, Integrated Gradients, attention visualization caveats, counterfactual explanations, concept activation vectors (TCAV); designing human-verifiable evidence interfaces.
Unit III — Privacy, Security & Safety (6 hrs): Differential privacy (epsilon-delta guarantees, DP-SGD), federated learning, k-anonymity, membership inference and model inversion attacks, adversarial examples, red-teaming generative models.
Unit IV — Global & Indian AI Governance Frameworks (6 hrs): India Digital Personal Data Protection (DPDP) Act 2023 (consent, purpose limitation, data fiduciary obligations), EU AI Act risk tiers, NIST AI Risk Management Framework, copyright and open-source model licensing (Apache 2.0 vs restricted weights), environmental sustainability reporting.`,
  },
  {
    pageNumber: 40,
    section: 'Section 6: Year 4 Syllabi',
    title: 'PRJ401 & PRJ402 — Industry Internship II & Capstone Phase I',
    text: `PRJ401 — Industry Internship II Evaluation (Semester VII, 2 Credits):
Evaluates the 6–8 week summer internship completed between Semesters VI and VII. Focuses on real production constraints: messy data governance, latency/cost trade-offs, cross-functional code reviews, and measurable business or research impact.

PRJ402 — Major Capstone Project Phase I (Semester VII, 3 Credits):
Team size: 2 to 4 students (or individual with departmental approval for theoretical research).
Phase I Milestones:
- Week 3: Problem statement, stakeholder need analysis, and ethical/privacy risk screening.
- Week 6: Systematic literature survey (minimum 12 peer-reviewed papers) and dataset licensing verification.
- Week 10: Baseline prototype, benchmark suite definition, and hardware/compute budget plan (cloud vs on-device rationale).
- Week 14: Mid-project defense before Departmental Review Committee (DRC) with architecture spec, initial quantitative baseline results, and Phase II sprint plan.

Deliverables: Approved SRS/Design Document, literature matrix, runnable baseline repository, and Phase I progress report.`,
  },
  {
    pageNumber: 41,
    section: 'Section 6: Year 4 Syllabi',
    title: 'PRJ403 — Major Capstone Project Phase II & Viva (0-0-12, 6 Credits)',
    text: `Course Code: PRJ403 | Semester: VIII | Credits: 6 | Prerequisite: PRJ402.

Phase II translates the validated design into a complete, rigorously evaluated engineering artifact or research contribution.

Mandatory Evaluation Components:
1. Implementation & Engineering Quality (30%): Clean modular architecture, automated tests, reproducibility scripts (one-command setup), latency/memory profiling, and security hygiene.
2. Quantitative Evaluation & Ablation Studies (25%): Systematic comparison against at least 2–3 baselines, error analysis across failure categories, statistical significance checks, and grounded human-usability testing.
3. Thesis / Technical Report & Open Artifact (20%): 40–60 page dissertation formatted cleanly with exact citations, limitations section, and reproducible repository (plus optional arXiv/conference manuscript draft).
4. External Jury Viva-Voce & Live Demo (25%): Live unedited system demonstration answering adversarial test inputs before an external academic/industry examiner.

Publication Bonus Policy: Teams with a peer-reviewed paper accepted at an IEEE/ACM/Scopus-indexed conference or journal may apply for up to 5% grace weightage per institutional ordinance.`,
  },
  {
    pageNumber: 42,
    section: 'Section 6: Year 4 Syllabi',
    title: 'Sample On-Device AI & Small Language Model Capstone Guide',
    text: `Under the AICTE AI & DS Model Curriculum, students are strongly encouraged to investigate resource-efficient, privacy-preserving on-device AI systems requiring zero paid APIs and zero external cloud inference.

Recommended Open-Source Small Language Models (< 4B Parameters):
- SmolLM2-360M-Instruct (0.36B params, Apache 2.0): Ultra-lightweight CPU/WASM and mobile edge inference.
- Qwen2.5-0.5B-Instruct (0.49B params, Apache 2.0): Balanced browser WebGPU/WASM RAG grounding.
- Llama-3.2-1B-Instruct (1.24B params, Llama Community License): Strong general QA on laptop CPUs/Ollama.
- Qwen2.5-1.5B-Instruct (1.54B params, Apache 2.0): High-fidelity technical comprehension under 2B params.
- SmolLM2-1.7B-Instruct (1.7B params, Apache 2.0): Strong local synthesis and summarization.
- Phi-3.5-mini-instruct (3.8B params, MIT License): Upper bound (<4B) for strong multi-step reasoning on 8 GB+ RAM laptops.

Core Evaluation Rubric for Local Document Q&A Assignments:
1. Local Execution Verification: Network disabled test confirming model weights load locally (Ollama, llama.cpp, or browser Cache API) with zero cloud API keys.
2. Document Scale: Corpus must be a single public document of at least 40 pages (e.g., this AICTE Model Curriculum, a university ordinance, or a technical standard).
3. Grounded Attribution: Every response must display the exact page number(s) and verbatim source passage(s) retrieved and used to synthesize the answer.`,
  },
  {
    pageNumber: 43,
    section: 'Section 7: Electives',
    title: 'Professional Elective Track A — Core AI & Language Systems',
    text: `Students select 6 Professional Electives (18 credits total) across Semesters V–VIII. Electives may be combined freely or grouped into a focused track.

PEC-A1: Speech Processing & Conversational AI (3-0-0, 3 Credits)
Acoustic modeling, Mel-spectrograms, MFCCs, CTC loss, Whisper-style encoder-decoder ASR, speaker diarization, neural TTS (Tacotron, VITS), latency budgets for voice agents.

PEC-A2: Reinforcement Learning & Sequential Decision Making (3-0-0, 3 Credits)
Multi-armed bandits (UCB, Thompson Sampling), tabular Q-learning, SARSA, Deep Q-Networks (DQN), Policy Gradient (REINFORCE), Actor-Critic (PPO, SAC), offline RL, RLHF/DPO for language models.

PEC-A3: Information Retrieval & Search Engineering (3-0-0, 3 Credits)
Inverted index compression, BM25+, learning-to-rank (LambdaMART), dense passage retrieval (DPR), late interaction (ColBERT), evaluation (NDCG@10, MRR, Recall@k), query expansion, faceted search.

PEC-A4: Graph Neural Networks & Knowledge Graphs (3-0-0, 3 Credits)
RDF/OWL ontologies, SPARQL, knowledge graph embeddings (TransE, RotatE), message-passing neural networks (GCN, GraphSAGE, GAT), link prediction, molecular property prediction, GraphRAG.`,
  },
  {
    pageNumber: 44,
    section: 'Section 7: Electives',
    title: 'Professional Elective Track B — Systems, Edge & Security',
    text: `PEC-B1: Edge AI & TinyML Systems (3-0-0, 3 Credits)
Model compression (pruning, structured sparsity, INT8/INT4 post-training quantization, quantization-aware training), TensorFlow Lite Micro, ONNX Runtime, ESP32/ARM Cortex-M NPU deployment, wake-word detection, SRAM/Flash memory budgeting.

PEC-B2: High-Performance GPU Computing (CUDA & Triton) (3-0-0, 3 Credits)
GPU memory hierarchy (global, shared, registers), coalesced memory access, warp reductions, tiling matrix multiplication, kernel fusion, writing custom fused attention kernels in OpenAI Triton, profiling with Nsight.

PEC-B3: Cloud Computing & Kubernetes for AI (3-0-0, 3 Credits)
Virtualization, containers, Kubernetes pods/services/HPA, GPU scheduling (MIG, time-slicing), serverless inference, Infrastructure as Code (Terraform), FinOps cost optimization for ML workloads.

PEC-B4: Adversarial Machine Learning & AI Security (3-0-0, 3 Credits)
Evasion attacks (FGSM, PGD), data poisoning and backdoors, jailbreaking and indirect prompt injection in RAG agents, OWASP Top 10 for LLM Applications, cryptographic watermarking, red-team evaluation harnesses.`,
  },
  {
    pageNumber: 45,
    section: 'Section 7: Electives',
    title: 'Professional Elective Track C — Domain Data Science',
    text: `PEC-C1: Time-Series Analysis & Forecasting (3-0-0, 3 Credits)
Stationarity, ACF/PACF, ARIMA/SARIMA, exponential smoothing (ETS), Prophet-style decomposition, Temporal Fusion Transformers, probabilistic quantile forecasts, energy grid load and weather forecasting.

PEC-C2: Healthcare AI & Biomedical Informatics (3-0-0, 3 Credits)
EHR data standards (HL7 FHIR), medical imaging segmentation, clinical NLP, survival analysis (Cox proportional hazards), regulatory approval (CDSCO/FDA SaMD), privacy compliance and clinician-in-the-loop safety.

PEC-C3: Financial Engineering & Quantitative Analytics (3-0-0, 3 Credits)
Portfolio optimization (Markowitz), risk metrics (VaR, CVaR), fraud detection on imbalanced graphs, credit scoring explainability, limit order book features, backtesting traps (look-ahead and survivorship bias).

PEC-C4: Geospatial Analytics & Climate Data Science (3-0-0, 3 Credits)
CRS projections, GeoPandas, raster/vector processing, satellite multispectral indices (NDVI, NDWI), spatial autocorrelation (Moran's I), remote sensing change detection for agriculture, flood mapping, and urban heat islands.`,
  },
  {
    pageNumber: 46,
    section: 'Section 7: Electives',
    title: 'Open Elective Courses (OEC — 15 Credits Interdisciplinary)',
    text: `Open Electives encourage breadth across engineering, science, humanities, and entrepreneurship. Students select 5 Open Electives (3 credits each, 15 credits total) offered by OTHER departments or approved SWAYAM/NPTEL MOOCs:

Suggested Interdisciplinary OEC Offerings:
- OEC-01: Cognitive Science & Human-Computer Interaction
- OEC-02: Smart Cities, Urban Mobility & Intelligent Transport Systems
- OEC-03: Renewable Energy Forecasting & Microgrid Control
- OEC-04: Precision Agriculture, Soil Sensors & Drone Analytics
- OEC-05: Digital Public Infrastructure (DPI), UPI & ONDC Architecture
- OEC-06: Entrepreneurship, Tech Venture Finance & IP Patents
- OEC-07: Behavioral Economics & Causal Policy Evaluation
- OEC-08: Bioinformatics, Genomics & Protein Structure Basics
- OEC-09: Modern Indian Literature, Ethics & Media Studies
- OEC-10: Robotics Kinematics & Autonomous Drones

Rule: Students cannot select an Open Elective whose syllabus overlaps by more than 30% with any PCC or PEC course already completed.`,
  },
  {
    pageNumber: 47,
    section: 'Section 8: Infrastructure',
    title: 'Minimum Laboratory & Compute Infrastructure Guidelines',
    text: `To deliver this model curriculum effectively for an annual intake of 60 students, institutions should maintain the following shared and specialized laboratory facilities:

1. Foundations & Systems Computing Lab (60 Seats): Dual-boot Linux/Windows workstations (minimum 16 GB RAM, 512 GB NVMe SSD, quad/hexa-core CPU) for C/Python, DSA, OS, DBMS, and local quantized SLM experimentation.
2. AI & Data Science Studio (30–40 Seats): Workstations equipped with modern discrete GPUs (12–24 GB VRAM recommended) or access to an on-campus local GPU cluster supporting CUDA, PyTorch, Hugging Face Transformers, and container orchestration.
3. Edge AI & IoT Prototyping Lab: Raspberry Pi 5 kits, Jetson Orin Nano developer boards, ESP32-S3 microcontrollers with camera/audio modules, environmental sensors, 3D printers, oscilloscopes, and digital multimeters.
4. High-Speed Campus Network & Digital Library: Institutional access to IEEE Xplore, ACM Digital Library, arXiv mirrors, Kaggle/open datasets cache, and local model registry server (hosting open-source Apache 2.0/MIT model weights offline for lab exams).

Software Stack Policy: All mandatory laboratory assignments must be completable using Free and Open-Source Software (FOSS) — Python, GCC, PostgreSQL, DuckDB, PyTorch, scikit-learn, Hugging Face Transformers, ONNX Runtime, Ollama, Git, and Docker — ensuring equitable access without paid API subscriptions.`,
  },
  {
    pageNumber: 48,
    section: 'Section 8: Appendices',
    title: 'Appendix A — Glossary, Acronyms & Revision History',
    text: `Key Acronyms Referenced in This Document:
- AICTE: All India Council for Technical Education
- BSC / ESC / HMC: Basic Science / Engineering Science / Humanities & Management Courses
- CIE / ESE: Continuous Internal Evaluation (40% theory) / End-Semester Examination (60% theory)
- CO / PO / PEO / PSO: Course, Program, Program Educational, and Program Specific Outcomes
- DPDP Act: Digital Personal Data Protection Act, 2023 (India)
- L-T-P-C: Lecture – Tutorial – Practical – Credits per week
- MC: Mandatory Audit Course (non-credit, Pass/Fail)
- MLOps: Machine Learning Operations (deployment, versioning, monitoring)
- MOOC / NPTEL / SWAYAM: Massive Open Online Courses / National Programme on Technology Enhanced Learning
- NEP 2020: National Education Policy 2020
- OEC / PCC / PEC: Open Elective / Program Core / Professional Elective Courses
- RAG: Retrieval-Augmented Generation (grounding LLM answers in retrieved document passages)
- SGPA / CGPA: Semester / Cumulative Grade Point Average (10-point scale)
- SIP: Student Induction Program (3-week mandatory program prior to Semester I)
- SLM: Small Language Model (< 4 billion parameters, suited for local on-device inference)
- WASM / WebGPU: WebAssembly / WebGPU browser runtimes for zero-cloud local execution

Document Metadata:
Total Length: 48 Pages | Reference Standard: AICTE Model Curriculum Framework (AI & DS) | Revision Cycle: Recommended review every 3 years to keep elective modules aligned with rapid advances in open-source AI, hardware efficiency, and regulatory governance.

End of Document — Page 48 of 48.`,
  },
];

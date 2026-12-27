import type { DocumentPage } from '../types';

export const AICTE_PAGES_PART_1: DocumentPage[] = [
  {
    pageNumber: 1,
    section: 'Front Matter',
    title: 'AICTE Model Curriculum — B.Tech in Artificial Intelligence & Data Science',
    text: `All India Council for Technical Education (AICTE)
Model Curriculum for Undergraduate Degree Course in Engineering and Technology: B.Tech in Computer Science and Engineering (Artificial Intelligence and Data Science).

Program Duration: 4 Academic Years (8 Semesters).
Total Prescribed Credits: 163 Credits (excluding Mandatory Non-Credit Audit Courses and the 3-Week Induction Program).
Framework Alignment: National Education Policy (NEP 2020) compliant, outcome-based education (OBE) curriculum with flexible exit options, minor degree tracks, honors specialization, and mandatory industry internship integration.

Purpose of this Document: This model curriculum establishes a structured, nationally aligned blueprint for undergraduate engineering institutions offering specialization in Artificial Intelligence and Data Science. Institutions may adapt course codes and up to 20 percent of elective content to address regional industrial needs while preserving core mathematical foundations, computing systems depth, ethical AI responsibility, and hands-on laboratory rigor.`,
  },
  {
    pageNumber: 2,
    section: 'Front Matter',
    title: 'Preface & Curriculum Design Philosophy',
    text: `Artificial Intelligence and Data Science have shifted from specialized graduate research niches into foundational engineering disciplines powering healthcare diagnostics, climate modeling, autonomous mobility, manufacturing quality assurance, and public digital infrastructure.

This curriculum is structured around four reinforcing pillars:
1. Mathematical Maturity: Linear algebra, multivariable calculus, probability theory, mathematical statistics, discrete structures, and convex optimization form the quantitative spine across Semesters I to IV.
2. Systems Engineering Rigor: Unlike narrow tool-focused bootcamps, graduates must master data structures, algorithms, operating systems, computer architecture, database internals, distributed systems, and computer networks so they can engineer reliable production AI software.
3. Statistical & Algorithmic AI Foundations: Students progress systematically from symbolic search and knowledge representation to classical statistical learning, deep neural representations, natural language processing, computer vision, and generative foundation models.
4. Ethics, Governance, and Societal Impact: Fairness auditing, algorithmic accountability, privacy-preserving computation, energy-efficient on-device inference, and Indian data protection compliance (DPDP Act 2023) are embedded across coursework and capstone projects.`,
  },
  {
    pageNumber: 3,
    section: 'Front Matter',
    title: 'Table of Contents (Pages 1–48)',
    text: `Section 1 — Program Structure & Academic Regulations
  Page 4: Program Educational Objectives (PEOs) & Program Outcomes (POs)
  Page 5: Credit Definition & Category-wise Credit Distribution (163 Credits)
  Page 6: Three-Week Mandatory Student Induction Program (SIP)
  Page 7: Evaluation Scheme, Grading Scale & CGPA Computation
  Page 8: Internship Policy, MOOCs (SWAYAM/NPTEL) & Exit Pathways
  Page 9: Honors & Minor Degree Framework (20 Additional Credits)

Section 2 — Semester-wise Credit Matrix
  Page 10: Semesters I & II Course Structure
  Page 11: Semesters III & IV Course Structure
  Page 12: Semesters V & VI Course Structure
  Page 13: Semesters VII & VIII Course Structure

Section 3 — First Year Foundation Syllabi (Pages 14–21)
  Page 14: Linear Algebra & Calculus (BSC101)
  Page 15: Engineering Physics & Semiconductor Optics (BSC102)
  Page 16: Problem Solving & Programming in C/Python (ESC101)
  Page 17: Basic Electrical & Electronics Engineering (ESC102)
  Page 18: Probability, Statistics & Random Processes (BSC103)
  Page 19: Discrete Mathematics & Graph Theory (BSC104)
  Page 20: Engineering Graphics, CAD & Digital Fabrication (ESC103)
  Page 21: Technical Communication & Environmental Sciences (HMC101/MC102)

Section 4 — Second Year Core Syllabi (Pages 22–29)
Section 5 — Third Year AI & DS Specialization Syllabi (Pages 30–37)
Section 6 — Fourth Year Advanced Courses, MLOps & Capstone (Pages 38–42)
Section 7 — Professional & Open Elective Tracks (Pages 43–46)
Section 8 — Laboratory Infrastructure & Appendices (Pages 47–48)`,
  },
  {
    pageNumber: 4,
    section: 'Section 1: Regulations',
    title: 'Program Educational Objectives (PEOs) & Outcomes (POs)',
    text: `Program Educational Objectives (PEOs) — Three to Five Years Post Graduation:
PEO-1 (Technical Competence): Graduates apply mathematical foundations, computing systems engineering, and modern AI/data science methodologies to solve complex industrial and scientific problems.
PEO-2 (Responsible Innovation): Graduates design, audit, and deploy trustworthy, interpretable, and sustainable AI systems respecting human rights, data privacy, and domain safety constraints.
PEO-3 (Lifelong Learning & Leadership): Graduates thrive in multidisciplinary teams, communicate technical insights effectively to non-technical stakeholders, and pursue continuous research or entrepreneurial growth.

Program Specific Outcomes (PSOs):
PSO-1: Ability to formulate real-world problems into end-to-end data pipelines incorporating data acquisition, statistical cleaning, feature representation, exploratory analysis, and rigorous validation.
PSO-2: Ability to select, implement, fine-tune, quantize, and evaluate machine learning, deep learning, NLP, and computer vision models across cloud, edge, and on-device runtimes.
PSO-3: Ability to operate scalable MLOps workflows including experiment tracking, dataset versioning, drift detection, latency benchmarking, and bias mitigation.`,
  },
  {
    pageNumber: 5,
    section: 'Section 1: Regulations',
    title: 'Credit Definition & Category-wise Credit Distribution',
    text: `Standard AICTE Credit Definition (per 15-week instructional semester):
- 1 Lecture hour (L) per week = 1 Credit.
- 1 Tutorial hour (T) per week = 1 Credit.
- 2 Laboratory / Practical hours (P) per week = 1 Credit.
One total credit corresponds approximately to 15 contact hours of lecture/tutorial or 30 contact hours of supervised laboratory work per semester, supplemented by guided self-study hours.

The 163 total credits are distributed across seven mandatory curricular baskets to balance breadth in humanities and basic sciences with deep program-core competence in Artificial Intelligence and Data Science. Program Core Courses (PCC) represent the largest single share at 54 credits (33.1% of the degree), ensuring rigorous coverage of algorithms, systems, statistics, machine learning, deep learning, and data engineering. Basic Science Courses (BSC) and Engineering Science Courses (ESC) together provide 45 credits of foundational scientific rigor.`,
    tableData: {
      caption: 'Table 1.1: AICTE B.Tech (AI & DS) Category-wise Credit Distribution',
      headers: ['Code', 'Course Category', 'Credits', 'Share (%)'],
      rows: [
        ['HMC', 'Humanities, Social Sciences & Management', '15', '9.2%'],
        ['BSC', 'Basic Science Courses (Math, Physics, Chem)', '23', '14.1%'],
        ['ESC', 'Engineering Science Courses', '22', '13.5%'],
        ['PCC', 'Program Core Courses (AI, DS, CS Core)', '54', '33.1%'],
        ['PEC', 'Professional Elective Courses (Tracks I–VI)', '18', '11.0%'],
        ['OEC', 'Open Elective Courses (Interdisciplinary)', '15', '9.2%'],
        ['PROJ', 'Project Work, Seminar & Internships', '16', '9.8%'],
        ['MC', 'Mandatory Audit Courses (Non-credit)', '0', 'Pass/Fail'],
        ['TOTAL', 'Total Degree Requirement', '163', '100.0%'],
      ],
    },
  },
  {
    pageNumber: 6,
    section: 'Section 1: Regulations',
    title: 'Three-Week Mandatory Student Induction Program (SIP)',
    text: `Before regular Semester I coursework commences, every newly admitted student must complete a mandatory 3-week Student Induction Program (SIP), graded on a Satisfactory / Unsatisfactory basis. The SIP is designed to ease the transition from secondary school to undergraduate engineering, cultivate curiosity, foster peer bonding across diverse socio-economic backgrounds, and build ethical grounding.

The nine prescribed SIP modules are:
1. Physical Activity (Daily morning yoga, sports, or outdoor fitness — 1 hour daily).
2. Creative Arts & Design (Painting, music, theater, photography, or digital media).
3. Universal Human Values (UHV-I): Faculty-mentored small-group discussions covering harmony in self, family, society, and nature.
4. Literary & Debate Activities (Book reviews, technical storytelling, extempore speaking).
5. Proficiency Modules (Diagnostic bridge courses in English communication, Python logic, and foundational calculus).
6. Lectures by Eminent Persons (Industry researchers, public policy experts, alumni founders).
7. Visits to Local Areas (Community service visits, rural innovation centers, science museums).
8. Familiarization with Department & Laboratories (Compute clusters, GPU labs, library databases, innovation cells).
9. Mentorship Allocation: Each group of 20 students is assigned a permanent faculty mentor for the entire 4-year program.

Minimum Attendance Requirement: Students must attend at least 75% of SIP sessions to receive a Satisfactory completion certificate on their first-semester grade card.`,
  },
  {
    pageNumber: 7,
    section: 'Section 1: Regulations',
    title: 'Evaluation Scheme, Grading Scale & CGPA Computation',
    text: `Student performance in every credit course is assessed through a balanced blend of Continuous Internal Evaluation (CIE) and End-Semester Examination (ESE):
- Theory Courses: 40% CIE (two mid-semester tests 20%, assignments/quizzes/mini-projects 15%, class participation/tutorial performance 5%) and 60% ESE (3-hour written examination).
- Laboratory / Practical Courses: 60% CIE (weekly lab records, live coding viva, mini-project implementation) and 40% ESE (practical examination and oral defense).
- Major Capstone Project (Semester VIII): 50% internal supervisor and review committee evaluation, 50% external jury viva-voce and working artifact demonstration.

Minimum Passing Threshold: A student must secure at least 40% in the ESE and 40% combined aggregate (CIE + ESE) in theory courses, and 50% aggregate in laboratory and project courses. Minimum attendance to sit for ESE is 75% (condonable to 65% strictly on documented medical grounds).

SGPA and CGPA Formula:
SGPA = Sum(Ci × Gi) / Sum(Ci) for all courses registered in a semester.
CGPA = Sum(Ci × Gi) / Sum(Ci) across all completed semesters up to graduation.
A student scoring CGPA ≥ 8.0 with zero backlogs is awarded "First Class with Distinction".`,
    tableData: {
      caption: 'Table 1.2: Ten-Point Letter Grading Scale',
      headers: ['Letter Grade', 'Performance Level', 'Grade Points', 'Marks Range (%)'],
      rows: [
        ['O', 'Outstanding', '10', '90 – 100'],
        ['A+', 'Excellent', '9', '80 – 89'],
        ['A', 'Very Good', '8', '70 – 79'],
        ['B+', 'Good', '7', '60 – 69'],
        ['B', 'Above Average', '6', '50 – 59'],
        ['C', 'Average / Pass', '5', '45 – 49'],
        ['P', 'Marginal Pass', '4', '40 – 44'],
        ['F', 'Fail (Re-appear)', '0', '< 40'],
        ['Ab', 'Absent', '0', 'Absent'],
      ],
    },
  },
  {
    pageNumber: 8,
    section: 'Section 1: Regulations',
    title: 'Internship Policy, MOOCs (SWAYAM/NPTEL) & Exit Pathways',
    text: `Mandatory Internship Progression (6 to 8 Weeks Minimum Cumulative):
- After Semester II (2 weeks): Rural/Social Innovation Immersion or Campus Tinker-Lab Mini-Project.
- After Semester IV (4 weeks): Software Development, Data Engineering, or Open-Source Summer Internship (2 credits evaluated in Semester V).
- After Semester VI (6–8 weeks): Industry R&D Internship in Artificial Intelligence, Analytics, Cloud, or Embedded AI (4 credits evaluated in Semester VII).
- Semester VIII Option: Full-semester (16-week) Industry Practice School / Research Internship integrated directly with Major Project Phase II.

MOOCs Credit Transfer Policy (SWAYAM / NPTEL):
Students may earn up to 20% of total credits in any semester (and up to 40% of Professional/Open Elective credits overall) through approved SWAYAM or NPTEL courses carrying proctored final exams. The Academic Council approves the mapped course list before each semester begins.

NEP-2020 Multiple Entry and Exit Options:
- Exit after Year 1 (40+ credits + 10-credit skill module): Undergraduate Certificate in Computing Fundamentals.
- Exit after Year 2 (82+ credits + 10-credit skill module): Undergraduate Diploma in Data Science & Programming.
- Exit after Year 3 (124+ credits + 10-credit skill module): Bachelor of Science (B.Sc.) in AI & Data Applications.
- Completion of Year 4 (163 credits): B.Tech in Computer Science & Engineering (AI & Data Science).`,
  },
  {
    pageNumber: 9,
    section: 'Section 1: Regulations',
    title: 'Honors & Minor Degree Framework (20 Additional Credits)',
    text: `To encourage academic depth and cross-disciplinary mastery, students with a cumulative GPA of 7.5 or higher after Semester IV and no active backlogs may opt for either a B.Tech (Honors) in AI & Data Science OR a Minor Specialization in an allied engineering/science domain.

Credit Requirement: 18 to 20 additional credits completed between Semesters V and VIII above the baseline 163 credits (bringing total earned credits to 181–183). These credits may be earned through evening/weekend departmental courses, research seminars, or proctored SWAYAM/NPTEL specializations.

Approved Honors Focus Areas:
1. Foundation Models, Efficient LLMs & On-Device Inference
2. Probabilistic Robotics & Autonomous Navigation
3. Computational Biology & Biomedical AI
4. High-Frequency Financial Modeling & Quantitative Analytics

Approved Minor Specializations for AI & DS Students:
- Minor in Robotics & Embedded Control
- Minor in Cybersecurity & Cryptography
- Minor in Bioinformatics & Healthcare Systems
- Minor in Sustainable Energy & Smart Grids`,
  },
  {
    pageNumber: 10,
    section: 'Section 2: Credit Matrix',
    title: 'Semester I & Semester II Course Structure',
    text: `First-year courses establish shared scientific, mathematical, and computational fluency. Semester I totals 20 credits and Semester II totals 21 credits (41 credits in Year 1), alongside the mandatory non-credit 3-week Induction Program and Environmental Sciences audit course.`,
    tableData: {
      caption: 'Table 2.1: Semester I & Semester II Prescribed Courses (L-T-P-C)',
      headers: ['Sem', 'Code', 'Course Title', 'Category', 'L-T-P', 'Cr'],
      rows: [
        ['I', 'BSC101', 'Linear Algebra & Calculus', 'BSC', '3-1-0', '4'],
        ['I', 'BSC102', 'Engineering Physics & Semiconductor Optics', 'BSC', '3-0-2', '4'],
        ['I', 'ESC101', 'Problem Solving & Programming (C & Python)', 'ESC', '3-0-4', '5'],
        ['I', 'ESC102', 'Basic Electrical & Electronics Engineering', 'ESC', '3-0-2', '4'],
        ['I', 'HMC101', 'Technical Communication & Academic Writing', 'HMC', '2-0-2', '3'],
        ['I', 'MC101', 'Student Induction Program (3 Weeks)', 'MC', '0-0-0', '0'],
        ['II', 'BSC103', 'Probability, Statistics & Random Processes', 'BSC', '3-1-0', '4'],
        ['II', 'BSC104', 'Discrete Mathematics & Graph Theory', 'BSC', '3-1-0', '4'],
        ['II', 'BSC105', 'Applied Chemistry & Materials for Sensors', 'BSC', '2-0-2', '3'],
        ['II', 'ESC103', 'Engineering Graphics, CAD & Digital Fab', 'ESC', '1-0-4', '3'],
        ['II', 'ESC104', 'Digital Logic & Computer Foundations', 'ESC', '3-0-2', '4'],
        ['II', 'HMC102', 'Universal Human Values II', 'HMC', '3-0-0', '3'],
        ['II', 'MC102', 'Environmental Sciences & Sustainability', 'MC', '2-0-0', '0'],
      ],
    },
  },
  {
    pageNumber: 11,
    section: 'Section 2: Credit Matrix',
    title: 'Semester III & Semester IV Course Structure',
    text: `Second-year coursework forms the computer science and statistical modeling backbone. Semester III carries 21 credits and Semester IV carries 21 credits (42 cumulative credits in Year 2, reaching 83 total credits by end of Year 2). Students begin programming data structures, relational/NoSQL databases, operating systems, statistical inference, and foundational artificial intelligence.`,
    tableData: {
      caption: 'Table 2.2: Semester III & Semester IV Prescribed Courses (L-T-P-C)',
      headers: ['Sem', 'Code', 'Course Title', 'Category', 'L-T-P', 'Cr'],
      rows: [
        ['III', 'PCC201', 'Data Structures & Algorithms', 'PCC', '3-0-4', '5'],
        ['III', 'PCC202', 'Object-Oriented Design (Java & Python)', 'PCC', '3-0-2', '4'],
        ['III', 'PCC203', 'Computer Organization & Architecture', 'PCC', '3-1-0', '4'],
        ['III', 'BSC201', 'Optimization Methods & Numerical Analysis', 'BSC', '3-1-0', '4'],
        ['III', 'PCC204', 'Data Wrangling & Exploratory Analysis Lab', 'PCC', '0-0-4', '2'],
        ['III', 'HMC201', 'Engineering Economics & Accounting', 'HMC', '2-0-0', '2'],
        ['IV', 'PCC205', 'Design & Analysis of Algorithms', 'PCC', '3-0-2', '4'],
        ['IV', 'PCC206', 'Database Management Systems', 'PCC', '3-0-2', '4'],
        ['IV', 'PCC207', 'Operating Systems & Systems Programming', 'PCC', '3-0-2', '4'],
        ['IV', 'PCC208', 'Foundations of Artificial Intelligence', 'PCC', '3-0-2', '4'],
        ['IV', 'ESC201', 'Computer Networks & Web Protocols', 'ESC', '3-0-0', '3'],
        ['IV', 'HMC202', 'Constitution of India & Cyber Law', 'MC', '2-0-0', '0'],
        ['IV', 'HMC203', 'Design Thinking & Product Innovation', 'HMC', '1-0-2', '2'],
      ],
    },
  },
  {
    pageNumber: 12,
    section: 'Section 2: Credit Matrix',
    title: 'Semester V & Semester VI Course Structure',
    text: `Third-year coursework shifts decisively into core Artificial Intelligence, Machine Learning, Big Data Engineering, Deep Learning, Natural Language Processing, and Computer Vision. Semester V totals 21 credits and Semester VI totals 21 credits (42 credits in Year 3, cumulative 125 credits).`,
    tableData: {
      caption: 'Table 2.3: Semester V & Semester VI Prescribed Courses (L-T-P-C)',
      headers: ['Sem', 'Code', 'Course Title', 'Category', 'L-T-P', 'Cr'],
      rows: [
        ['V', 'PCC301', 'Machine Learning (Supervised & Unsupervised)', 'PCC', '3-0-2', '4'],
        ['V', 'PCC302', 'Data Warehousing & Data Mining', 'PCC', '3-0-2', '4'],
        ['V', 'PCC303', 'Big Data Analytics & Distributed Computing', 'PCC', '3-0-2', '4'],
        ['V', 'PEC301', 'Professional Elective I', 'PEC', '3-0-0', '3'],
        ['V', 'OEC301', 'Open Elective I', 'OEC', '3-0-0', '3'],
        ['V', 'PRJ301', 'Summer Internship I Evaluation', 'PROJ', '0-0-4', '2'],
        ['V', 'HMC301', 'Technical Seminar I', 'HMC', '0-0-2', '1'],
        ['VI', 'PCC304', 'Deep Learning & Neural Architectures', 'PCC', '3-0-2', '4'],
        ['VI', 'PCC305', 'Natural Language Processing', 'PCC', '3-0-2', '4'],
        ['VI', 'PCC306', 'Computer Vision & Image Analytics', 'PCC', '3-0-2', '4'],
        ['VI', 'PEC302', 'Professional Elective II', 'PEC', '3-0-0', '3'],
        ['VI', 'OEC302', 'Open Elective II', 'OEC', '3-0-0', '3'],
        ['VI', 'PRJ302', 'AI Systems Mini-Project', 'PROJ', '0-0-6', '3'],
      ],
    },
  },
  {
    pageNumber: 13,
    section: 'Section 2: Credit Matrix',
    title: 'Semester VII & Semester VIII Course Structure',
    text: `The final year focuses on production deployment (MLOps), responsible AI governance, specialized electives, interdisciplinary open electives, industry internship evaluation, and the two-phase Major Capstone Project. Semester VII totals 20 credits and Semester VIII totals 18 credits, completing the 163-credit degree.`,
    tableData: {
      caption: 'Table 2.4: Semester VII & Semester VIII Prescribed Courses (L-T-P-C)',
      headers: ['Sem', 'Code', 'Course Title', 'Category', 'L-T-P', 'Cr'],
      rows: [
        ['VII', 'PCC401', 'MLOps, DataOps & Model Deployment', 'PCC', '3-0-2', '4'],
        ['VII', 'PCC402', 'Responsible AI, Ethics & Governance', 'PCC', '2-0-0', '2'],
        ['VII', 'PEC401', 'Professional Elective III', 'PEC', '3-0-0', '3'],
        ['VII', 'PEC402', 'Professional Elective IV', 'PEC', '3-0-0', '3'],
        ['VII', 'OEC401', 'Open Elective III', 'OEC', '3-0-0', '3'],
        ['VII', 'PRJ401', 'Industry Internship II Evaluation', 'PROJ', '0-0-4', '2'],
        ['VII', 'PRJ402', 'Major Capstone Project — Phase I', 'PROJ', '0-0-6', '3'],
        ['VIII', 'PEC403', 'Professional Elective V (or MOOC)', 'PEC', '3-0-0', '3'],
        ['VIII', 'PEC404', 'Professional Elective VI (or MOOC)', 'PEC', '3-0-0', '3'],
        ['VIII', 'OEC402', 'Open Elective IV (or MOOC)', 'OEC', '3-0-0', '3'],
        ['VIII', 'OEC403', 'Open Elective V (or MOOC)', 'OEC', '3-0-0', '3'],
        ['VIII', 'PRJ403', 'Major Capstone Project — Phase II & Viva', 'PROJ', '0-0-12', '6'],
      ],
    },
  },
  {
    pageNumber: 14,
    section: 'Section 3: Year 1 Syllabi',
    title: 'BSC101 — Linear Algebra & Calculus (3-1-0, 4 Credits)',
    text: `Course Code: BSC101 | Semester: I | Credits: 4 | Prerequisites: High School Mathematics.

Course Objectives: Build rigorous geometric and algebraic intuition in matrix decompositions, vector spaces, and multivariable calculus essential for gradient-based optimization and dimensionality reduction.

Unit I — Matrices & Linear Systems (9 hrs): Elementary row operations, echelon form, rank, consistency of AX = B, LU decomposition, Cholesky factorization, Gauss-Jordan inversion.
Unit II — Vector Spaces & Orthogonality (9 hrs): Subspaces, basis, dimension, rank-nullity theorem, four fundamental subspaces, inner products, Gram-Schmidt orthogonalization, QR factorization, least-squares projection.
Unit III — Eigenvalues & Singular Value Decomposition (9 hrs): Characteristic polynomials, diagonalization, spectral theorem for symmetric matrices, positive-definite matrices, quadratic forms, Singular Value Decomposition (SVD), Moore-Penrose pseudoinverse, low-rank approximation for Principal Component Analysis (PCA).
Unit IV — Multivariable Differential Calculus (9 hrs): Partial derivatives, gradient vectors, Jacobian matrices, Hessian matrices, chain rule for computation graphs, Taylor expansion in multiple variables, directional derivatives, saddle points and local extrema.
Unit V — Integral Calculus & Vector Analysis (9 hrs): Double and triple integrals, change of variables via Jacobian determinant, Beta and Gamma functions, divergence, curl, line integrals, Green's and Stokes' theorems.

Textbooks: Gilbert Strang, "Linear Algebra and Its Applications", 5th Ed.; James Stewart, "Calculus: Early Transcendentals".`,
  },
  {
    pageNumber: 15,
    section: 'Section 3: Year 1 Syllabi',
    title: 'BSC102 — Engineering Physics & Semiconductor Optics (3-0-2, 4 Credits)',
    text: `Course Code: BSC102 | Semester: I | Credits: 4 | Lab: 2 hrs/week.

Unit I — Quantum Mechanics Foundations (9 hrs): Wave-particle duality, de Broglie hypothesis, Heisenberg uncertainty principle, Schrödinger time-independent equation, particle in a 1D infinite potential well, quantum tunneling (concept of Flash memory and STM).
Unit II — Semiconductor Physics (9 hrs): Energy bands in solids, intrinsic and extrinsic semiconductors, Fermi-Dirac distribution, drift and diffusion currents, Hall effect, p-n junction diode, MOSFET switching physics and Dennard scaling limits relevant to modern AI accelerators.
Unit III — Optoelectronics & Photonics (9 hrs): Lasers (Einstein coefficients, Nd:YAG, semiconductor lasers), optical fibers (numerical aperture, attenuation, dispersion), photodiodes, CCD and CMOS image sensor arrays powering computer vision cameras.
Unit IV — Electromagnetism & Waves (9 hrs): Maxwell's equations in differential form, Poynting vector, electromagnetic spectrum, waveguides, antenna basics for IoT sensor networks.
Unit V — Quantum Computing Primer (9 hrs): Qubits, Bloch sphere, superposition, entanglement, basic Pauli and Hadamard gates, overview of quantum supremacy limits and post-quantum relevance.

Laboratory Experiments (8 selected): Hall effect measurement, laser wavelength by diffraction grating, optical fiber numerical aperture, CMOS sensor noise characterization, Planck's constant via LEDs.`,
  },
  {
    pageNumber: 16,
    section: 'Section 3: Year 1 Syllabi',
    title: 'ESC101 — Problem Solving & Programming in C & Python (3-0-4, 5 Credits)',
    text: `Course Code: ESC101 | Semester: I | Credits: 5 | Lab: 4 hrs/week.

Course Outcomes:
CO1: Decompose engineering problems into structured flowcharts, pseudocode, and modular functions.
CO2: Write memory-safe procedural C programs using pointers, dynamic allocation, and file I/O.
CO3: Build clean Python scripts utilizing comprehensions, dictionaries, modules, and NumPy basics for numerical problem solving.

Unit I — Computational Thinking & C Basics (9 hrs): Algorithms, pseudocode, data types, operators, conditionals, loops, debugging strategies, compiler toolchain (gcc, warnings, sanitizers).
Unit II — Functions, Arrays & Recursion (9 hrs): Modular decomposition, call stack frames, 1D/2D arrays, string handling, recursion vs iteration, tower of Hanoi, binary search, insertion and merge sort.
Unit III — Pointers, Structures & File Handling in C (9 hrs): Memory layout (stack vs heap), pointer arithmetic, structs, unions, malloc/calloc/free, memory leaks, command-line arguments, binary and CSV file I/O.
Unit IV — Transition to Python Programming (9 hrs): Dynamic typing, lists, tuples, sets, dictionaries, iterators, generators, exception handling, decorators, context managers, virtual environments.
Unit V — Scientific Computing Basics (9 hrs): Introduction to NumPy ndarrays, broadcasting, vectorized matrix multiplication, plotting with Matplotlib, reading tabular data, unit testing with pytest.`,
  },
  {
    pageNumber: 17,
    section: 'Section 3: Year 1 Syllabi',
    title: 'ESC102 — Basic Electrical & Electronics Engineering (3-0-2, 4 Credits)',
    text: `Course Code: BSC/ESC102 | Semester: I | Credits: 4 | Lab: 2 hrs/week.

Unit I — DC Circuits (9 hrs): Ohm's law, Kirchhoff's voltage and current laws, nodal and mesh analysis, Thevenin and Norton equivalents, maximum power transfer theorem, transient RL/RC response.
Unit II — AC Circuits & Power Systems (9 hrs): Phasors, RMS values, impedance, resonance, single-phase and three-phase balanced loads, power factor correction, transformer principle and efficiency.
Unit III — Semiconductor Devices & Amplifiers (9 hrs): Diode rectifiers, Zener voltage regulators, BJT operating regions, MOSFET as switch and amplifier, differential amplifiers, power consumption curves for compute hardware.
Unit IV — Operational Amplifiers & Signal Conditioning (9 hrs): Ideal op-amp assumptions, inverting/non-inverting configurations, summing amplifier, integrator/differentiator, active low-pass/high-pass filters, instrumentation amplifiers for biomedical and acoustic sensor acquisition.
Unit V — Sensors, ADCs & Edge Power Budgets (9 hrs): Analog-to-digital conversion (Nyquist-Shannon sampling theorem, quantization noise, SAR vs sigma-delta ADCs), temperature/IMU/pressure sensors, lithium battery management, thermal design power (TDP) in edge AI devices.`,
  },
  {
    pageNumber: 18,
    section: 'Section 3: Year 1 Syllabi',
    title: 'BSC103 — Probability, Statistics & Random Processes (3-1-0, 4 Credits)',
    text: `Course Code: BSC103 | Semester: II | Credits: 4 | Prerequisite: BSC101.

Course Objective: Provide the mathematical core of statistical learning, uncertainty quantification, Bayesian reasoning, and hypothesis testing.

Unit I — Probability Axioms & Conditional Models (9 hrs): Sample spaces, Kolmogorov axioms, independence, law of total probability, Bayes' theorem, prior/posterior odds, naive Bayes illustration, paradoxes (Simpson's, Monty Hall, base-rate fallacy).
Unit II — Discrete & Continuous Random Variables (9 hrs): PMF, PDF, CDF, expectation, variance, covariance, moment generating functions, Bernoulli, Binomial, Poisson, Geometric, Uniform, Exponential, Gaussian (Normal), Gamma, Beta, and Dirichlet distributions.
Unit III — Joint Distributions & Limit Theorems (9 hrs): Marginal and conditional distributions, correlation vs causation, transformations of random variables, Markov and Chebyshev inequalities, Weak and Strong Laws of Large Numbers, Central Limit Theorem (CLT).
Unit IV — Parameter Estimation & Hypothesis Testing (9 hrs): Method of moments, Maximum Likelihood Estimation (MLE), Maximum A Posteriori (MAP), bias-variance trade-off, Cramér-Rao bound, confidence intervals, p-values, Type I/II errors, z-test, Student's t-test, chi-square test, ANOVA, Bonferroni and Benjamini-Hochberg false discovery control.
Unit V — Random Processes & Markov Chains (9 hrs): Discrete-time Markov chains, transition matrices, irreducibility, stationary distributions, ergodic theorem, Poisson processes, introduction to Brownian motion and Gaussian processes.

Textbooks: Sheldon Ross, "A First Course in Probability"; Larry Wasserman, "All of Statistics".`,
  },
  {
    pageNumber: 19,
    section: 'Section 3: Year 1 Syllabi',
    title: 'BSC104 — Discrete Mathematics & Graph Theory (3-1-0, 4 Credits)',
    text: `Course Code: BSC104 | Semester: II | Credits: 4.

Unit I — Propositional & First-Order Logic (9 hrs): Logical connectives, tautologies, normal forms (CNF/DNF), rules of inference, predicates, quantifiers, resolution refutation principle, direct/indirect/contradiction proofs, mathematical induction and strong induction.
Unit II — Sets, Relations & Algebraic Structures (9 hrs): Power sets, Cartesian products, equivalence relations, partial orderings (posets), Hasse diagrams, lattices, Boolean algebra, groups, rings, fields, finite fields GF(2^n) used in cryptography and error-correcting codes.
Unit III — Combinatorics & Recurrence Relations (9 hrs): Pigeonhole principle, permutations, combinations, inclusion-exclusion, generating functions, homogeneous and non-homogeneous linear recurrence relations, Master theorem intuition.
Unit IV — Graph Theory Fundamentals (9 hrs): Simple, directed, weighted, and bipartite graphs; adjacency/incidence representations; degree sequences; Eulerian and Hamiltonian paths; graph isomorphism; planar graphs and Euler's formula; graph coloring and chromatic polynomials.
Unit V — Trees, Flows & Spectral Concepts (9 hrs): Spanning trees, Prüfer codes, rooted trees, network flow basics, bipartite matching (Hall's marriage theorem), graph Laplacian matrix and spectral connectivity motivating Graph Neural Networks (GNNs).

Textbooks: Kenneth H. Rosen, "Discrete Mathematics and Its Applications"; Douglas B. West, "Introduction to Graph Theory".`,
  },
  {
    pageNumber: 20,
    section: 'Section 3: Year 1 Syllabi',
    title: 'ESC103 — Engineering Graphics, CAD & Digital Fabrication (1-0-4, 3 Credits)',
    text: `Course Code: ESC103 | Semester: II | Credits: 3 | Lab: 4 hrs/week.

Unit I — Orthographic & Isometric Projection (6 hrs): Standards (BIS/ISO), first-angle and third-angle projection, orthographic views of solids, sectional views, isometric conversion for physical enclosure prototyping.
Unit II — Parametric 3D CAD Modeling (6 hrs): Sketch constraints, extrude/revolve/sweep/loft features, assembly mating, tolerance stack-up, bill of materials export (STL/STEP formats) using FreeCAD/Fusion 360.
Unit III — PCB Layout & Enclosure Design (6 hrs): Designing compact enclosures for Raspberry Pi, Jetson Orin Nano, or microcontroller sensor nodes; mounting bosses, ventilation slots, EMI clearance.
Unit IV — Rapid Prototyping & Digital Fabrication (6 hrs): FDM/SLA 3D printing slicing parameters, infill patterns, laser cutting kerf compensation, safety protocols, workshop measurement tools (vernier caliper, micrometer).
Mini-Project: Design, fabricate, and document a sensor-node housing with cable strain relief and heat dissipation vents.`,
  },
  {
    pageNumber: 21,
    section: 'Section 3: Year 1 Syllabi',
    title: 'HMC101, HMC102 & MC102 — Communication, Values & Environment',
    text: `HMC101 — Technical Communication & Academic Writing (Semester I, 2-0-2, 3 Credits):
Active listening, technical report structure, IEEE/APA citation hygiene, plagiarism ethics, writing problem statements, abstract synthesis, data-chart storytelling, poster presentations, group discussions, and mock technical interviews.

HMC102 — Universal Human Values II: Understanding Harmony (Semester II, 3-0-0, 3 Credits):
Self-exploration and natural acceptance, harmony between 'I' and body, trust and respect in human relationships, justice in society, interconnectedness in nature and recyclability, holistic engineering ethics and sustainable technology design.

MC102 — Environmental Sciences & Sustainability (Semester II, Audit, Non-Credit):
Ecosystems and biodiversity, renewable energy systems, air/water pollution monitoring sensors, e-waste lifecycle of GPUs and lithium batteries, carbon footprint of large-scale cloud data centers vs energy-efficient on-device inference, climate data portals, Environmental Impact Assessment (EIA).`,
  },
  {
    pageNumber: 22,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC201 — Data Structures & Algorithms (3-0-4, 5 Credits)',
    text: `Course Code: PCC201 | Semester: III | Credits: 5 | Prerequisite: ESC101.

Course Objective: Design memory-efficient and asymptotically optimal linear, hierarchical, hash-based, and graph data structures powering indexing engines, retrieval pipelines, and operating systems.

Unit I — Asymptotic Analysis & Linear Structures (9 hrs): Big-O, Omega, Theta notations, amortized analysis (dynamic array doubling), singly/doubly/circular linked lists, stacks, queues, deques, monotonic stacks, expression evaluation.
Unit II — Trees & Balanced Search Structures (9 hrs): Binary trees, traversals (recursive and iterative), Binary Search Trees (BST), AVL rotations, Red-Black trees, B-Trees and B+ Trees (database indexing), segment trees, Fenwick (BIT) trees, tries and compressed radix trees.
Unit III — Priority Queues & Hashing (9 hrs): Binary heaps, heapify in O(n), binomial/pairing heap concepts, hash functions, collision resolution (chaining, linear/quadratic probing, double hashing), Robin Hood hashing, Bloom filters and Count-Min Sketch for streaming data.
Unit IV — Graph Algorithms (9 hrs): BFS, DFS, topological sort, strongly connected components (Tarjan/Kosaraju), Dijkstra, Bellman-Ford, Floyd-Warshall, Prim and Kruskal MST with Disjoint Set Union (path compression + union by rank).
Unit V — Sorting, Searching & Retrieval Structures (9 hrs): Quick sort (randomized pivot), merge sort, radix sort, order statistics (quickselect), inverted index construction, k-d trees and overview of approximate nearest neighbor (HNSW) search.

Textbooks: Cormen, Leiserson, Rivest, Stein (CLRS), "Introduction to Algorithms", 4th Ed.`,
  },
  {
    pageNumber: 23,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC202 — Object-Oriented Design in Java & Python (3-0-2, 4 Credits)',
    text: `Course Code: PCC202 | Semester: III | Credits: 4 | Lab: 2 hrs/week.

Unit I — Core OOP Principles (9 hrs): Encapsulation, abstraction, inheritance, polymorphism, composition over inheritance, interfaces vs abstract classes, immutability, equality and hashing contracts.
Unit II — SOLID Principles & Clean Architecture (9 hrs): Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion; cohesion vs coupling; UML class and sequence diagrams; refactoring code smells.
Unit III — Essential Design Patterns (9 hrs): Creational (Factory, Builder, Singleton caveats), Structural (Adapter, Decorator, Facade, Proxy), Behavioral (Strategy, Observer, Command, Iterator, Pipeline) demonstrated in ML preprocessing pipelines.
Unit IV — Generic Programming, Concurrency & Testing (9 hrs): Java generics/type hints in Python (mypy), threads, race conditions, locks, producer-consumer queues, executor pools, async/await, unit testing, mocks, code coverage.
Unit V — Packaging, Version Control & Documentation (9 hrs): Git branching workflows, semantic versioning, Python pyproject.toml packaging, docstrings, automated CI linting, open-source license compliance (MIT, Apache 2.0, GPL).`,
  },
  {
    pageNumber: 24,
    section: 'Section 4: Year 2 Syllabi',
    title: 'PCC203 — Computer Organization & Architecture (3-1-0, 4 Credits)',
    text: `Course Code: PCC203 | Semester: III | Credits: 4 | Prerequisite: ESC104.

Unit I — Instruction Set Architecture & Arithmetic (9 hrs): RISC-V / MIPS ISA overview, addressing modes, procedure calling conventions, IEEE-754 floating point (FP32, FP16, BF16, FP8, INT8 quantization representations crucial for on-device LLMs), Booth's multiplication, carry-lookahead adders.
Unit II — Processor Datapath & Pipelining (9 hrs): Single-cycle vs multi-cycle datapaths, 5-stage pipeline (IF, ID, EX, MEM, WB), structural/data/control hazards, forwarding, branch prediction, superscalar out-of-order execution concepts.
Unit III — Memory Hierarchy & Cache Performance (9 hrs): Locality of reference, direct-mapped and set-associative caches, cache coherence (MESI), TLB, virtual memory, roofline performance model (arithmetic intensity vs memory bandwidth bottleneck in LLM decoding).
Unit IV — Parallel Architectures, GPUs & NPUs (9 hrs): SIMD/vector extensions (AVX-512, ARM NEON), SIMT GPU streaming multiprocessors, warp divergence, Tensor Cores, systolic arrays (TPU architecture), Unified Memory in mobile/edge SoCs for WebGPU inference.
Unit V — I/O Subsystems & Storage (9 hrs): DMA, interrupts, PCIe lanes, NVMe SSD throughput, memory-mapped files (mmap) for fast model weight loading.

Textbooks: Patterson & Hennessy, "Computer Organization and Design: RISC-V Edition".`,
  },
];

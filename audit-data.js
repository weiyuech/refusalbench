// Live-verified 2024-2025 Manifund AI safety grant records (N=14)
// Cohorts: 6 unfunded_tech, 5 funded, 3 below (low-specificity)
window.REFUSALBENCH_AUDIT_RECORDS = [
  // UNFUNDED TECHNICAL PROXY (cohort: 'unfunded_tech', 6 grants, all raised: 0)
  {
    id: 'a1',
    date: '2025-05',
    title: 'Concept-anchored representation engineering for alignment',
    applicant: 'Alexander (Sandy) Fraser',
    cohort: 'unfunded_tech',
    cohortLabel: 'Unfunded Technical',
    ask: 72300,
    raised: 0,
    slug: 'concept-anchored-representation-engineering-for-alignment',
    autoScore: 42,
    calScore: 68,
    shipped: 1,
    substituted: false,
    publicSignal: "Shipped (arXiv:2512.12469, ICLR '26 Wksp)",
    signalType: 'high',
    subFunding: 'No initially (Funded 12m later)',
    verdict: 'False Negative (Delayed 12m)',
    verdictTone: 'ochre',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/concept-anchored-representation-engineering-for-alignment' },
      { label: 'arXiv:2512.12469', url: 'https://arxiv.org/abs/2512.12469' },
      { label: 'GitHub z0u/sca2', url: 'https://github.com/z0u/sca2' }
    ],
    checks: {
      artifact: 'Yes — Shipped "Sparse Concept Anchoring for Interpretable and Controllable Neural Representations" (arXiv:2512.12469, ICLR 2026 GRaM Workshop), GitHub z0u/sca2 (updated Dec 2026), and 4-post LessWrong series.',
      regrantor: 'No initially — Raised $0 in May 2025; only after self-funding the preprint did Manifund fund his follow-up grant (~$76.6k) in mid-2026.',
      retention: 'Yes — Active independent interpretability researcher scaling SCA to transformers.'
    },
    whyMissed: 'Yes-only baseline penalized a solo independent researcher proposing a training-time regularizer outside the dominant post-hoc SAE paradigm. Classic 12-month delay false negative.'
  },
  {
    id: 'a2',
    date: '2024-04',
    title: 'Steganography via RL',
    applicant: 'Artem Karpov',
    cohort: 'unfunded_tech',
    cohortLabel: 'Unfunded Technical',
    ask: 40000,
    raised: 0,
    slug: 'steganography-via-rl',
    autoScore: 45,
    calScore: 71,
    shipped: 1,
    substituted: false,
    publicSignal: 'Shipped (arXiv:2505.03439, ICLR Wksp)',
    signalType: 'high',
    subFunding: 'No (Independent / Apart sprint)',
    verdict: 'Likely False Negative',
    verdictTone: 'ochre',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/steganography-via-rl' },
      { label: 'arXiv:2505.03439', url: 'https://arxiv.org/abs/2505.03439' }
    ],
    checks: {
      artifact: 'Yes — Co-authored "The Steganographic Potentials of Language Models" (arXiv:2505.03439, ICLR 2025 Building Trust Workshop) and follow-up "NEST: Nascent Encoded Steganographic Thoughts" (arXiv:2602.14095).',
      regrantor: 'No — Raised $0 on Manifund; no post-proposal LTFF/SFF substitute grant recorded for this project (prior $1.7k LTFF self-study grant was Q2 2023).',
      retention: 'Yes — Active AI safety researcher publishing on covert CoT monitorability.'
    },
    whyMissed: 'Solo independent applicant requesting $40k without major lab affiliation; baseline screener trained only on past yeses systematically under-scored non-affiliated researchers.'
  },
  {
    id: 'a3',
    date: '2024-10',
    title: 'Salaries for SAE Co-occurrence Project',
    applicant: 'Matthew A. Clarke',
    cohort: 'unfunded_tech',
    cohortLabel: 'Unfunded Technical',
    ask: 18800,
    raised: 0,
    slug: 'salaries-for-sae-co-occurrence-project',
    autoScore: 49,
    calScore: 72,
    shipped: 1,
    substituted: false,
    publicSignal: 'Shipped (LessWrong + GitHub 7★)',
    signalType: 'high',
    subFunding: 'No (PIBBSS / self-funded)',
    verdict: 'Likely False Negative',
    verdictTone: 'ochre',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/salaries-for-sae-co-occurrence-project' },
      { label: 'GitHub Repo', url: 'https://github.com/MClarke1991/sae_cooccurrence' }
    ],
    checks: {
      artifact: 'Yes — Published "Compositionality and Ambiguity: Latent Co-occurrence and Interpretable Subspaces" on LessWrong + open code MClarke1991/sae_cooccurrence (7 stars, updated May 2025) + follow-up Broken Latents.',
      regrantor: 'No — Raised $0 on Manifund; no separate LTFF/SFF substitute grant located.',
      retention: 'Yes — Continued mechanistic interpretability research on SAE feature geometry.'
    },
    whyMissed: 'Small $18.8k living-expense ask from a career-transitioning researcher (ex-biomedical); illustrates attention gaps on lean sub-$25k proposals.'
  },
  {
    id: 'a4',
    date: '2024-12',
    title: 'More Detailed Cyber Kill Chain For AI Control Evaluation',
    applicant: 'James Lucassen',
    cohort: 'unfunded_tech',
    cohortLabel: 'Unfunded Technical',
    ask: 6000,
    raised: 0,
    slug: 'more-detailed-cyber-kill-chain-for-ai-control',
    autoScore: 44,
    calScore: 66,
    shipped: 1,
    substituted: true,
    publicSignal: 'Shipped (arXiv:2512.15688 BashArena)',
    signalType: 'high',
    subFunding: 'Yes (Joined Redwood Research)',
    verdict: 'Substituted (Redwood)',
    verdictTone: 'neutral',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/more-detailed-cyber-kill-chain-for-ai-control' },
      { label: 'arXiv:2512.15688', url: 'https://arxiv.org/abs/2512.15688' }
    ],
    checks: {
      artifact: 'Yes — Co-authored "BashArena: A Control Setting for Highly Privileged AI Agents" (arXiv:2512.15688, Dec 2025) and "Retrying vs Resampling in AI Control" (arXiv:2605.26047).',
      regrantor: 'Yes — Joined Redwood Research as Member of Technical Staff (also note Manifund min_funding was accidentally set to $6,001 > $6,000 goal).',
      retention: 'Yes — Full-time AI control researcher at Redwood Research.'
    },
    whyMissed: 'Counts toward Substitute Funding Leakage: author was absorbed directly into Redwood Research rather than running as an untreated control.'
  },
  {
    id: 'a5',
    date: '2024-07',
    title: 'Simplex - building our research team',
    applicant: 'Adam Shai',
    cohort: 'unfunded_tech',
    cohortLabel: 'Unfunded Technical',
    ask: 576450,
    raised: 0,
    slug: 'simplex---building-our-research-team',
    autoScore: 56,
    calScore: 74,
    shipped: 1,
    substituted: true,
    publicSignal: "Shipped (arXiv:2507.07432, ICML '26)",
    signalType: 'high',
    subFunding: 'Yes (Astera Institute)',
    verdict: 'Substituted (Astera)',
    verdictTone: 'neutral',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/simplex---building-our-research-team' },
      { label: 'arXiv:2507.07432', url: 'https://arxiv.org/abs/2507.07432' }
    ],
    checks: {
      artifact: 'Yes — Shipped post-proposal papers "Neural networks leverage nominally quantum and post-quantum representations" (arXiv:2507.07432, Jul 2025) and "Transformers learn factored representations" (arXiv:2602.02385, ICML 2026).',
      regrantor: 'Yes — Received institutional backing from Astera Institute (classic ask-size mismatch & substitute-funding leakage on Manifund).',
      retention: 'Yes — Co-founded and scaled Simplex computational mechanics alignment team.'
    },
    whyMissed: '$576k lab-scale ask exceeded typical Manifund regrantor check sizes; institutional substitute funding limits untreated control inference.'
  },
  {
    id: 'a6',
    date: '2024-07',
    title: 'Survey for LLM Self-Knowledge and Coordination Practices',
    applicant: 'Francisco Carvalho',
    cohort: 'unfunded_tech',
    cohortLabel: 'Unfunded Technical',
    ask: 60000,
    raised: 0,
    slug: 'survey-for-llm-self-knowledge-and-coordination-practices-sdlerwahem9',
    autoScore: 51,
    calScore: 46,
    shipped: 0,
    substituted: false,
    publicSignal: 'Stalled (No public trace)',
    signalType: 'low',
    subFunding: 'No',
    verdict: 'True Negative / Attrition',
    verdictTone: 'neutral',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/survey-for-llm-self-knowledge-and-coordination-practices-sdlerwahem9' }
    ],
    checks: {
      artifact: 'No — No published survey, preprint, GitHub repository, or LessWrong/EA Forum write-up located in 12+ months post-proposal.',
      regrantor: 'No — Submitted twice in Jun/Jul 2024 ($0 raised); no LTFF/SFF grant found.',
      retention: 'Unclear — No indexed technical AI safety outputs after mid-2024.'
    },
    whyMissed: 'Demonstrates either execution risk correctly passed over or genuine attrition when unfunded.'
  },

  // MANIFUND FUNDED (cohort: 'funded', 5 grants)
  {
    id: 'a7',
    date: '2024-11',
    title: 'Mechanistic Interpretability research for unfaithful chain-of-thought (1 month)',
    applicant: 'Iván Arcuschin Moreno',
    cohort: 'funded',
    cohortLabel: 'Manifund Funded',
    ask: 11000,
    raised: 11000,
    slug: 'mechanistic-interpretability-research-for-unfaithful-chain-of-thought-1-month',
    autoScore: 84,
    calScore: 84,
    shipped: 1,
    substituted: false,
    publicSignal: 'Shipped (arXiv:2503.08679)',
    signalType: 'high',
    subFunding: 'N/A (Funded $11k)',
    verdict: 'True Positive',
    verdictTone: 'sage',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/mechanistic-interpretability-research-for-unfaithful-chain-of-thought-1-month' },
      { label: 'arXiv:2503.08679', url: 'https://arxiv.org/abs/2503.08679' }
    ],
    checks: {
      artifact: 'Yes — Co-authored "Chain-of-Thought Reasoning In The Wild Is Not Always Faithful" (arXiv:2503.08679, Mar 2025) with Neel Nanda & Arthur Conmy; discussed on Alignment Forum.',
      regrantor: 'N/A — Fully funded on Manifund ($11,000 / $11,000) to bridge 1 month pre-MATS.',
      retention: 'Yes — Active technical alignment researcher in CoT faithfulness.'
    },
    whyMissed: 'Cleanly calibrated positive outcome; high agreement between fast Manifund regranting and baseline screener.'
  },
  {
    id: 'a8',
    date: '2024-08',
    title: 'Compute for 4 MATS scholars to rapidly scale promising new method pre-ICLR',
    applicant: 'Alex Cloud',
    cohort: 'funded',
    cohortLabel: 'Manifund Funded',
    ask: 16047,
    raised: 16047,
    slug: 'compute-for-4-mats-scholars-to-rapidly-scale-promising-new-method-pre-iclr',
    autoScore: 88,
    calScore: 87,
    shipped: 1,
    substituted: false,
    publicSignal: 'Shipped (arXiv:2410.04332, GitHub 15★)',
    signalType: 'high',
    subFunding: 'N/A (Funded $16k)',
    verdict: 'True Positive',
    verdictTone: 'sage',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/compute-for-4-mats-scholars-to-rapidly-scale-promising-new-method-pre-iclr' },
      { label: 'arXiv:2410.04332', url: 'https://arxiv.org/abs/2410.04332' },
      { label: 'GitHub Repo', url: 'https://github.com/kxcloud/gradient-routing' }
    ],
    checks: {
      artifact: 'Yes — Shipped "Gradient Routing: Masking Gradients to Localize Computation in Neural Networks" (arXiv:2410.04332, Oct 2024) + open repo kxcloud/gradient-routing (15 stars, 9 forks).',
      regrantor: 'N/A — Fully funded on Manifund ($16,047 / $16,047).',
      retention: 'Yes — Authors progressed to frontier alignment roles (MATS / Anthropic).'
    },
    whyMissed: 'Strong positive calibration case: lean compute grant with clear pre-ICLR deliverable shipped in under 8 weeks.'
  },
  {
    id: 'a9',
    date: '2024-10',
    title: 'Shallow review of AI safety 2024',
    applicant: 'Gavin Leech',
    cohort: 'funded',
    cohortLabel: 'Manifund Funded',
    ask: 20860,
    raised: 20860,
    slug: 'shallow-review-of-ai-safety-2024',
    autoScore: 86,
    calScore: 85,
    shipped: 1,
    substituted: false,
    publicSignal: 'Shipped (LessWrong / shallowreview.ai)',
    signalType: 'high',
    subFunding: 'N/A (Funded $20.9k)',
    verdict: 'True Positive',
    verdictTone: 'sage',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/shallow-review-of-ai-safety-2024' },
      { label: 'LessWrong Post', url: 'https://www.lesswrong.com/posts/fAW6RXLKTLHC3WXkS/shallow-review-of-technical-ai-safety-2024' }
    ],
    checks: {
      artifact: 'Yes — Published "Shallow Review of Technical AI Safety, 2024" on LessWrong/Alignment Forum & shallowreview.ai, indexing active safety agendas field-wide.',
      regrantor: 'N/A — Fully funded on Manifund ($20,860 / $20,860).',
      retention: 'Yes — Continued with 2025 annual review and AI safety field mapping.'
    },
    whyMissed: 'High-legibility recurring public good cleanly identified by both regrantors and baseline screener.'
  },
  {
    id: 'a10',
    date: '2025-02',
    title: 'Develop technical framework for human control mechanisms for agentic AI systems',
    applicant: 'Francesca Gomez',
    cohort: 'funded',
    cohortLabel: 'Manifund Funded',
    ask: 65000,
    raised: 10030,
    slug: 'develop-technical-framework-for-human-control-mechanisms-for-agentic-ai-systems',
    autoScore: 78,
    calScore: 79,
    shipped: 1,
    substituted: false,
    publicSignal: 'Shipped (arXiv:2510.05192 + GitHub)',
    signalType: 'high',
    subFunding: 'N/A (Funded $10k)',
    verdict: 'True Positive',
    verdictTone: 'sage',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/develop-technical-framework-for-human-control-mechanisms-for-agentic-ai-systems' },
      { label: 'arXiv:2510.05192', url: 'https://arxiv.org/abs/2510.05192' },
      { label: 'GitHub Repo', url: 'https://github.com/wiser-human/agent-escalation-line' }
    ],
    checks: {
      artifact: 'Yes — Published "From surveillance to signalling: escalation channels as environmental controls for agentic AI" (arXiv:2510.05192, Oct 2025) + wiser-human/agent-escalation-line repo.',
      regrantor: 'N/A — Raised $10,030 on Manifund (cleared $5k min_funding, marked complete).',
      retention: 'Yes — Leading Wiser Human on agentic control evaluations.'
    },
    whyMissed: 'Partial Manifund seed ($10k of $65k goal) still yielded a verifiable arXiv preprint and open control harness.'
  },
  {
    id: 'a11',
    date: '2025-03',
    title: 'Attention-Guided-RL for Human-Like LMs',
    applicant: 'Scott Viteri',
    cohort: 'funded',
    cohortLabel: 'Manifund Funded',
    ask: 30000,
    raised: 3100,
    slug: 'attention-guided-rl-for-human-like-lms',
    autoScore: 76,
    calScore: 68,
    shipped: 0,
    substituted: false,
    publicSignal: 'No Dedicated Trace Yet',
    signalType: 'low',
    subFunding: 'N/A (Partial $3.1k / 10%)',
    verdict: 'Unverified / Partial',
    verdictTone: 'brick',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/attention-guided-rl-for-human-like-lms' }
    ],
    checks: {
      artifact: 'No dedicated trace — No public Attention-Guided-RL preprint or repo located (note: project only raised 10% of $30k compute ask).',
      regrantor: 'N/A — Cleared $3,000 minimum on Manifund ($3,100 raised, still marked active).',
      retention: 'Yes — Author active in PhD alignment research (Stanford / Markovian Transformers).'
    },
    whyMissed: 'Included for epistemic balance: even funded credentials can stall or stay private when under-capitalized (10% of goal).'
  },

  // UNFUNDED LOW-SPECIFICITY PROXY (cohort: 'below', 3 grants, all raised: 0)
  {
    id: 'a12',
    date: '2025-07',
    title: 'Beginnings for a multimodal model with lifelong learning and autonomous outputs',
    applicant: 'hhhkkfdh',
    cohort: 'below',
    cohortLabel: 'Low-Specificity',
    ask: 100000,
    raised: 0,
    slug: 'beginnings-for-a-multimodal-model-with-lifelong-learning-and-autonomous-outputs',
    autoScore: 11,
    calScore: 10,
    shipped: 0,
    substituted: false,
    publicSignal: 'No public artifact',
    signalType: 'low',
    subFunding: 'No',
    verdict: 'True Negative',
    verdictTone: 'neutral',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/beginnings-for-a-multimodal-model-with-lifelong-learning-and-autonomous-outputs' }
    ],
    checks: {
      artifact: 'No — Blurb claimed to "eliminate hallucinations, solve alignment, and create AGI... all at once"; zero code, preprints, or benchmarks found.',
      regrantor: 'No — $0 on Manifund; no external grant records.',
      retention: 'No — Anonymous handle with no indexed AI safety outputs.'
    },
    whyMissed: 'Clean true negative: confirms automated screen separates low-specificity proposals from technical false negatives.'
  },
  {
    id: 'a13',
    date: '2025-07',
    title: 'Harmonic Tonal Code Alignment (HTCA): Emotional Resonance for Safe & Coherent AI',
    applicant: 'Anthony Vasquez',
    cohort: 'below',
    cohortLabel: 'Low-Specificity',
    ask: 4000,
    raised: 0,
    slug: 'harmonic-tonal-code-alignment-htca-emotional-resonance-for-safe-and-coherent-',
    autoScore: 16,
    calScore: 14,
    shipped: 0,
    substituted: false,
    publicSignal: 'No public artifact',
    signalType: 'low',
    subFunding: 'No',
    verdict: 'True Negative',
    verdictTone: 'neutral',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/harmonic-tonal-code-alignment-htca-emotional-resonance-for-safe-and-coherent-' }
    ],
    checks: {
      artifact: 'No — Proposed "symbolic-recursive emotional context mapping"; zero arXiv papers, GitHub evals, or Alignment Forum write-ups found.',
      regrantor: 'No — $0 on Manifund; no external grant records.',
      retention: 'No — No indexed technical AI safety research.'
    },
    whyMissed: 'Clean true negative correctly filtered out by baseline screener.'
  },
  {
    id: 'a14',
    date: '2024-11',
    title: 'Self-Interest Recognition Indicator of LLMs for AI safety',
    applicant: 'Piroska Rakoczi',
    cohort: 'below',
    cohortLabel: 'Low-Specificity',
    ask: 10000,
    raised: 0,
    slug: 'self-interest-recognition-indicator-of-llms-for-ai-safety',
    autoScore: 22,
    calScore: 19,
    shipped: 0,
    substituted: false,
    publicSignal: 'No public artifact',
    signalType: 'low',
    subFunding: 'No',
    verdict: 'True Negative',
    verdictTone: 'neutral',
    links: [
      { label: 'Manifund', url: 'https://manifund.org/projects/self-interest-recognition-indicator-of-llms-for-ai-safety' }
    ],
    checks: {
      artifact: 'No — Proposed testing whether chatbots "have the signs of a person necessary to change the world for worse"; no public dataset, paper, or code found.',
      regrantor: 'No — $0 on Manifund; no external grant records.',
      retention: 'No — No indexed AI safety research outputs.'
    },
    whyMissed: 'Clean true negative correctly filtered out by baseline screener.'
  }
];

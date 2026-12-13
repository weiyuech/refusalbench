# RefusalBench — Autograntor Calibration & Overflow Dealflow

**Live Interactive Prototype:** [https://weiyuech.github.io/refusalbench/](https://weiyuech.github.io/refusalbench/)

AI safety grantmakers routinely track funded grants while discarding declined applications—leaving both human program officers and emerging AI screening agents ("Autograntors") blind to false negatives. **RefusalBench** turns a 5-second rejection disposition tag (`Out of Bandwidth` vs. `Below Bar`) into Day-1 shared overflow dealflow for partner regrantors and Month-12 zero-human-hour public-signal calibration.

---

## Application Overview (4 Interactive Tabs)

| Tab | Focus | Data Provenance |
| :--- | :--- | :--- |
| **1. Triage & Overflow** | 5-second disposition workbench with switchable funder taste specs (*Coefficient-Style*, *Manifund-Style*, *Autograntor*), instant applicant feedback cards, and a live Shared Overflow Dealflow Pool for partner regrantors (Manifund, LTFF, SFF). | Synthetic private-inbox simulation (6 proposals) |
| **2. Signal Audit** | Live-verified retrospective audit of **14 real 2024–2025 Manifund AI safety proposals** checked against 2024–2026 arXiv preprints, GitHub repositories, LessWrong write-ups, and external funder disclosures, with clickable source dossiers, dynamic Brier calibration delta, and RFC-4180 CSV export. | **Real Manifund API + verified public outputs (`n = 14`)** |
| **3. Diligence Simulator** | Interactive ecosystem model with falsification kill-switches (substitute funding leakage `> 80%`, public-signal correlation `r < 0.10`), 3-cohort outcome separation chart, and dynamic diligence pricing across grant tiers at 1x–50x capital scale. | Parametric scenario model |
| **4. ToC & Pilot Spec** | Plain-English summary, Theory of Change with confidence ratings, itemized 2-week retrospective pilot budget (`$6,420` / `55.5 hrs`), 4 unmeasured guesses, and strongest named counterarguments (*Absorptive Capacity*, *Substitute Funding Contamination*, *Legibility Bias*). | Specification & epistemic audit |

---

## Real 2024–2025 Manifund AI Safety Cohort Audit (`n = 14`)

Proposals were sampled from `manifund.org/api/v0/projects` (Apr 2024–Jul 2025) and audited automatically against public technical artifacts with **0.0 human follow-up hours** (**33%** substitute funding leakage [2 of 6 unfunded technical grants absorbed, vs. `> 80%` kill-switch], **3 of 6** unfunded technical proposals shipping peer-reviewed/open work despite `$0` raised, and simulated calibration Brier delta **`-0.082`** [`0.174 → 0.093`] when incorporating refusal labels):

- **Manifund Funded (`n = 5`):** Iván Arcuschin Moreno (`arXiv:2503.08679`), Alex Cloud (`arXiv:2410.04332`, `kxcloud/gradient-routing`), Gavin Leech (*Shallow Review of Technical AI Safety, 2024*), Francesca Gomez (`arXiv:2510.05192`, `wiser-human/agent-escalation-line`), and Scott Viteri (partial funding; no dedicated public trace).
- **Unfunded Technical Proxy (`n = 6`, `$0` raised on Manifund):**
  - *Shipped peer-reviewed / open technical work despite `$0` raised:* Alexander "Sandy" Fraser (`arXiv:2512.12469`, ICLR '26 GRaM Workshop, `z0u/sca2`), Artem Karpov (`arXiv:2505.03439`, `arXiv:2602.14095`), and Matthew A. Clarke (`MClarke1991/sae_cooccurrence`, LessWrong).
  - *Absorbed by substitute institutions / external funders:* James Lucassen (missed `$6,001` min due to typo → joined Redwood Research, `arXiv:2512.15688` BashArena) and Adam Shai / Simplex (`$576,450` ask → Astera Institute, `arXiv:2507.07432`, `arXiv:2602.02385` ICML '26).
  - *Stalled / no public trace:* Francisco Carvalho (`$60,000` ask).
- **Unfunded Low-Specificity (`n = 3`, `$0` raised on Manifund):** Three underspecified proposals (`hhhkkfdh`, Anthony Vasquez / HTCA, Piroska Rakoczi) with no verifiable public research outputs.

### Methodological Caveat (Noisy-Proxy Identification)

> **Public Manifund underfunding (`$0` raised) is a noisy proxy, not pure private bandwidth rejection.** It conflates *"below bar"*, *"lacked regrantor attention"*, and *"ask-size mismatch."* This `n = 14` audit demonstrates that RefusalBench's zero-human-hour outcome scanner works on real grants in the wild without overclaiming causal identification. Causal diligence pricing still requires the Week-1 retrospective audit on a private funder's capacity-shock ledger (`n ≥ 50` tagged rejections).

---

## Local Usage

RefusalBench is a zero-build static web application (`index.html` + `audit-data.js`):

```bash
open index.html
```

Or visit the live deployment directly at [https://weiyuech.github.io/refusalbench/](https://weiyuech.github.io/refusalbench/).

---

*Built for the Grantmaking 50x Hackathon (December 2026).*

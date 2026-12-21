---
{
  "title": "7 questions to ask an AML transaction-screening vendor before you integrate it",
  "description": "A buyer's checklist for sanctions and PEP name-screening vendors: false-positive rates, list coverage, tuning and the audit trail regulators expect.",
  "date": "2026-12-21",
  "sector": "Regtech",
  "kind": "listicle",
  "answer": "Before you integrate an AML or sanctions transaction-screening vendor, ask it to show you: which lists it screens against and how often they update, how its name-matching algorithm handles fuzzy matches, what its real false-positive and false-negative rates look like on your own customer data, who can change its tuning and whether that change is logged, how alerts are documented for an auditor, and what independent testing or validation the tool itself has been through. A vendor that cannot answer these in writing, rather than with a demo, is not ready for a regulated firm to rely on.",
  "faq": [
    { "q": "Is there a regulator-recommended name-matching threshold for sanctions screening?", "a": "No. OFAC, for example, explicitly declines to set one for its own free search tool and says users must set their own match threshold based on their internal risk assessment and compliance practices." },
    { "q": "What causes most false positives in name screening?", "a": "Incomplete or inaccurate customer data, overly strict matching that flags minor name similarities without context, generic thresholds that ignore jurisdiction or customer segment, and screening data or rules that are not periodically reviewed." },
    { "q": "Does a vendor's own independent testing satisfy a bank's BSA/AML independent-testing requirement?", "a": "Not on its own. US examiners treat independent testing as one of the required pillars of a bank's own compliance programme; a vendor's internal QA is useful evidence, but the buyer still needs its own independent validation of how the tool performs on its data." },
    { "q": "How often should sanctions lists be updated?", "a": "Expect near-continuous updates. OFAC's own tool says it is updated frequently and always reflects the latest SDN and Consolidated list versions; the EU's financial-sanctions consolidated list is updated by the European Commission's DG FISMA whenever a new sanctions act is adopted, not on a fixed calendar." }
  ],
  "sources": [
    { "title": "OFAC FAQ 892: Sanctions List Search tool upgrade and testing", "url": "https://ofac.treasury.gov/faqs/892" },
    { "title": "OFAC FAQ 250: match threshold is the user's own determination", "url": "https://ofac.treasury.gov/faqs/250" },
    { "title": "FFIEC BSA/AML Examination Manual: Assessing Compliance with BSA Regulatory Requirements (SAR/monitoring procedures)", "url": "https://bsaaml.ffiec.gov/manual/AssessingComplianceWithBSARegulatoryRequirements/04_ep" },
    { "title": "FFIEC BSA/AML Examination Manual: Appendix R, Enforcement Guidance", "url": "https://bsaaml.ffiec.gov/manual/Appendices/19" },
    { "title": "LSEG Risk Intelligence glossary: False Positive", "url": "https://www.lseg.com/en/risk-intelligence/glossary/risk-management/false-positive" },
    { "title": "European Commission: Sanctions and related resources overview (EU consolidated list)", "url": "https://finance.ec.europa.eu/eu-and-world/sanctions-restrictive-measures/overview-sanctions-and-related-resources_en" },
    { "title": "MAS: Strengthening AML/CFT Name Screening Practices (2022 information paper)", "url": "https://www.mas.gov.sg/publications/monographs-or-information-paper/2022/strengthening-aml-cft-name-screening-practices" }
  ]
}
---
Buying an AML or sanctions transaction-screening tool is not like buying most other software: the vendor's false positives become your team's daily workload, and its false negatives become your regulator's finding. Before you sign, put the vendor's claims in writing against these seven questions.

## 1. Which lists does it screen against, and how current are they?

A screening tool is only as good as the lists behind it. Ask for the exact list set: UN, OFAC's SDN and Consolidated lists, the EU's financial-sanctions consolidated list, UK OFSI, and any domestic or sectoral lists relevant to where you operate, plus PEP and adverse-media data if you need it. Then ask how updates reach your live system and how fast.

There is no single global refresh clock to benchmark against. OFAC says its own search tool "is updated frequently and always contains the latest versions" of its sanctions lists, but gives no fixed schedule. The EU's consolidated list is maintained by the European Commission's DG FISMA and updated, in the Commission's own words, "whenever necessary" — in practice, whenever a new sanctions act is adopted, which can happen with very little notice. Ask the vendor for its actual median and worst-case lag between a list change and that change reaching your screening environment, not just a marketing claim of "real time."

## 2. How does its name-matching actually work?

Most false positives in name screening come from matching logic, not bad data. Ask whether the vendor uses exact matching, phonetic matching (such as Soundex), edit-distance/fuzzy algorithms, or a blend, and which fields each technique is applied to — name only, or also date of birth, nationality and identifiers.

Regulators are explicit that there is no universally "correct" threshold here. OFAC's own FAQs state plainly that "users of Sanctions List Search must make their own match threshold determinations," based on their risk assessment. That means the vendor's default settings are a starting point, not a compliance answer — ask what the default is, and whether it can be changed per customer segment or jurisdiction rather than applied uniformly.

## 3. What do its false-positive and false-negative rates actually look like on your data?

A vendor's published accuracy numbers almost always come from its own test set, not your customer base. Ask for a proof-of-concept run against a sample of your real (anonymised) customer and transaction data before you commit, and ask the vendor to show both sides of the trade-off: how many alerts a given threshold produces, and what it would miss at a looser setting.

Industry analysis of false positives points to the same recurring causes worth testing for directly: incomplete or inaccurate customer data, matching rules that are too strict for the context, generic thresholds that ignore jurisdiction or segment, and screening parameters that are not reviewed periodically. Ask the vendor how each of these is mitigated in its product, not just acknowledged as a known industry problem.

## 4. Who can change the tuning, and is every change logged?

Thresholds, rule weightings and list subsets will need retuning over time as your risk profile changes. Ask exactly who can make those changes — your team, the vendor's support staff, or both — and whether every change is timestamped, attributed to a named user, and reversible.

This matters because examiners look specifically at whether a monitoring or screening system's methodology has been independently verified and whether access to change it is properly controlled. The US FFIEC's BSA/AML Examination Manual asks examiners to check for "reasonable filtering criteria whose programming has been independently verified" and for controls that "ensure limited access to the monitoring system." A vendor that lets any user silently loosen a threshold is handing you an audit finding.

## 5. How are alerts documented, and can you export a full audit trail?

For every alert, you need a record of why it fired, who reviewed it, what evidence they considered, and why it was cleared or escalated — ideally exportable on demand, not screenshotted by hand. Ask to see a sample alert record and a bulk export before you sign.

The FFIEC manual treats this as core examination territory too: examiners are told to assess whether a bank is "documenting decisions not to file" a suspicious activity report and whether supporting documentation is adequate. If your screening tool cannot produce that record cleanly, the documentation burden falls on your analysts instead, by hand, at exactly the volume the tool was supposed to reduce.

## 6. What independent testing has the tool itself been through?

Independent testing is not optional at the institution level — US banking regulators list it as one of the required pillars of a BSA/AML compliance programme, and enforcement actions have specifically cited "deficiencies in the required independent testing component" as a program failure. Ask the vendor what independent, third-party validation its matching engine and rule logic have been through, and ask to see the report or a summary of it, not just a claim that testing happened.

Treat a vendor's own QA as a useful input, not a substitute: you are still the one who needs an independent validation of how the tool performs once it is running on your data, in your environment, against your customer base.

## 7. How does it avoid chasing a zero false-negative target at any cost?

It is tempting to ask a vendor to simply "catch everything." In practice, a system tuned for maximum recall produces so many alerts that real risks get lost in the noise, and a worse-trained analyst team misses them anyway. Ask the vendor how it defines and tests "above the line" (could a higher threshold have missed something genuine) and "below the line" (does a lower threshold surface things a human reviewer agrees are false) performance, and whether it can show you evidence of both kinds of testing, not just an alert-volume number.

Sanctions and PEP screening is a required control, not a convenience feature, so the vendor relationship deserves the same scrutiny you would give any other regulated outsourcing arrangement: a written contract, a named point of contact for audits, and a plan for what happens if the vendor itself fails a test.

Every regtech in [The Fintech Roster directory](/directory/regtech/) lists its screening and monitoring capabilities alongside the jurisdictions it covers. If you want help shortlisting a transaction-screening partner for your specific risk profile, [send us a brief](/#brief) and we will point you to checked options. You can also browse the [full directory](/directory/) to compare regtech, paytech, insurtech and fintech vendors side by side.

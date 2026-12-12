---
{
  "title": "How to choose a regtech for transaction monitoring: evaluation steps and questions",
  "description": "A practical evaluation framework for picking an AML transaction-monitoring vendor, based on what FFIEC, FCA and Wolfsberg Group guidance actually expect of these systems.",
  "date": "2026-12-12",
  "sector": "Regtech",
  "kind": "how-to",
  "answer": "Don't start by comparing vendor demos. Start by writing down your own risk profile, then ask each vendor to show how its rules map to it, how the rule logic is independently validated, how thresholds were set and can be re-tuned, and what evidence (above- and below-the-line testing, audit trail, request-letter-ready documentation) it can hand an examiner or auditor on day one. A system that can't produce that evidence will cost you more in remediation than it saves in licence fees.",
  "faq": [
    { "q": "What is \"below-the-line\" testing and why does it matter when picking a vendor?", "a": "Above-the-line testing raises alert thresholds to see how many false positives drop away; below-the-line testing lowers them to see what the system would have missed. The Wolfsberg Group's guidance on monitoring effectiveness treats both as necessary, because a vendor that only shows you alert-volume reduction is showing you one side of the picture." },
    { "q": "Does using a regtech vendor transfer our regulatory responsibility to them?", "a": "No. Under outsourcing rules such as the FCA's SYSC 8.1, a firm that outsources a function remains fully responsible for it, and is expected to carry out due diligence, keep a written agreement, and retain audit and access rights over the provider." },
    { "q": "Is a high alert volume a sign the system is working well?", "a": "Not by itself. US examiners under the FFIEC manual specifically check that alert volume is not tailored to existing staffing levels, and the Wolfsberg Group warns that alert counts and alert-to-SAR ratios are limited measures of real effectiveness." },
    { "q": "What documentation should a vendor be able to produce immediately?", "a": "At minimum: a list of the rules or algorithms the system runs, evidence that the rule logic has been independently validated, the name, purpose, parameters and frequency of each monitoring report, and records of any internal or external audits of the system. US examiners request exactly this list from banks during BSA/AML exams." }
  ],
  "sources": [
    { "title": "FFIEC BSA/AML Examination Manual: Suspicious Activity Reporting – Examination Procedures", "url": "https://bsaaml.ffiec.gov/manual/AssessingComplianceWithBSARegulatoryRequirements/04_ep" },
    { "title": "FFIEC BSA/AML Examination Manual: Appendix H, Request Letter Items", "url": "https://bsaaml.ffiec.gov/manual/Appendices/09" },
    { "title": "FCA Financial Crime Guide (FCG)", "url": "https://api-handbook.fca.org.uk/files/sourcebook/FCG.pdf" },
    { "title": "The Wolfsberg Group: Statement on Effective Monitoring for Suspicious Activity, Part I", "url": "https://db.wolfsberg-group.org/assets/e3d83d2f-fad9-46d2-b5a9-3cf4e932f53f/Wolfsberg%20Group%20MSA%20Statement%20Part%20I.pdf" }
  ]
}
---
Buying a transaction-monitoring system is not like buying most other software. The vendor's sales deck will show you a clean dashboard and a low false-positive rate in a demo environment; what an examiner, auditor or regulator will actually ask you to produce is evidence that the system's rules match your risk, that the logic behind them has been checked by someone independent, and that you can explain every threshold you chose. The eight steps below help you evaluate a regtech vendor the way a regulator will eventually evaluate your use of it.

## 1. Write down your own risk profile before you look at any vendor

Every piece of guidance on transaction monitoring, from US examiners to the FCA, starts from the same place: the system has to match the firm's own risk, not a generic template. The FCA's Financial Crime Guide notes that even proportionality cuts both ways — a small firm with genuinely low transaction volumes "could do so manually" rather than buying a system at all, while a higher-risk firm needs rules that reflect its specific customer base, products and geographies. Before any vendor conversation, list your typical transaction types, your highest-risk customer segments and products, and the typologies you most need to catch. Score each vendor against that list, not against a generic feature checklist.

## 2. Ask exactly which rules or scenarios generate alerts, and how

A vendor should be able to hand you a plain list of the rules or algorithms the system runs — not just marketing language like "AI-powered detection." US examiners request precisely this during BSA/AML exams: "a list of the algorithms or rules used by the systems," together with the vendor name, application name and installation date. If a vendor can't produce that list in writing before you sign, treat it as a warning sign, because you will need to produce it yourself later, to your own auditors or regulator.

## 3. Ask who independently validated the rule logic — and get the evidence

Having rules is not enough; examiners also check whether "the programming of the methodology has been independently validated." That means someone other than the people who built the rules has tested that the system actually does what it claims. Ask the vendor for the most recent independent validation report (internal or external), who performed it, and when it was last refreshed. If the only validation on offer is the vendor's own QA sign-off, ask how you would commission an independent one, and build that cost into your evaluation.

## 4. Test above the line and below the line, not just the demo's alert count

A lower number of alerts is not automatically a better system — it might just mean the thresholds are set too loose to catch anything. The Wolfsberg Group's guidance on monitoring effectiveness describes two complementary tests: above-the-line (ATL) testing raises thresholds to see how many false positives disappear, and below-the-line (BTL) testing lowers them to see what the system would have caught that it currently misses. Ask each vendor whether it supports both kinds of testing, and ask to see a worked example of BTL testing specifically, since it's the one vendors are least likely to volunteer.

## 5. Check how alert volume and staffing are supposed to fit together

Alert volume should be driven by genuine risk, not by how many analysts you can afford to hire. The FFIEC manual is explicit that monitoring volume "should not be tailored solely to meet existing staffing levels." Separately, the FCA's Financial Crime Guide lists "the number of transaction monitoring alerts" as an example of the management information senior management should receive, and flags under-resourced financial crime teams as poor practice. When you model a vendor's expected alert volume against your own transaction data, check honestly whether you can resource the resulting caseload — and ask the vendor what tools (triage scoring, case management, bulk-disposition) it gives you to manage volume without simply raising thresholds to make the backlog disappear.

## 6. Demand a documented rationale for every threshold, not just a default setting

A regtech system ships with default thresholds, but defaults are a starting point, not a defence. You should be able to explain, in writing, why each threshold was set where it is for your business — what risk it targets, what data informed it, and when it was last reviewed. Build this requirement into the contract: ask the vendor what documentation and audit log it generates automatically every time a threshold is changed, and whether that log is exportable in a format your own compliance team or auditor can read without the vendor's help.

## 7. Check what the vendor can hand over on day one of an audit or exam

When a bank is examined under the FFIEC manual, examiners can request the vendor and application names, the parameters and purpose of every report the system produces, and the results of any internal or external independent testing, including the audit schedule. Ask prospective vendors to produce a sample of this exact pack — rule list, validation evidence, report parameters, audit history — before you sign, not after your first regulatory visit. A vendor that treats this as a reasonable, routine request is telling you something useful about how the rest of the relationship will go.

## 8. Remember the responsibility doesn't move to the vendor

Outsourcing the technology never outsources the obligation. Under frameworks such as the FCA's SYSC 8.1 on outsourcing, a firm that hands a function to a third party remains fully responsible for it, and is expected to have performed due diligence, to hold a written agreement, and to keep audit and access rights over the provider, plus a contingency plan if the relationship ends. Treat vendor selection as the start of an ongoing oversight relationship — periodic reviews, re-validation after major rule changes, and a realistic exit plan — rather than a one-off procurement decision.

Every regtech listed in [The Fintech Roster directory](/directory/regtech/) shows the sectors and jurisdictions it covers, checked at the date shown. If you want help shortlisting a transaction-monitoring provider that fits your risk profile, [send us a brief](/#brief) and we'll point you to checked options. For the registers to confirm a provider's own regulatory status once you've shortlisted one, see our guide on [checking if a payment company is licensed](/blog/how-to-check-if-a-payment-company-is-licensed/), and browse the full list of [checked providers](/directory/).

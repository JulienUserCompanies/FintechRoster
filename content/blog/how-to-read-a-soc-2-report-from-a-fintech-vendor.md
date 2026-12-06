---
{
  "title": "How to read a SOC 2 report from a fintech vendor: Type I vs Type II, exceptions and bridge letters",
  "description": "A step-by-step way to check a vendor's SOC 2 report: the Type I/Type II difference, what a qualified opinion or exception means, and when a bridge letter is enough.",
  "date": "2026-12-06",
  "sector": "Fintech",
  "kind": "how-to",
  "answer": "Start with the opinion letter, not the appendix: check whether it's a Type I (design only, one date) or Type II (design and operating effectiveness, over a 3-12 month period) report, whether the opinion is unqualified, and which Trust Services Categories and subservice organizations are in scope. Then read the testing-exceptions section for any noted deviations and the vendor's response. A bridge letter only covers a short gap (typically up to three months) between two full reports and is not itself an audited opinion, so don't accept one in place of the underlying report or let it run longer than a quarter.",
  "faq": [
    { "q": "Is a SOC 2 Type I report worthless?", "a": "No, but it is limited. A Type I report only evaluates whether controls were suitably designed at a single point in time; it says nothing about whether they actually operated correctly. Vendors use it as a faster first step, but buyers who need ongoing assurance should ask for a Type II report once one exists." },
    { "q": "Does an unqualified opinion mean there were no problems in the audit?", "a": "Not necessarily. Auditors can still note individual testing exceptions - for example, one employee out of a sample who missed security training - and issue an unqualified opinion if the deviation isn't judged material and pervasive. Read the exceptions section and the vendor's response rather than relying on the opinion label alone." },
    { "q": "What's the difference between a qualified opinion and a noted exception?", "a": "An exception is a specific deviation the auditor found during testing of a control. A qualified opinion is the auditor's overall conclusion that misstatements are material - though not pervasive - across the report as a whole. A report can contain exceptions and still receive an unqualified opinion; a qualified opinion is a stronger signal that something did not meet the agreed criteria." },
    { "q": "Can a bridge letter replace a SOC 2 report?", "a": "No. A bridge letter (sometimes called a gap letter) is written by the vendor's own management, not the audit firm, to say no material changes have occurred since the last report. It is meant to cover a short gap, typically no more than about three months, while the next audit is completed - not to substitute for the underlying audited report." }
  ],
  "sources": [
    { "title": "AICPA-CIMA: System and Organization Controls (SOC) Suite of Services", "url": "https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services" },
    { "title": "Schellman: What Determines a Qualified Opinion in a SOC Report?", "url": "https://schellman.com/blog/soc-examinations/qualified-opinion-in-soc-report" },
    { "title": "Linford & Co: What Is an Unqualified Opinion Versus Other Report Opinions?", "url": "https://linfordco.com/blog/unqualified-audit-opinion/" },
    { "title": "Secureframe: SOC 2 Type 1 vs Type 2", "url": "https://secureframe.com/hub/soc-2/type-1-vs-type-2" },
    { "title": "Drata: SOC 2 Type 1 vs Type 2", "url": "https://drata.com/learn/soc-2/type-1-vs-type-2" },
    { "title": "Drata: SOC 2 Bridge Letter", "url": "https://drata.com/learn/soc-2/bridge-letter" }
  ]
}
---
A SOC 2 report is one of the few documents a fintech vendor hands over that is actually written by an independent party rather than the vendor's own marketing team. But the report runs to dozens or even a hundred-plus pages, and most of it is only useful if you know where to look and what the wording means. Here is a seven-step way to read one without an accounting background.

## 1. Check who issued it and for what period

A SOC 2 report is prepared by a licensed CPA firm acting as an independent auditor, under professional standards set by the American Institute of CPAs (AICPA), which "promulgates the professional standards for SOC engagements." Before reading anything else, note:

- the **audit firm's name** - it should be a real, identifiable CPA firm, not the vendor itself;
- the **report period** - a single "as of" date for a Type I report, or a date range (commonly three to twelve months) for a Type II report;
- the **system described** - the specific product, platform or service the report covers. A SOC 2 report is scoped to a system, not a whole company, so confirm the system you're buying is the one in scope.

## 2. Work out whether it's a Type I or a Type II report

This is the single most important distinction in the whole document, and vendors sometimes blur it in sales conversations.

- **Type I** evaluates whether controls were **suitably designed at a single point in time**. It answers "are these controls built correctly," not "do they actually work day to day." Type I reports are faster and cheaper to produce, so newer vendors often start here.
- **Type II** evaluates both the design **and the operating effectiveness of controls over a review period**, typically three to twelve months. It answers "did these controls actually operate as intended throughout the period," which is a materially stronger assurance.

If a vendor can only offer a Type I report, treat it as a starting point and ask when their first Type II period will close. For any vendor holding regulated customer funds or data on an ongoing basis, a current Type II report is the standard to ask for.

## 3. Identify which Trust Services Categories are in scope

SOC 2 reports are built around five Trust Services Categories, and a vendor chooses which apply to their service:

- **Security** - protection of systems and data against unauthorized access. This category is effectively mandatory; a SOC 2 report without it is unusual.
- **Availability** - systems and information are available for operation and use as committed.
- **Processing Integrity** - system processing is complete, valid, accurate and timely.
- **Confidentiality** - information designated as confidential is protected as agreed.
- **Privacy** - personal information is collected, used, retained and disposed of in line with the vendor's privacy commitments.

Only Security is close to universal; the other four are optional depending on the vendor's business model. A payments or ledger vendor that excludes Processing Integrity, for instance, is worth a direct question about why.

## 4. Read the opinion letter and know the four possible opinions

Near the front of the report is the auditor's opinion letter. Under the attestation standards the report follows, there are four possible opinions:

1. **Unqualified (clean)** - the auditor concludes the controls met the stated criteria in all material respects. This is what you want to see, and "there is no modification to the overall report opinion" with this result.
2. **Qualified** - the auditor concludes there are misstatements that are "material, but not pervasive" to the system as a whole, or that evidence was limited in a way that could be material but not pervasive.
3. **Adverse** - the auditor concludes misstatements are "both material and pervasive," meaning the controls materially failed to meet the criteria across a meaningful part of the system.
4. **Disclaimer of opinion** - the auditor was unable to obtain enough evidence to form an opinion at all, usually because of a scope limitation.

A qualified, adverse or disclaimed opinion on a vendor you are relying on for regulated data or payment flows deserves a direct conversation before you proceed, not just a note in a file.

## 5. Don't confuse a clean opinion with zero findings

An unqualified opinion can still sit alongside individual **exceptions** - specific deviations the auditor found while testing a control. A commonly cited example: out of a sample of staff tested against a security-awareness-training control, one person had missed the training, and the auditor still issued an unqualified opinion because the deviation wasn't judged material or pervasive. As one CPA firm puts it, "it is quite common to have an unqualified opinion and an exception - or exceptions - defined within the report."

So read the testing-exceptions table in the body of the report, not just the opinion letter. For each exception, check:

- which control it relates to, and how central that control is to the service you're buying;
- whether it's a **design** deficiency (the control wasn't built to achieve the objective) or an **operating** deficiency (it was designed correctly but didn't run as intended during the period) - the latter only shows up in a Type II report;
- the vendor's management response and any remediation already completed.

A handful of minor, well-explained exceptions in a Type II report is normal and not, by itself, a reason to walk away. A pattern of repeated exceptions on the same control across multiple report periods is a different signal.

## 6. Check the subservice organizations and their own reports

Most fintech vendors run on top of other vendors - cloud infrastructure, a core banking provider, a KYC data source. The system description should list these **subservice organizations** and state whether the report uses the **inclusive method** (the subservice organization's controls are tested directly as part of this report) or the **carve-out method** (the subservice organization's controls are excluded, and its own SOC report is referenced instead). If the carve-out method is used, ask for - or confirm the vendor has reviewed - the subservice organization's own current report, since your assurance chain runs through it too.

## 7. Know what a bridge letter is, and isn't

SOC 2 Type II reports cover a fixed period and typically aren't renewed instantly, so there is often a gap between the end of the last report period and your own contract or renewal date. Vendors cover that gap with a **bridge letter** (also called a gap letter): a short letter, written by the vendor's own management rather than the audit firm, stating that no material changes have occurred since the last report, or describing any that have.

Two things to keep in mind:

- A bridge letter is meant to **cover a short duration**, typically no more than about three months. It is not designed to stand in for a report indefinitely.
- A bridge letter is **not an audited opinion**. The audit firm does not prepare or sign it, because the firm has no evidence about control operation after its testing period ended; it is management's own representation.

If a vendor has been offering bridge letters for longer than a quarter or two with no new Type II report on the horizon, ask directly when the next audit period closes.

Every company in [The Fintech Roster directory](/directory/fintech/) lists the certifications and attestations we've checked, with the date we last verified them. If you're assembling due-diligence questions for a shortlist of vendors, [send us a brief](/#brief) and we'll point you to checked options, or browse the [full directory](/directory/) across sectors.

---
{
  "title": "How to check PCI DSS compliance: AOC, ROC and SAQ explained for buyers",
  "description": "What the Attestation of Compliance, Report on Compliance and Self-Assessment Questionnaire actually prove, and how to ask a payment provider for the right one.",
  "date": "2026-12-08",
  "sector": "Paytech",
  "kind": "how-to",
  "answer": "Ask the provider for its current Attestation of Compliance (AOC) — the document that confirms a PCI DSS assessment took place and states the result. Behind the AOC sits either a Report on Compliance (ROC), a detailed on-site assessment a Qualified Security Assessor (QSA) carries out for larger processors, or a Self-Assessment Questionnaire (SAQ), which smaller merchants and service providers complete themselves. Check the AOC's date (it is valid for one year), who signed it, and that it covers the entity and service you are actually buying.",
  "faq": [
    { "q": "Does PCI SSC issue a certificate when a company is compliant?", "a": "No. JumpCloud's explainer on the Attestation of Compliance notes that the PCI Security Standards Council does not issue a PCI DSS certificate or compliance logo. The AOC, signed by the assessor or the organisation itself, is the document buyers rely on instead." },
    { "q": "Is a Report on Compliance better evidence than a Self-Assessment Questionnaire?", "a": "A ROC is produced after a Qualified Security Assessor carries out an on-site audit, so it carries independent verification an SAQ does not. But plenty of smaller, genuinely compliant payment firms validate by SAQ because their transaction volumes don't require a ROC — an SAQ isn't a red flag by itself, as long as the volume level matches." },
    { "q": "How long is an Attestation of Compliance valid for?", "a": "One year. Exabeam's PCI compliance explainer notes the AOC is valid for 12 months, after which the underlying ROC or SAQ has to be redone and a new AOC issued." },
    { "q": "Who actually signs the AOC?", "a": "It depends on the validation path. On the QSA route, the assessor signs the AOC after the on-site audit; on the self-assessment route, the organisation signs its own AOC. Either way, a senior executive at the organisation — JumpCloud's explainer gives the examples of a CEO, CFO or CISO — co-signs it too." }
  ],
  "sources": [
    { "title": "PCI Security Standards Council: Glossary — AOC", "url": "https://www.pcisecuritystandards.org/glossary/aoc/" },
    { "title": "PCI Security Standards Council: FAQ — What is an Attestation of Compliance?", "url": "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/what-is-an-attestation-of-compliance" },
    { "title": "JumpCloud: What Is an Attestation of Compliance (AOC)?", "url": "https://jumpcloud.com/it-index/what-is-an-attestation-of-compliance-aoc" },
    { "title": "Exabeam: What is a PCI Attestation of Compliance (AoC)?", "url": "https://www.exabeam.com/explainers/pci-compliance/what-is-a-pci-attestation-of-compliance-aoc/" }
  ]
}
---
If a payment provider tells you it is "PCI compliant," that sentence on its own proves nothing. PCI DSS compliance isn't a badge a company earns once and keeps forever — it's validated on a cycle, through one of two routes, and the proof is a specific paper trail. Here's what that paper trail actually is, and how to ask for it.

## 1. Start with the Attestation of Compliance (AOC)

The Attestation of Compliance is the document the PCI Security Standards Council (PCI SSC) built for exactly this purpose: it is the form that confirms a PCI DSS assessment took place and states the outcome. PCI SSC's own FAQ describes the AOC's role as being "to attest to your organization's compliance status with PCI DSS."

The AOC is not, by itself, a certificate. The Council has no certification mark: as JumpCloud's compliance explainer puts it, "PCI SSC does not issue a PCI DSS certificate or compliance logo." The AOC, signed by whoever carried out the assessment, is the closest thing to one, which is exactly why it's the document to ask a provider for.

## 2. Know what sits behind the AOC: a ROC or an SAQ

Every AOC accompanies one of two underlying assessments:

- A **Report on Compliance (ROC)** — a full, on-site assessment carried out by a Qualified Security Assessor (QSA), an assessor firm certified by PCI SSC to perform these audits.
- A **Self-Assessment Questionnaire (SAQ)** — a self-administered questionnaire the organisation completes about its own environment, without an external audit.

Neither path is automatically "better" in isolation — which one applies depends on how much card data the provider handles, covered in the next section. What matters for a buyer is knowing which one backs the AOC you've been handed, and whether that matches the provider's actual size and role.

## 3. Check that the validation path matches the provider's volume

PCI DSS sets four merchant compliance levels based on annual transaction volume, and the level decides which validation route applies:

- **Level 1**: more than 6 million transactions a year. Requires an external, on-site QSA audit and a full ROC; the QSA then issues the AOC.
- **Level 2**: 1–6 million transactions a year. Most can self-assess with an SAQ, though some card brands still require a QSA-led ROC at this level.
- **Level 3**: 20,000–1 million transactions a year. Typically validates by SAQ.
- **Level 4**: fewer than 20,000 transactions a year. May or may not need a formal SAQ and AOC, depending on the acquiring bank's own requirements.

These thresholds and the level-to-level detail come from the card networks and acquirers, not PCI SSC directly, so treat them as a useful guide rather than a fixed rulebook — if a provider's stated level and validation path look mismatched (for example, a payment gateway processing tens of millions of transactions a year producing only a self-signed SAQ), ask why.

## 4. Check who actually signed it

Look at the signature block, not just the headline claim. On the QSA route, the assessor who ran the on-site audit signs the AOC. On the self-assessment route, the organisation signs its own document — and a senior executive, such as a CEO, CFO or CISO, co-signs alongside whoever ran the internal assessment. An AOC with no identifiable individual or firm behind the signature, or one signed by someone with no clear security or compliance role, is worth querying directly.

## 5. Match the AOC to the entity, service and date

An AOC is only useful if it covers the thing you're actually buying:

1. **Entity**: does the legal entity named on the AOC match the one you're contracting with? Large groups often run several entities, and a brand can share an AOC for a different subsidiary from the one signing your agreement.
2. **Scope**: does the AOC cover the specific service — card processing, tokenisation, hosting — that touches your customers' card data, or a different part of the provider's business?
3. **Date**: an AOC is valid for 12 months. Ask for the current one, not a copy from last year's renewal cycle, and check the date against today.

## 6. Ask for it directly, and keep it on file

A provider that genuinely validates every year should be able to produce a current AOC on request without friction or excessive hesitation. Treat a flat refusal, an AOC that's clearly expired, or one for the wrong legal entity as a reason to ask more questions before you sign — not necessarily proof of non-compliance, since some providers only share the full ROC under NDA, but the AOC itself is the summary document meant to be shown to exactly this kind of counterparty.

Once you have it, keep a dated copy with your vendor records and set a reminder to ask again at the next renewal. PCI DSS validation runs on an annual cycle, so last year's AOC tells you nothing about today's security posture.

Every paytech company in [The Fintech Roster directory](/directory/paytech/) is shown with the regulator or standard it's checked against and the date we last verified it. Browse [the full directory](/directory/) for more regulated payments, fintech, regtech and insurtech providers, or [send us a brief](/#brief) if you want pointing toward checked options for a specific use case.

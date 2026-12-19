---
{
  "title": "How to read a PCI DSS SAQ type (A, A-EP, B, B-IP, C, C-VT, D) and tell if a merchant picked the right one",
  "description": "A buyer's guide to the PCI DSS Self-Assessment Questionnaire types, what each one assumes about how a merchant handles card data, and how to spot a mismatch.",
  "date": "2026-12-19",
  "sector": "Paytech",
  "kind": "how-to",
  "answer": "A merchant's PCI DSS Self-Assessment Questionnaire (SAQ) type is chosen based on exactly how it handles cardholder data, not its size: SAQ A is for merchants that fully outsource payment pages to a PCI DSS validated provider, A-EP for e-commerce merchants whose own site still touches the payment flow, B and B-IP for imprint machines or standalone PTS terminals, C-VT for a hosted virtual terminal keyed in by hand, C for connected payment applications, and D for everyone else or anyone storing cardholder data electronically. If a merchant's actual technical setup (an on-site payment form, stored card numbers, a non-isolated terminal) doesn't match the criteria for the SAQ type it claims, it likely picked the wrong one, or needs its acquirer or a QSA to confirm which applies.",
  "faq": [
    { "q": "Who decides which SAQ type a merchant uses?", "a": "The merchant selects the SAQ type that matches its payment channel and how it handles cardholder data, using the eligibility criteria the PCI Security Standards Council (PCI SSC) publishes, but the final say rests with the merchant's acquirer or the payment brand, who can require a different SAQ or a full Report on Compliance." },
    { "q": "Does using a payment gateway automatically qualify a merchant for SAQ A?", "a": "No. SAQ A requires that no part of the payment page is served from the merchant's own systems. A merchant whose own webpage builds the checkout form, even if the form posts data to a compliant processor, falls under SAQ A-EP or SAQ D instead, per PCI SSC's SAQ Instructions and Guidelines." },
    { "q": "What's the difference between SAQ C and SAQ C-VT?", "a": "SAQ C-VT is for merchants who manually key a single transaction at a time into a third-party-hosted virtual terminal from an isolated device, with no cardholder data stored electronically. SAQ C is for merchants whose own payment application is connected to the internet. Neither applies to e-commerce." },
    { "q": "Can a merchant just pick SAQ A because it's the shortest?", "a": "No. Each SAQ type has specific eligibility criteria set by PCI SSC, and choosing one that doesn't match the merchant's actual cardholder-data environment misrepresents its compliance status to its acquirer and the card brands, and can leave real gaps unassessed." }
  ],
  "sources": [
    { "title": "PCI SSC: PCI DSS Self-Assessment Questionnaire Instructions and Guidelines, v4.0", "url": "https://www.eservice.pl/hubfs/SAQ_Instructions_Guidelines_PCI_DSS_v40_09_2023.pdf" },
    { "title": "PCI SSC: Understanding the SAQs for PCI DSS version 3", "url": "https://listings.pcisecuritystandards.org/documents/Understanding_SAQs_PCI_DSS_v3.pdf" },
    { "title": "PCI Perspectives: Just Published – PCI DSS v4.0.1", "url": "https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1" },
    { "title": "PCI SSC FAQ: Which Self-Assessment Questionnaire (SAQ) should I complete?", "url": "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/Which-Self-assessment-Questionnaire-SAQ-should-I-complete" }
  ]
}
---
Every merchant that accepts card payments and isn't large enough to need a full on-site audit completes one of PCI SSC's Self-Assessment Questionnaires. The SAQ type a merchant claims is a direct statement about how it touches cardholder data — and if you're buying from, partnering with, or underwriting a merchant, a mismatched SAQ is one of the fastest ways to spot a business that doesn't actually understand its own payment flow. This guide walks through what each SAQ type assumes, and how to check a merchant's claim against reality.

## 1. Start with what an SAQ actually is

The SAQ is a self-attested checklist, not an independent audit. A merchant (or its acquirer, on the merchant's behalf) selects the SAQ type that matches its payment channel and cardholder-data handling, answers the questions, and signs an Attestation of Compliance (AOC). PCI SSC publishes the standard; it does not police which merchants pick which type — that enforcement sits with the acquiring bank and the card brands, who can reject a merchant's choice or demand a different SAQ (or a full Report on Compliance by a Qualified Security Assessor) if the self-selection looks wrong.

That means the SAQ type on file for a merchant is only as reliable as the merchant's own understanding of its systems. Treat a stated SAQ type as a claim to verify against the merchant's actual setup, not a credential to take at face value.

## 2. Confirm which PCI DSS version applies

PCI DSS v4.0 was published in March 2022, and PCI SSC issued a limited revision, v4.0.1, in June 2024 — a clarification and formatting update with no new or deleted requirements. A merchant still referencing SAQ documents or requirement numbers from the older v3.x standard may be working from outdated guidance, so check which version's SAQ template it actually used.

## 3. SAQ A: fully outsourced, no exceptions

SAQ A is for card-not-present merchants (e-commerce or mail/telephone order) that have completely outsourced all cardholder-data functions to PCI DSS validated third parties, with no electronic storage, processing or transmission of cardholder data on the merchant's own systems or premises. It does not apply to face-to-face payment channels.

The critical test for e-commerce: no part of the actual payment page can be served from the merchant's own website. A fully hosted third-party payment page, an iframe served entirely by a compliant processor, or a redirect link to a compliant processor's own page are the examples PCI SSC gives as qualifying. If any element of the checkout page — even just a form field or a script — originates from the merchant's own site, SAQ A does not apply.

**Red flag to check:** a merchant claiming SAQ A whose checkout page is visibly built on their own domain, with form fields that only post to a processor behind the scenes, rather than a true hosted redirect or iframe.

## 4. SAQ A-EP: outsourced processing, but the merchant's site still matters

SAQ A-EP covers e-commerce merchants that outsource payment processing to a validated third party, but whose website doesn't itself receive cardholder data and yet can still affect the security of the transaction or the integrity of the payment page. This is the category that catches merchants whose own JavaScript builds or controls the payment form, even if the actual card data goes straight to the processor (a pattern sometimes called "Direct Post").

A-EP requires every element of the payment page to come from either the merchant's own site or a PCI DSS compliant service provider, with no electronic storage, processing or transmission of cardholder data on the merchant's own systems.

**Red flag to check:** a merchant claiming the simpler SAQ A when their own site hosts the JavaScript that constructs the payment form or redirects the browser — PCI SSC's guidance treats that as A-EP territory, not A.

## 5. SAQ B and B-IP: offline and standalone terminal merchants

SAQ B is for merchants using only imprint machines (the old manual card-swipe device) and/or standalone, dial-out terminals, with no electronic storage of cardholder data. It does not apply to e-commerce.

SAQ B-IP, for merchants using IP-connected standalone terminals rather than dial-out ones, requires the devices to be on PCI SSC's list of approved PTS (PIN Transaction Security) point-of-interaction devices. Secure Card Reader devices that plug into a phone, tablet or computer are explicitly not eligible. The terminal must be segmented from other systems, must not depend on another device to connect to the processor, and the only cardholder-data transmission allowed is from the device directly to the processor.

**Red flag to check:** a merchant claiming SAQ B-IP whose "terminal" is actually a card reader dongle attached to a phone or tablet — that setup needs a different SAQ, since B-IP excludes it by name.

## 6. SAQ C-VT: a hosted virtual terminal, keyed by hand

SAQ C-VT is for merchants who manually enter a single transaction at a time, via keyboard, into an internet-based virtual payment terminal that is provided and hosted by a PCI DSS validated third-party service provider, typically from an isolated computing device with a securely connected web browser. There's no electronic cardholder-data storage, and it doesn't apply to e-commerce.

**Red flag to check:** a merchant batch-processing or scripting multiple transactions through what's described as a "virtual terminal" — C-VT assumes manual, one-at-a-time keying, not automated submission.

## 7. SAQ C: connected payment applications

SAQ C is for merchants whose payment application systems are connected to the internet, with no electronic cardholder-data storage, and it also doesn't apply to e-commerce. This is the category for merchants running their own point-of-sale or payment software (rather than a fully hosted virtual terminal) that isn't retaining card data electronically.

## 8. SAQ D: everyone else, and anyone storing card data

SAQ D for Merchants covers every merchant that doesn't fit the eligibility criteria for A, A-EP, B, B-IP, C or C-VT — in practice, any merchant that stores cardholder data electronically, runs a more complex payment environment, or can't meet one of the narrower types' conditions. SAQ D for Service Providers is the separate version used by service providers that a payment brand has defined as eligible to complete an SAQ rather than a full assessment.

SAQ D asks about the full set of PCI DSS requirements, so it's the longest and most demanding self-assessment. A merchant claiming a narrower SAQ type (A, B, C, and so on) while actually storing card numbers in a database, logging full card numbers in support tickets, or running a custom payment flow that doesn't match any narrower category's criteria should really be on SAQ D — or needs a QSA to confirm otherwise.

## 9. How to check a merchant's claim in practice

When evaluating a payment-accepting merchant or vendor, ask for three things rather than taking the SAQ type as given:

1. **The AOC itself**, which states the SAQ type and assessment date, signed by a senior executive (and a QSA, if one was involved).
2. **A plain description of the checkout or terminal flow** — whose domain serves the payment page, whether any script on the merchant's own site touches card data, and whether anything is stored electronically.
3. **Confirmation from the acquirer or processor** that they accept the self-selected SAQ type — acquirers can and do push merchants onto a different SAQ, or a full Report on Compliance, if the self-selection looks wrong.

A mismatch between the claimed SAQ type and the described technical flow is a legitimate reason to ask more questions before relying on a vendor's PCI DSS claim. For checks to run before signing with a payment or e-money provider more broadly, see [checking if a payment company is licensed](/blog/how-to-check-if-a-payment-company-is-licensed/); for how the AOC and ROC fit together, see [PCI DSS compliance: AOC, ROC and SAQ explained](/blog/how-to-check-pci-dss-compliance-aoc-roc-saq-explained/).

Browse [regulated and certified paytech companies](/directory/paytech/) in our directory, explore the [full directory](/directory/) across all four sectors, or [tell us what you need](/#brief) and we'll help match you with a vetted partner.

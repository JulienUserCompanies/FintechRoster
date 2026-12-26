---
{
  "title": "How to evaluate an open-banking or account-information provider: consent, data scope and uptime",
  "description": "A buyer's checklist for vetting an AISP-style data provider: consent duration and revocation, what data it can pull, and how its API uptime is actually measured.",
  "date": "2026-12-26",
  "sector": "Fintech",
  "kind": "how-to",
  "answer": "Check four things before you sign with an open-banking or account-information provider: how long a customer's consent lasts and how easily it can be revoked, exactly which data fields it pulls (not just which banks it connects to), what the underlying bank-to-provider interface is contractually required to deliver on uptime, and what happens when that interface goes down. Rules differ sharply by market right now - the US has no settled federal regime, the UK and EU set interface-level service standards, and Singapore's main exchange is a voluntary, government-convened scheme rather than a licence - so ask the provider to show you which regime actually governs the data it is pulling for you.",
  "faq": [
    { "q": "Is the US Section 1033 open banking rule in effect?", "a": "No, not as of this writing. A federal court stayed its compliance dates (Forcht Bank v. CFPB, E.D. Ky., order dated 29 October 2025), and the CFPB has said it plans to propose extending those dates rather than enforce the original ones. Build any US evaluation around what the provider's contracts promise today, not around the rule's original text." },
    { "q": "Does a 90-day re-authentication rule still apply to UK open banking?", "a": "No. The FCA's PS21/19 replaced the original requirement for the customer to re-authenticate with their bank every 90 days with a requirement for the account-information provider to reconfirm the customer's consent directly, cutting out one of the two touchpoints." },
    { "q": "What does \"same level of availability\" mean for a bank's API in the EU?", "a": "Under the PSD2 RTS on Strong Customer Authentication and Common and Secure Communication, a bank's dedicated API interface must offer the same level of availability and performance, including support, as the interface its own customers use directly - it cannot be a second-class channel." },
    { "q": "Is Singapore's SGFinDex the same as UK/EU open banking?", "a": "No. SGFinDex is a joint MAS/GovTech initiative that participating banks, CPF, IRAS, HDB and insurers opted into; it is not a licensing regime that all financial institutions must join. Consent and authentication run through Singpass, and MAS states SGFinDex itself cannot read or store the data it moves." },
    { "q": "What should a consent dashboard let a customer do?", "a": "At minimum, show what is currently shared and with whom, and let the customer withdraw that sharing at any time with a clear explanation of the consequences of doing so. Australia's Consumer Data Right guidance is explicit that this is a data holder and data recipient obligation, not an optional nicety." }
  ],
  "sources": [
    { "title": "CFPB: Personal Financial Data Rights (compliance resource page)", "url": "https://www.consumerfinance.gov/compliance/compliance-resources/other-applicable-requirements/personal-financial-data-rights/" },
    { "title": "Open Banking Limited: FCA publishes changes to 90-day reauthentication rules", "url": "https://www.openbanking.org.uk/news/fca-publishes-changes-to-90-day-reauthentication-rules/" },
    { "title": "EBA Single Rulebook Q&A 2025_7673 (dedicated interface availability, PSD2 RTS Article 32)", "url": "https://www.eba.europa.eu/single-rule-book-qa/qna/view/publicId/2025_7673" },
    { "title": "OAIC: Consumer consent and authorisation (Consumer Data Right)", "url": "https://www.oaic.gov.au/consumer-data-right/consumer-consent-and-authorisation" },
    { "title": "MAS: Singapore Financial Data Exchange (SGFinDex)", "url": "https://www.mas.gov.sg/development/fintech/sgfindex" }
  ]
}
---
"Open banking" is not one rulebook. It is a patchwork of national and regional regimes, several of which are in flux right now, that each decide how a bank's customer data can move to a third-party provider: an account-information service, a budgeting app, a lending-decision engine, an embedded-finance partner. Before you integrate one of these providers, work through the checks below for each market you actually operate in - the right answer in the UK is not the right answer in the US this month.

## 1. Start with consent: duration, scope and how it ends

Every open-banking-style regime treats consent as the hinge the whole arrangement turns on, but the mechanics differ:

- **Australia's Consumer Data Right** requires consent to be "specific as to purpose, time limited and easily withdrawn," with a provider only able to ask for a period "reasonably needed to provide the good or service," capped at 12 months. It also bars bundling consent together with other agreements - the customer has to make an active, standalone choice.
- **The UK** used to require the customer to re-authenticate with their *bank* every 90 days to keep an account-information provider's access alive. The FCA's PS21/19 removed that step and replaced it with a requirement for the provider itself to reconfirm the customer's consent directly, which removed one friction point but kept the principle that consent expires and must be refreshed.
- Ask any provider for a straight answer to three questions: how long does a single consent last before it must be refreshed, what happens to already-collected data if the customer withdraws, and can the customer see and revoke access from a single dashboard rather than having to contact support.

A provider that cannot describe its own consent-refresh cadence in plain terms, market by market, is one you should assume has not thought it through.

## 2. Separate "which banks it connects to" from "what data it actually pulls"

A long list of connected institutions tells you about coverage, not about data scope. Ask for the specific field list: transaction history and over what period, account balances, standing-order and direct-debit data, identity-verification fields, investment or pension holdings. Singapore's SGFinDex is a useful contrast here precisely because it names its scope so specifically - deposits, credit cards, loans, CPF and SRS balances from banks, policy and coverage details from insurers, CPF, IRAS assessable income and HDB loan details from government agencies - rather than a vague "financial data" claim.

Two follow-up questions matter:

1. Does the provider retain the raw data after processing it, or does it compute what it needs and discard the rest? MAS describes SGFinDex itself as a conduit that "cannot read and does not store" the data it moves - ask your provider directly whether that is also true of its own system, since most providers are not pure conduits.
2. Is the field list the same everywhere, or does it narrow in markets with weaker legal backing for data access? A provider operating in the US right now has no federal mandate forcing banks to hand over a defined data set (see the next section), so its US coverage may be thinner and less stable than its UK coverage.

## 3. Check which legal regime actually backs the connection, market by market

This is the step most buyers skip, and it is the one most exposed to recent change:

- **United States**: the CFPB's Section 1033 "Personal Financial Data Rights" rule was finalised to require banks to make covered data available to authorised third parties. As of this writing, a federal court has stayed the rule's compliance dates (Forcht Bank v. CFPB, order dated 29 October 2025), and the CFPB has said it intends to propose extending those dates rather than enforce the original ones. That means a US account-information provider's access today rests on individual bank agreements and older "screen-scraping" or bilateral-API arrangements, not on an enforceable federal right to the data. Ask the provider directly: which US banks are you connected to under a signed data-sharing agreement, versus which are you still accessing by other means?
- **European Union**: PSD2's dedicated-interface rules (the RTS on Strong Customer Authentication and Common and Secure Communication) require a bank's API to offer "the same level of availability and performance, including support" as the channel the bank's own customers use - the API cannot be a deliberately degraded, second-class route. Banks also have obligations around contingency measures for when that interface is down, governed in more detail by the EBA's guidelines on exemption from the contingency mechanism.
- **United Kingdom**: operates its own version of the PSD2 regime post-Brexit, administered through the FCA and the Open Banking Standard, with the consent-refresh change described above layered on top.
- **Singapore**: has no equivalent mandatory licensing regime forcing all banks to expose account-information APIs. SGFinDex is a joint MAS/GovTech initiative that participating institutions opted into, authenticated through Singpass, not a right every provider can invoke against every bank.

A provider that quotes UK- or EU-style legal guarantees when describing its US service is overstating what the law actually requires there today.

## 4. Pin down uptime and what happens when the API is unavailable

"99.9% uptime" in a vendor's sales deck is meaningless unless you know which interface it is measuring and who is accountable for it. Where a regulatory standard exists, use it as your benchmark and ask the provider to report against it rather than against its own internal metric:

- In the EU, the "same level of availability and performance" standard above is a direct comparison to the bank's own customer-facing channel, which gives you a concrete yardstick: ask the provider whether it has ever had to invoke a bank's fallback/contingency access because the dedicated interface was down, and how often.
- Ask what the provider's own service-level commitment to *you* is, separately from what any regulator requires of the bank. These are not the same number: a bank's API can meet its regulatory availability target while the provider's own aggregation layer, which sits on top of dozens of such APIs, still has a worse combined uptime than any single one of them.
- Ask for a real incident history, not a hypothetical SLA: how many connection outages in the last 12 months, median time to restore a single bank connection after it breaks (banks do change their API formats without much warning), and whether customers were notified in real time or only discovered the gap when their data looked stale.

## 5. Ask how the provider handles a market where the rules just changed

Because several of the regimes above are mid-change - the US stay, the UK's post-2021 consent model, ongoing EU guidance on contingency mechanisms - a provider's compliance posture from even a year ago may already be outdated. Build a standing question into your renewal process: "what changed in your data-access rights or obligations in each market since we last reviewed this contract, and what did you do about it?" A provider with a real compliance function will have an answer ready; one that does not is telling you something about how closely it is actually tracking its own legal footing.

Every account-information and open-banking provider in [The Fintech Roster directory](/directory/fintech/) is listed with its regulator and licence type, checked against the date shown. Browse [the full directory](/directory/) to compare providers across sectors, or [send us a brief](/#brief) describing what you need and we will point you to checked options.

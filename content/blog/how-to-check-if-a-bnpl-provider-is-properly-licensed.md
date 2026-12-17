---
{
  "title": "How to check if a BNPL provider is properly licensed or exempt, market by market",
  "description": "Buy now, pay later rules changed in 2026. Here's how to check whether a BNPL partner is licensed, registered, or genuinely exempt in the UK, EU, Australia and US.",
  "date": "2026-12-17",
  "sector": "Paytech",
  "kind": "how-to",
  "answer": "Buy now, pay later is no longer a regulatory grey area almost anywhere. In the UK, deferred payment credit lenders need FCA authorisation or a temporary permission as of 15 July 2026. In the EU, the Consumer Credit Directive 2 brings BNPL into scope from 20 November 2026, transposed country by country. In Australia, BNPL providers have needed an Australian credit licence since 10 June 2025. In the US there is no federal licence at all: check each state's consumer-lending or installment-loan licensing law instead, since the CFPB withdrew its 2024 interpretive rule in May 2025.",
  "faq": [
    { "q": "Does FCA authorisation mean a BNPL firm is fully regulated now?", "a": "It means the firm can lawfully offer deferred payment credit in the UK as of 15 July 2026. Check whether it holds full authorisation or only a temporary permission, since temporary-permission firms had six months from regime start to apply for full authorisation." },
    { "q": "Is CCD2 the same rulebook in every EU country?", "a": "No. CCD2 is a directive, so each EU member state transposes it into its own national law. The European Commission's own guidance and Stripe's compliance notes both say implementation differs country by country, so check the national law where your customers are, not just the EU directive." },
    { "q": "Does Australia's BNPL licensing rule cover every pay-in-four product?", "a": "It covers BNPL contracts that meet the Treasury's definition under the National Credit Code. Providers still need an Australian credit licence, but contracts that qualify as 'low cost credit contracts' get modified, scaled-down responsible-lending obligations rather than a full exemption." },
    { "q": "Why is there no single US BNPL regulator to check?", "a": "The CFPB withdrew its 2024 interpretive rule classifying BNPL like credit cards in May 2025 and has not issued a replacement. With no federal BNPL licence, US consumer lending is licensed state by state, so check each state's money-lender or installment-loan licence instead." }
  ],
  "sources": [
    { "title": "FCA: Regulating Buy Now Pay Later (BNPL)", "url": "https://www.fca.org.uk/firms/regulating-buy-now-pay-later" },
    { "title": "FCA: New protections confirmed for Buy Now Pay Later borrowers", "url": "https://www.fca.org.uk/news/press-releases/new-protections-confirmed-buy-now-pay-later-borrowers" },
    { "title": "ASIC: Buy now pay later credit contracts: Credit licensing", "url": "https://www.asic.gov.au/regulatory-resources/credit/buy-now-pay-later-credit-contracts-credit-licensing" },
    { "title": "CFPB: Buy Now, Pay Later (BNPL) products", "url": "https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/" },
    { "title": "Stripe: EU Buy Now Pay Later CCD2 regulation update", "url": "https://support.stripe.com/questions/eu-buy-now-pay-later-ccd2-regulation-update-changes-to-bnpl-advertising-starting-nov-20-2026" }
  ]
}
---
Buy now, pay later used to sit in a regulatory gap: short, interest-free instalment credit that fell outside most consumer-credit rules. That gap is closing fast, but not in the same way or on the same date in every market. If you are a merchant, platform or lender partnering with a BNPL provider, "it's regulated" is not a single fact you can check once. It depends which country your customers are in, and what that country's rule actually requires.

## 1. Start with the legal entity, not the brand

As with any payments partner, find the exact legal entity behind the BNPL brand you are being offered, not just the consumer-facing name. BNPL groups often run different entities, licences and terms for different countries, and only the entity in your contract matters. Ask for:

- the legal entity name and registration or licence number;
- which specific markets that entity is licensed, registered, authorised, or temporarily permitted in;
- whether the product you are integrating (pay-in-four, pay-in-30, or longer instalment credit) is the one covered by that licence.

## 2. United Kingdom: FCA authorisation or a temporary permission, as of 15 July 2026

The UK's new regime for what the FCA calls Deferred Payment Credit (DPC) started on 15 July 2026. From that date, any lender entering a DPC agreement must either hold full FCA authorisation for the relevant consumer-credit activities, or hold a temporary permission under the DPC temporary permissions regime (TPR), which closed to new registrations on 1 July 2026.

Check two things on the [FCA Financial Services Register](/directory/paytech/):

1. **Authorisation status.** The FCA's own firms page lists the BNPL lenders holding temporary permission, including well-known pay-in-four brands and a handful of credit unions. A firm with neither full authorisation nor a listed temporary permission cannot lawfully enter new DPC agreements in the UK.
2. **Consumer Duty protections.** The FCA says BNPL is now subject to the Consumer Duty: proportionate affordability checks before lending, clear upfront information on amounts and missed-payment consequences, support for customers in financial difficulty, and the right to complain to the Financial Ombudsman Service.

Pre-regulation agreements signed before 15 July 2026, along with certain exemptions (insurance premium finance, employee lending schemes, some registered social landlord arrangements, and pure broking), stay outside the new regime. Ask explicitly which category your contract falls into.

## 3. European Union: CCD2 applies to BNPL from 20 November 2026, country by country

The EU's second Consumer Credit Directive (CCD2, Directive (EU) 2023/2225) removes the exemptions that used to let many BNPL products avoid consumer-credit rules. Compliance guidance aimed at merchants and BNPL partners such as Klarna, Scalapay, Mondu, Alma and seQura points to rules applying from 20 November 2026.

Because CCD2 is a directive, not a regulation, each EU member state transposes it into its own national law on its own timetable, and the detail can differ by country even once the deadline has passed. Before treating a BNPL partner as "EU compliant," ask:

- which national law it is relying on in the country you operate in;
- whether that country has actually transposed CCD2 yet, since some member states transpose later than others;
- what marketing and advertising rules apply to BNPL promotions on your own site, since CCD2's advertising requirements are partly the merchant's responsibility, not only the lender's.

## 4. Australia: an Australian credit licence has been required since 10 June 2025

Australia closed its BNPL gap earlier than the UK or EU. The Treasury Laws Amendment (Responsible Buy Now Pay Later and Other Measures) Act 2024 brought BNPL contracts into the National Credit Code, and from 10 June 2025 any business providing BNPL contracts in Australia must hold an Australian credit licence (ACL) with the right authorisations, and belong to the Australian Financial Complaints Authority (AFCA).

ASIC's guidance on this distinguishes two situations:

1. **Standard BNPL contracts** are regulated like other credit contracts under the Code.
2. **"Low cost credit contracts"** — BNPL contracts that meet fee and credit-period limits set by regulation — still need the same credit licence, but the provider can elect modified, scaled responsible-lending checks rather than the full standard lending assessment. ASIC says it will issue further guidance on exactly what those modified obligations look like, so ask the provider which regime it is operating under and whether its licence application was accepted by the 10 June 2025 transition deadline.

## 5. United States: no federal licence, so check state by state

The US is the outlier. The Consumer Financial Protection Bureau issued an interpretive rule in 2024 treating certain BNPL products like credit cards under Regulation Z, then withdrew it in May 2025 and has not replaced it. There is currently no federal BNPL rule and no federal BNPL licence to check.

That means the only reliable check is state by state, the same way you would check any other US consumer lender:

- whether the state requires a consumer-lender, installment-loan, or money-transmitter licence for the specific BNPL structure being offered (interest-free pay-in-four products are treated very differently from longer, interest-bearing instalment credit in most states);
- whether the provider relies on a bank-partnership model, where a chartered bank originates the loan and the BNPL firm services it, which shifts which licence actually applies;
- whether your state has introduced its own BNPL-specific disclosure or licensing law, since several states have moved on this independently of federal inaction.

## 6. Build a one-page record per market, and recheck at renewal

Because BNPL regulation is moving fastest almost anywhere else right now, a licence check from even a few months ago can already be out of date. For each market you operate in, record: the entity name, the specific licence or permission it holds, the date you checked, and the source you checked against (the FCA register, the national CCD2-implementing authority, ASIC, or the relevant US state regulator). Recheck at contract renewal, and whenever the provider launches a new product type, since a licence for pay-in-four does not automatically cover a longer instalment-credit product.

Every paytech company in [The Fintech Roster directory](/directory/paytech/) shows its regulator and licence type with the date we last checked it. Browse [the full directory](/directory/) for other checked payments and lending partners, or [send us a brief](/#brief) if you want pointed to options for a specific market.

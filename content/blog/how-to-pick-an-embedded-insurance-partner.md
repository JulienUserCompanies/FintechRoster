---
{
  "title": "How to pick an embedded insurance partner: licences, distribution agreements and data",
  "description": "A step-by-step way to check who needs to be licensed, who carries regulatory risk, and how claims and data are handled before you embed insurance in your product.",
  "date": "2026-12-14",
  "sector": "Insurtech",
  "kind": "how-to",
  "answer": "Before you embed insurance in your checkout, app or marketplace, confirm which entity in the deal (you, your partner, or the underwriter) is actually licensed to distribute the product in each market you sell into, read the distribution agreement to see who carries regulatory responsibility if something goes wrong, check whether your partner has real underwriting or claims authority or is just a reseller, and get the data-sharing terms in writing before you connect any systems. A partner who cannot answer these questions clearly in writing is not ready to be embedded in your product.",
  "faq": [
    { "q": "Can my company sell insurance without a licence of its own?", "a": "In most markets, yes, if you act as an appointed or ancillary intermediary under a licensed principal's permissions rather than holding your own licence. The EU's Insurance Distribution Directive explicitly covers 'ancillary insurance intermediaries' offering cover alongside their main product, and the UK's appointed representative regime works the same way. But the arrangement must be documented and the principal remains responsible for your conduct, so you still need to check its permissions cover what you are selling." },
    { "q": "What is a managing general agent (MGA), and why does it matter for embedded insurance?", "a": "An MGA is a partner an insurer has delegated meaningful authority to, such as underwriting, binding cover or paying claims, rather than just introducing business. Maine's MGA statute, typical of US state law, defines it by tests like writing 5% or more of an insurer's surplus in a quarter or having claims-payment or reinsurance authority. An MGA with real underwriting authority can usually move faster and customise products more than a pure distributor, but you are relying on the insurer's oversight of that MGA, not just the MGA's own promises." },
    { "q": "Who is responsible if an embedded insurance partner mis-sells a policy?", "a": "Usually the licensed principal, not the embedding business. UK regulator findings on principals and their appointed representatives found cases where principals could not show they had adequate oversight of what their representatives were selling, and some were enforcement cases. Ask any partner who their principal or underwriting insurer is, and ask to see evidence of that oversight, not just a statement that it exists." },
    { "q": "Do I need a separate licence for every country I embed insurance in?", "a": "Usually yes, because insurance distribution is licensed market by market, not globally. An EU-authorised intermediary can typically passport across the EU/EEA once registered, Singapore requires separate MAS registration or an exemption, and UK and US rules are each self-contained. Confirm coverage country by country rather than assuming one licence travels everywhere." }
  ],
  "sources": [
    { "title": "FCA: TR16/6 Principals and their appointed representatives in the general insurance sector", "url": "https://www.fca.org.uk/publications/thematic-reviews/tr16-6-principals-appointed-representatives-general-insurance" },
    { "title": "European Commission: EU rules on insurance distribution", "url": "https://finance.ec.europa.eu/banking/insurance/insurance-distribution_en" },
    { "title": "MAS: Insurance broker registration and approval", "url": "https://www.mas.gov.sg/regulation/insurance/insurance-broker-registration-and-approval" },
    { "title": "MAS: Types of insurance entities in Singapore", "url": "https://www.mas.gov.sg/regulation/insurance/types-of-insurers-in-singapore" },
    { "title": "Maine Revised Statutes, Title 24-A, section 1492: Managing general agents, definitions", "url": "https://legislature.maine.gov/legis/statutes/24-A/title24-Asec1492.html" },
    { "title": "Maine Revised Statutes, Title 24-A, section 1494: Required contract provisions", "url": "https://legislature.maine.gov/legis/statutes/24-A/title24-Asec1494.html" }
  ]
}
---
Embedding insurance into a checkout, app or marketplace means handing part of a regulated activity to a partner. Before you sign anything, work through these eight checks so you know who is actually licensed, who carries the risk if something goes wrong, and what happens to your customers' data.

## 1. Work out who needs to be licensed, and who holds that licence

Insurance distribution is a regulated activity almost everywhere, but the party embedding the product rarely needs its own licence. Instead, most embedded deals work through a licensed principal: an insurer, broker or appointed/ancillary intermediary whose permissions cover the sale. The European Commission's overview of the Insurance Distribution Directive (IDD) is explicit that the directive "applies to all sellers of insurance products," including "businesses offering insurance as an add-on to products and services proposed by them" — its own examples are travel agencies selling travel cover and appliance retailers selling theft and damage cover. That is the embedded-insurance model in regulatory language. Ask your prospective partner to name, in writing, which entity actually holds the licence or registration, and whether your business sits inside that licence as a representative or ancillary intermediary, or stands entirely outside it.

## 2. Check the licence actually covers your product and your markets

A licence for one type of cover, or one country, does not automatically extend to another. Confirm the licence or registration covers: the specific insurance class you are embedding (travel, device, income protection, and so on), every country you plan to sell into, and the sales channel you are using (online, in-app, point of sale). Insurance licensing is market by market. Singapore's Monetary Authority requires insurance brokers to be "registered by MAS unless otherwise exempted," and only "companies incorporated in Singapore can apply for registration as an insurance broker" — an overseas partner cannot simply extend a UK or EU licence to cover Singapore customers. Treat each market as a separate check, not an assumption.

## 3. Understand whether you are becoming a tied representative

Many embedded deals make the retailer, platform or app itself part of the regulated chain, not just a shopfront. In the UK this is the "appointed representative" (AR) model; the EU's ancillary-intermediary category works similarly. Either way, the arrangement needs to be documented, and you need to know exactly what activities you are now authorised to carry out (displaying a quote, taking payment, giving advice) versus what remains with the principal. Read your own documentation role carefully: an AR that strays into giving advice it is not authorised to give creates risk for both parties.

## 4. Read the distribution agreement for who carries regulatory responsibility

The written agreement, not the pitch deck, is what determines liability if a sale goes wrong. For an AR-style relationship, the licensed principal typically retains formal regulatory responsibility for the conduct of its representatives. That makes the principal's own track record your problem too. A UK regulator's thematic review of principals and their appointed representatives in general insurance found that, among the firms it examined in detail, more than half "could not consistently demonstrate that they had effective risk management and control frameworks," and a third showed "examples of potential mis-selling and customer detriment," issues that in several cases "the principal" itself had not previously identified. That review is historical, but the lesson is current: ask a prospective partner for evidence of how it actually oversees the business sold under its name, not just a statement that oversight exists.

## 5. Check whether your partner has real underwriting or claims authority

Some embedded-insurance partners are pure distributors with no authority beyond introducing business. Others are managing general agents (MGAs) with delegated authority to underwrite risk, bind cover or pay claims on an insurer's behalf. US state law typically defines an MGA by the scale and type of authority it holds; Maine's statute, for example, measures it partly by producing underwriting business worth 5% or more of an insurer's policyholder surplus in a quarter, combined with authority to "adjust or pay claims" or "negotiate reinsurance." An MGA with real delegated authority can usually move faster, price more flexibly, and settle claims more directly, but it also means you are relying on the underlying insurer's oversight of that MGA rather than dealing with the insurer directly. Ask which model you are getting, and ask to see the underwriting authority's limits, not just its existence.

## 6. Get the written contract, and check it sets out responsibilities clearly

Where an MGA-style partner is involved, regulators in several US states require a written contract between the MGA and the insurer setting out each party's responsibilities before any business can be placed. Maine's statute lists minimum provisions a sound contract should cover: grounds for termination, regular accounting and remittance of funds, access to records for the insurer (and the regulator), and clear underwriting guidelines covering maximum premium volume, risk types, liability limits and territory. You are not a party to that contract, but you can ask to see evidence it exists and covers the product you are embedding, since a partner operating without one is operating outside the rules that govern it.

## 7. Nail down the data-sharing terms before you connect any systems

Embedded insurance usually means sharing customer, transaction or claims data between your systems and your partner's, often in real time. Before integration, get clear written terms on: what data is shared and why, who owns it, how long it is retained, what happens to it if the partnership ends, and how claims data flows back to you (if at all) for service and support purposes. Treat this as a data-protection exercise as much as a commercial one, and involve whoever handles data protection at your company before any pipes are connected, not after.

## 8. Plan your exit before you need one

Ask what happens to in-force policies, ongoing claims and customer data if the partnership ends, the underwriter changes, or the partner loses its licence or registration. A credible partner will have a wind-down or transition plan already written down. If they cannot describe one, that is itself useful information.

Every insurtech in [The Fintech Roster directory](/directory/insurtech/) lists its licence or regulatory status with the date we last checked it. Browse the [full directory](/directory/) to compare options, or [send us a brief](/#brief) describing what you are building and we will point you to checked partners.

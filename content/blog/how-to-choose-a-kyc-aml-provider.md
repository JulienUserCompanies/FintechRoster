---
{
  "title": "How to choose a KYC/AML provider: a checklist for compliance teams",
  "description": "A seven-step checklist for picking a KYC/AML vendor: watchlist coverage, reliance rules, outsourcing obligations, audit trails and an exit plan.",
  "date": "2026-12-05",
  "sector": "Regtech",
  "kind": "how-to",
  "answer": "Before you sign with a KYC/AML provider, map the jurisdictions and watchlists you must screen against, confirm exactly which sanctions, PEP and adverse-media sources it covers and how fast it updates them, work out whether the arrangement counts as reliance on a third party or as outsourcing a critical function (the rules differ), get the contract to cover audit and access rights, business continuity and an exit plan, and ask how the tool documents its decisions for your regulator and your own audit trail.",
  "faq": [
    { "q": "Is using a KYC/AML software vendor the same as \"reliance on a third party\" under FATF Recommendation 17?", "a": "Not usually. FATF's interpretive note to Recommendation 17 says the reliance regime does not apply to outsourcing or agency relationships; it applies when another regulated institution has an existing relationship with the customer and performs customer due diligence on your behalf. Buying screening or monitoring software that your own staff operate is normally outsourcing, not reliance, so different rules and documentation apply." },
    { "q": "What conditions does FATF Recommendation 17 set for relying on a third party's CDD?", "a": "The relying institution must immediately obtain the customer due diligence information the third party holds, be satisfied that copies of the underlying documents will be made available from the third party on request without delay, and be satisfied the third party is itself regulated, supervised or monitored for CDD and record-keeping in line with Recommendations 10 and 11. Ultimate responsibility for CDD stays with the institution that relies on the third party." },
    { "q": "Does outsourcing a compliance function reduce the firm's own responsibility?", "a": "No, under the outsourcing frameworks most regulators use. The UK's FCA Handbook, for example, states in SYSC 8.1.6R that a firm outsourcing a function remains fully responsible for discharging its regulatory obligations, and that outsourcing must not result in senior management delegating away their own responsibility." },
    { "q": "How often are sanctions lists updated, and does that affect which vendor I choose?", "a": "Lists are not updated on a fixed public schedule; regulators publish changes as designations happen. The US Treasury's OFAC, for instance, publishes archived delta (change) files and offers a downloadable, machine-readable dataset so systems can pick up changes as they are published, rather than on a calendar. Ask any vendor how quickly its own screening data reflects a new designation after the regulator publishes it." }
  ],
  "sources": [
    { "title": "FATF Recommendation 17: Reliance on third parties (and Interpretive Note)", "url": "https://cfatf-gafic.org/cfatf-training/383.html?task=view" },
    { "title": "FATF: High-Risk Jurisdictions subject to a Call for Action, 30 October 2026", "url": "https://www.fatf-gafi.org/en/publications/High-risk-and-other-monitored-jurisdictions/call-for-action-october-2026.html" },
    { "title": "FCA Handbook: SYSC 8 Outsourcing (PRA Rulebook mirror)", "url": "https://prarulebook.co.uk/pra-rules/sysc-senior-management-arrangements-systems-and-controls-sourcebook/sysc-8-outsourcing/26-04-2013?p=1" },
    { "title": "US Treasury OFAC: Sanctions List Service", "url": "https://ofac.treasury.gov/sanctions-list-service" }
  ]
}
---
A KYC/AML provider sits in the middle of your compliance programme, so a weak choice shows up later as a missed sanctions hit, a regulator asking why a file can't be reproduced, or a scramble to replace a system mid-contract. The seven checks below work for a screening tool, an identity-verification platform or a managed outsourced CDD service, in any market.

## 1. Map your jurisdictions and watchlists before you look at vendors

Start from your own footprint, not the vendor's marketing page. List every country you onboard customers or route payments through, and the sanctions and AML regimes that apply there. Some jurisdictions carry extra weight: FATF's [High-Risk Jurisdictions subject to a Call for Action](https://www.fatf-gafi.org/en/publications/High-risk-and-other-monitored-jurisdictions/call-for-action-october-2026.html), last updated 30 October 2026, calls on members to apply countermeasures toward North Korea and Iran, and enhanced due diligence toward Myanmar. A vendor serving a global customer base should be able to show you how it flags exposure to these jurisdictions specifically, not just a generic "high risk" score.

## 2. Confirm exactly which lists it screens, and how current they are

Ask for the precise list of sanctions regimes (UN, OFAC, EU, UK OFSI and any others relevant to you), PEP databases and adverse-media sources covered, and get it in writing rather than a sales deck summary. For the US list alone, the Treasury's [OFAC Sanctions List Service](https://ofac.treasury.gov/sanctions-list-service) separates the Specially Designated Nationals (SDN) list from a consolidated set of "Non-SDN" lists, offers a downloadable, customisable dataset, and publishes an archive of delta (change) files rather than updating on a fixed calendar. Ask your vendor how quickly a new designation on a primary source like this reaches its own screening data, and whether you can see that lag measured, not just promised.

## 3. Work out whether this is reliance, or outsourcing — the obligations differ

These two arrangements look similar but carry different rules. FATF's interpretive note to [Recommendation 17](https://cfatf-gafic.org/cfatf-training/383.html?task=view) is explicit that the reliance regime "does not apply to outsourcing or agency relationships" — it is meant for cases where another regulated institution already has a relationship with the customer and performs CDD on your behalf. If you are instead buying a tool that your own staff run, or paying a vendor to execute your CDD process for you without an existing customer relationship of its own, you are very likely outsourcing a function, and your own regulator's outsourcing rules apply instead.

## 4. If it is reliance, check the third party against FATF's four conditions

Where you are genuinely relying on another regulated institution's CDD (for example, an introducer or an agent), Recommendation 17 sets four tests: you must be able to obtain the CDD information immediately; you must be satisfied that copies of the underlying identification documents will be made available from the third party on request without delay; the third party must itself be regulated, supervised or monitored for CDD and record-keeping in line with Recommendations 10 and 11; and the third party's location carries its own country-risk weighting. Crucially, Recommendation 17 states that ultimate responsibility for CDD stays with your institution — reliance moves the work, not the accountability.

## 5. If it is outsourcing, follow your regulator's outsourcing rules

Most regulators treat compliance software and managed CDD services as outsourcing, with their own due-diligence and contract requirements. The UK's FCA Handbook is a useful illustration of the pattern: SYSC 8.1.6R states that a firm outsourcing a function "remains fully responsible for discharging all of its obligations under the regulatory system," and that outsourcing "must not result in the delegation by senior personnel of their responsibility." SYSC 8.1.7R requires "due skill and care and diligence" in selecting, managing and ending the arrangement, and SYSC 8.1.8R lists specific things the firm must check or secure: the provider's ability and capacity to do the job, a way to assess its ongoing performance, the firm's own retained expertise to supervise it, disclosure of anything that could affect its performance, and the ability to terminate without harming continuity of service. Ask any regulator-facing vendor to confirm it can meet an equivalent list in your own jurisdiction.

## 6. Get audit rights, access and continuity into the contract

Carry the due-diligence questions above into the written agreement itself. SYSC 8.1.8R also expects the firm, its auditors and its regulator to have effective access to the provider's data and premises, the provider to cooperate with the regulator, confidentiality protections for client information, and a contingency plan for disaster recovery on both sides. Whatever your jurisdiction, treat these as the minimum: audit and access rights, a confidentiality clause, a tested continuity plan and a clear statement of who notifies the regulator about the arrangement.

## 7. Ask how it documents a decision, and plan your exit before you sign

For both reliance and outsourcing arrangements, you need to reproduce why a case was cleared or escalated, months or years later, for your own quality assurance and for a regulator. Ask the vendor to show you an actual case file: what data it used, what score or match it produced, and what a reviewer saw and decided. Finally, before signing, agree how you would leave: how your data is exported, in what format, and over what notice period, so a termination clause that looks fine on page one doesn't become a migration crisis on page ninety.

## Keep a comparable record

Score every provider against the same seven points in a simple table, and keep the vendor's written answers with the contract, not just the sales conversation. The cheapest or fastest-to-deploy option rarely wins once reliance status, outsourcing obligations and audit-trail quality are weighed properly.

Browse checked compliance and screening providers in [The Fintech Roster's regtech directory](/directory/regtech/), see [every sector in the directory](/directory/), or [send us a brief](/#brief) and we will point you to providers that fit your markets and volumes.

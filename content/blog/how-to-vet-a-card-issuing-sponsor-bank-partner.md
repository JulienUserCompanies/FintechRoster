---
{
  "title": "How to vet a card-issuing or sponsor-bank partner: BIN sponsorship and compliance splits",
  "description": "A buyer's checklist for card-issuing and BIN sponsorship deals: who holds the BIN, who runs the programme, and where compliance responsibility actually sits.",
  "date": "2026-12-20",
  "sector": "Paytech",
  "kind": "how-to",
  "answer": "A card programme usually has three separate roles: the sponsor (or issuing) bank that owns the BIN and carries the banking licence, the program manager that runs day-to-day operations, and the issuer processor that connects to the card networks and keeps the system of record. Before you sign, get these roles named in writing, confirm the sponsor bank keeps real oversight and audit rights over the others, and check that the written agreement sets out who owns BSA/AML monitoring, fraud liability, reserves, and what happens if your program manager or processor fails.",
  "faq": [
    { "q": "What is BIN sponsorship?", "a": "A Bank Identification Number (BIN) is the digit sequence on a card that identifies the bank responsible for it. Only a licensed bank can hold a BIN, so a fintech that wants to issue cards needs a 'BIN sponsor': a bank that puts its licence and network membership behind the programme." },
    { "q": "Is a program manager the same as a processor?", "a": "No. Visa's own partner guidance describes an issuer processor as the technical connection to the bank and the card networks, keeping the system of record and authorizing transactions, while a program manager oversees the programme on the sponsor bank's behalf and is typically responsible for its day-to-day running. Many companies offer both functions, but they are distinct roles and a buyer should know which one each vendor is playing." },
    { "q": "If my program manager fails, am I still protected?", "a": "Only if the sponsor bank kept the records, audit rights, and contingency plan that regulators now expect. US banking regulators' 2024 joint statement warns that a bank can 'eliminate or reduce' its own controls by relying too heavily on third parties, and says a bank should plan for transferring accounts, data or activities to another provider if a partner fails." },
    { "q": "Who is legally responsible for compliance failures: the sponsor bank or the program manager?", "a": "The sponsor or issuing bank. US and EU guidance is explicit that outsourcing a function does not outsource responsibility for it: the bank or payment institution remains answerable to its regulator even when a program manager or processor runs the day-to-day work." },
    { "q": "Does it matter whether my provider is a 'full-stack' or 'unbundled' issuer?", "a": "It changes who you need to vet. A full-stack or end-to-end provider combines BIN sponsorship, processing and program management in one contract, so one set of checks covers everything. An unbundled stack means separate contracts with a bank, a processor and a program manager, so you need to confirm each one's role and check how they coordinate before a problem reaches you." }
  ],
  "sources": [
    { "title": "Visa: What partners do I need? (BIN sponsors, issuer processors, program managers)", "url": "https://partner.visa.com/site/partner-types.html" },
    { "title": "Federal Reserve, FDIC, OCC: Joint Statement on Banks' Arrangements with Third Parties to Deliver Bank Deposit Products and Services (25 July 2024)", "url": "https://federalreserve.gov/newsevents/pressreleases/files/bcreg20240725c1.pdf" },
    { "title": "FDIC/FFIEC: Interagency Guidance to Issuing Banks on Applying Customer Identification Program Requirements to Holders of Prepaid Cards (FIL-21-2016)", "url": "https://www.fdic.gov/sites/default/files/2024-03/fil16021a.pdf" },
    { "title": "EBA: Final Report on Guidelines on outsourcing arrangements (EBA/GL/2019/02)", "url": "https://www.eba.europa.eu/sites/default/documents/files/documents/10180/2551996/38c80601-f5d7-4855-8ba3-702423665479/EBA%20revised%20Guidelines%20on%20outsourcing%20arrangements.pdf" },
    { "title": "MAS: Guidelines on Outsourcing (Financial Institutions Other than Banks)", "url": "https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing-financial-institutions-other-than-banks" },
    { "title": "Column: Intro to card issuing (BIN, issuing bank, program manager, processor roles)", "url": "https://docs.column.com/guides/intro-to-card-issuing" }
  ]
}
---
If you are buying a card programme rather than building a bank, you are really buying into a chain of three or four separate companies, each with a different legal relationship to your customers' money. Before you sign anything, work out who actually holds each role, and get the compliance split written down rather than assumed.

## 1. Map the roles before you map the contract

A card programme typically splits across three roles, and a buyer should name all three before comparing vendors:

- **Sponsor or issuing bank.** Visa's own partner guidance describes the BIN sponsor as "the issuing bank that owns the Bank Identification Number," and says this bank holds cardholder funds and carries the job of "managing risk and local country regulations." Only a licensed, network-member bank can fill this role.
- **Program manager.** Oversees the card programme "on the issuing bank's behalf," per Visa, and is typically responsible for developing, launching and running the programme day to day: customer support, product design, vendor relationships, and front-line fraud and risk management.
- **Issuer processor.** The technical connection to the bank and the networks. It keeps the system of record, manages card issuance, and authorizes transactions in real time.

Some providers are "full-stack" or "end-to-end," combining all three roles under one contract (not available in every region, per Visa). Others are unbundled, meaning you may be contracting with a bank, a processor and a program manager separately, or with a program manager that has its own contracts with a bank and processor behind the scenes. Ask for an org chart, not just a pitch deck: get the actual legal entity behind each role, and whether any of them subcontracts further.

## 2. Confirm the sponsor bank keeps real oversight, not just a logo

Regulators on both sides of the Atlantic have made the same point in different words: outsourcing a function does not outsource responsibility for it.

In the US, the Federal Reserve, FDIC and OCC's July 2024 joint statement on bank-third-party deposit arrangements warns that a bank relying heavily on third parties can "eliminate or reduce a bank's crucial existing controls," and states plainly that "the bank remains responsible for failure to comply with applicable requirements" even when functions are shared with a third party. The statement flags a lack of "sufficient access by a bank to the deposit and transaction system of record" as a specific risk to watch for.

In the EU, the European Banking Authority's Guidelines on outsourcing arrangements apply the same principle to payment and e-money institutions: "the final responsibility for outsourcing always remains with the institution," and the institution's management body "remains responsible for that institution and all of its activities, at all times" — a responsibility the guidelines say "can never be outsourced."

As a buyer, ask your program manager or processor directly: does the sponsor bank have its own staff reviewing your programme, independent of the program manager's reporting? Or is the bank's oversight effectively outsourced back to the company it is supposed to be supervising? If you cannot get a clear answer, treat that as a warning sign.

## 3. Check the written agreement covers the specific items regulators look for

A verbal understanding of "who does what" is not enough. The US interagency guidance on prepaid card programmes sets out what a contract between an issuing bank and a third-party program manager should cover at minimum, including giving the bank "immediate access" to customer-identification information and an audit right over the program manager. The EBA's outsourcing guidelines, for functions judged "critical or important," call for the written agreement to cover audit and access rights for both the institution and its regulator, conditions for any further sub-outsourcing (which needs advance notice, and a right for the institution to terminate if it increases risk), and "appropriate plans for the exit from outsourcing arrangements."

When you review a program manager's or processor's contract with its sponsor bank (ask to see a redacted copy, or at least a summary), look for:

1. **Audit and access rights** for the sponsor bank, and in the EU for the relevant regulator, over the program manager's and processor's books and systems.
2. **Sub-outsourcing controls** — does the program manager use further subcontractors, and does the sponsor bank know and have a veto?
3. **An exit or contingency plan** describing what happens to your cardholders' accounts and data if the program manager or processor fails, including a path to move the programme to another provider.

## 4. Separate compliance ownership from day-to-day operations

Compliance and operations are not the same split as "bank versus everyone else." In practice, responsibilities are usually shared, so get each one assigned in writing:

- **BSA/AML, KYC and sanctions screening**: the sponsor bank is ultimately responsible under US and EU rules, but typically asks the program manager to supply customer data and run first-line monitoring, with the bank setting policy and reviewing results.
- **Fraud losses and chargebacks**: program managers often carry operational losses and network fees, including penalties for missed response windows to network disputes, under their contract with the processor and bank.
- **Reserves and financial backing**: ask what capital or reserve requirement applies if the program manager's own losses exceed its resources, since an under-capitalised program manager is a risk to your programme even if the sponsor bank is solid.
- **Card production, fulfilment and customer support**: usually the program manager's job, but confirm who is liable if a fulfilment delay or support failure breaches your contract with your own customers.

## 5. Ask for the regulatory register, not just a reference call

A sponsor bank's own regulatory status is checkable public information. In the UK and EU, a card-issuing arrangement can also run through a principal-and-agent or appointed-representative structure under payment services law, where the principal firm remains fully answerable for its agent's conduct. In Singapore, MAS's Guidelines on Outsourcing apply to Major and Standard Payment Institutions, including card and e-money licensees, and set MAS's expectations for any institution entering an outsourcing arrangement. Wherever your sponsor bank is based, confirm its licence is current using the relevant public register — see [how to check if a payment company is licensed](/blog/how-to-check-if-a-payment-company-is-licensed/) for the UK, EU, US and Singapore registers to search.

## 6. Put it together before you sign

Before committing to a card-issuing deal, you should be able to answer, in writing: which entity owns the BIN and the banking licence; which entity runs daily operations; which entity connects to the networks; who owns AML/KYC policy versus execution; who carries fraud losses; and what the exit plan looks like if any party in the chain fails. If a prospective partner cannot produce clear answers to all six, treat that as a bigger risk than the pricing sheet.

Every paytech and banking-as-a-service provider in [The Fintech Roster directory](/directory/paytech/) is listed with its regulatory status and the date we last checked it. If you are comparing card-issuing or BIN sponsorship partners, [send us a brief](/#brief) and we will point you to checked options, or browse [the full directory](/directory/) across all four sectors.

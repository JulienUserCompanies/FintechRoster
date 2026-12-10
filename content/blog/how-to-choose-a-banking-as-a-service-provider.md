---
{
  "title": "How to choose a banking-as-a-service provider: licences, sponsor banks and safeguarding",
  "description": "A step-by-step way to evaluate a BaaS provider's sponsor-bank relationship, licensing and fund safeguarding before you build your product on it.",
  "date": "2026-12-10",
  "sector": "Paytech",
  "kind": "how-to",
  "answer": "A banking-as-a-service (BaaS) provider sits between your product and the regulated bank or e-money institution that actually holds customer funds. Before signing, identify the exact licensed entity at the bottom of the chain, ask for its own regulatory registration (not just the BaaS platform's marketing claims), confirm how and how often customer-fund records are reconciled between the program manager and the bank, and check what happens to your customers' money and data if the BaaS provider itself fails. The 2024 collapse of Synapse Financial Technologies, which left thousands of end users locked out of funds for months, shows what goes wrong when these checks are skipped.",
  "faq": [
    { "q": "Is a BaaS provider itself a licensed bank?", "a": "Usually not. Most BaaS platforms are technology and program-management companies, not banks. The deposits sit at a separate, regulated partner bank or e-money institution, and that bank — not the BaaS platform — is the licensed entity responsible to regulators for the funds." },
    { "q": "Does FDIC insurance protect me if the BaaS provider fails?", "a": "FDIC insurance protects against the failure of the insured bank holding the deposits, not against the failure of a nonbank third party such as a BaaS platform. US regulators have stated plainly that deposit insurance 'does not protect against losses resulting from the failure of the third party.'" },
    { "q": "What is an FBO or omnibus account, and why does it matter?", "a": "Many BaaS arrangements pool end-customer funds in a single omnibus account at the partner bank, held 'for the benefit of' (FBO) all the underlying users. The bank's own records then need a reliable way to show which portion belongs to which end user — if that record-keeping breaks down, individual customers can be left waiting for a reconciliation before they get their money back." },
    { "q": "What happened in the Synapse collapse?", "a": "Synapse Financial Technologies was a BaaS middleware company connecting fintech apps to several partner banks. The CFPB's 2025 complaint alleges Synapse's own records of what it owed end users did not match what the partner banks actually held, leaving thousands of consumers without access to their money for weeks or months after Synapse's 2024 bankruptcy." },
    { "q": "What UK safeguarding rules apply to a payments or e-money-based BaaS product?", "a": "UK payment and e-money institutions must run daily safeguarding reconciliations, keep a resolution pack, and — above a funds threshold — arrange an annual safeguarding audit under the FCA's Supplementary Regime, in force since 7 May 2026. The FCA has not adopted a statutory trust over safeguarded funds under this regime." }
  ],
  "sources": [
    { "title": "Federal Reserve, FDIC and OCC: Joint Statement on Banks' Arrangements with Third Parties to Deliver Bank Deposit Products and Services (25 July 2024)", "url": "https://fdic.gov/joint-statement-third-party-deposit-products.pdf" },
    { "title": "CFPB v. Synapse Financial Technologies, Inc. — adversary complaint (21 August 2025)", "url": "https://files.consumerfinance.gov/f/documents/cfpb_synapse-financial-technologies_complaint_2025-08.pdf" },
    { "title": "FCA: PS25/12 — Safeguarding clients' funds, a new regime for payments and e-money firms (August 2025)", "url": "https://www.fca.org.uk/publication/policy/ps25-12.pdf" },
    { "title": "FCA: Handbook SYSC 8.1 — outsourcing requirements", "url": "https://www.handbook.fca.org.uk/handbook/SYSC/8/1.html" }
  ]
}
---
Banking-as-a-service (BaaS) lets a fintech, marketplace or software company offer bank accounts, cards or payments without becoming a bank itself. A BaaS "program manager" or platform handles the software, while a regulated bank or e-money institution underneath actually holds the money and answers to regulators for it. That layered structure is also where things go wrong: the 2024 collapse of BaaS middleware provider Synapse Financial Technologies left thousands of end users locked out of their money for weeks or months, according to a 2025 complaint filed by the US Consumer Financial Protection Bureau. The seven steps below help you evaluate a BaaS provider before your product — and your customers' money — depends on it.

## 1. Map the full chain down to the licensed entity

A BaaS pitch deck usually shows one logo. Behind it there is almost always a separate chain: your contract is with a program manager or platform, which in turn has an agreement with one or more partner banks or e-money institutions that are actually licensed to hold deposits or e-money. Ask the provider, in writing, to name every entity in that chain and which one is the regulated bank or e-money institution. If a provider cannot or will not answer this clearly, that is itself a warning sign.

## 2. Check the partner bank's own licence, not just the platform's marketing

Once you have the partner bank's name, verify its licence independently. In the UK and EU, search the FCA Financial Services Register or the EBA's register of payment and e-money institutions. In the US, check the bank's FDIC certificate on the FDIC's BankFind tool, since "FDIC insured" claims made by a nonbank platform are not a substitute for confirming the underlying bank is genuinely insured and in good standing. In Singapore, use the MAS Financial Institutions Directory. Confirm the licence **type** covers what you plan to offer — card issuing, e-money, payment initiation — not just that a licence exists.

## 3. Ask how customer funds are recorded and reconciled

Most BaaS deposit programs pool end-customer funds into a single account at the partner bank, held "for the benefit of" (FBO) all underlying users — sometimes called an omnibus account. The partner bank's own records then need to show reliably which share of that pooled balance belongs to which end user. US federal banking regulators have warned that when a bank lacks adequate access to the "deposit and transaction system of record," that can "impair the bank's ability to determine its deposit obligations" and delay customers getting their funds. Ask your BaaS provider directly: who keeps the ledger of individual balances, how often is it reconciled against the partner bank's own records, and who is contractually responsible if the two disagree.

## 4. Understand what deposit insurance actually covers

Deposit insurance, where it applies, protects against the failure of the **insured bank** holding the funds — not against the BaaS platform itself failing. US regulators have stated this directly: insurance "does not protect against losses resulting from the failure of the third party." Before you tell your own customers their funds are "FDIC insured" or equivalent, confirm with the partner bank exactly what pass-through coverage requires, since regulators treat marketing that omits this distinction as potentially misleading.

## 5. Read the safeguarding rules that apply in your market

If your product is a UK or EU payment account or e-money wallet rather than a US-style bank deposit, safeguarding rules — not deposit insurance — are what protects customer funds. In the UK, the FCA's Supplementary Safeguarding Regime, in force since 7 May 2026, requires daily reconciliations, a maintained "resolution pack" of records needed to return funds quickly if the firm fails, and — above a funds threshold — an annual independent safeguarding audit. The FCA found an average shortfall of 65% in funds owed to clients at firms that became insolvent between 2018 and 2023, which is why these checks matter in practice, not just on paper. Ask your BaaS or e-money partner for evidence of its most recent safeguarding audit, not just a description of its policy.

## 6. Ask what happens to your product if the BaaS provider itself fails

Your contract with a program manager is separate from the program manager's own arrangement with the partner bank. If the program manager — the BaaS middleware layer — fails, as Synapse did in 2024, your customers' funds may still technically sit at a solvent bank, but you may lose the operational ability to move or even see that money until the failure is sorted out. US banking regulators recommend that banks maintain contingency plans covering "the transfer of the relevant accounts, data, or activities to another entity" if a third party fails. Ask your BaaS provider whether such a contingency plan exists, and whether your contract gives you the right to migrate end-customer accounts directly to the partner bank, or to a new provider, without the partner bank's cooperation being optional.

## 7. Put due diligence in writing and revisit it

Banking regulators expect the banks in a BaaS chain to run due diligence "of sufficient scope and depth" on their partners and to monitor them on an ongoing basis, not just at onboarding. As a buyer, you should do the same to your BaaS provider: request its latest safeguarding or reconciliation audit, its FDIC or FCA registration details, and a description of its contingency arrangements, and repeat the request at renewal. Keep a dated record of what you were shown. If a provider's licensing arrangement or partner bank changes, that is a material change to your own product's risk, not just theirs.

Every provider in [The Fintech Roster directory](/directory/paytech/) is shown with its regulator and licence type, checked on a stated date. If you are evaluating banking-as-a-service partners for a new product, [send us a brief](/#brief) and we will point you to checked options.

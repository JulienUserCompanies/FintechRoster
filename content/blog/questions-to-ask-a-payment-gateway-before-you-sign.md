---
{
  "title": "7 questions to ask a payment gateway before you sign: fees, settlement, reserves, chargebacks and licences",
  "description": "Seven questions to put to any payment gateway or acquirer before signing, covering licences, pricing, settlement, reserves, chargebacks, PCI DSS and termination.",
  "date": "2026-12-05",
  "sector": "Paytech",
  "kind": "listicle",
  "answer": "Before you sign with a payment gateway, ask which licensed entity you contract with, how the price is built (interchange plus scheme fees plus a markup, or one blended rate), when funds settle and how they are protected until then, whether a reserve will be held and on what terms, how disputes and card-scheme fraud monitoring are handled, whether it will share its PCI DSS Attestation of Compliance and responsibility matrix, and what happens to your account and your money if it terminates you.",
  "faq": [
    { "q": "What is the difference between interchange-plus and blended pricing?", "a": "Interchange-plus pricing passes through the card issuer's interchange fee and the card scheme fees separately and adds the provider's own markup. Blended pricing folds all of these into one rate. Interchange-plus is easier to audit; blended is simpler to forecast. Ask for both quotes and compare them on your real card mix." },
    { "q": "Can a payment gateway hold back part of my money?", "a": "Many acquirers hold a reserve, a share of your takings kept back to cover future refunds and chargebacks. Ask before signing whether a reserve applies, how it is calculated, when it is released, and what events let the provider introduce or raise one later." },
    { "q": "What evidence of PCI DSS compliance should a gateway give me?", "a": "The PCI Security Standards Council expects a third-party service provider to give customers its Attestation of Compliance on request, covering the services you use, and to say which PCI DSS requirements it is responsible for and which remain yours." },
    { "q": "What is the MATCH list?", "a": "MATCH is Mastercard's system where acquirers record merchants they have terminated, with a reason code. Mastercard says acquirers query it before signing a merchant agreement, so being added can make it harder to open a new account." }
  ],
  "sources": [
    { "title": "EUR-Lex: Fees for card-based payments (summary of Regulation (EU) 2015/751)", "url": "https://eur-lex.europa.eu/EN/legal-content/summary/fees-for-card-based-payments.html" },
    { "title": "Payment Systems Regulator: The IFR", "url": "https://www.psr.org.uk/our-work/card-payments/the-ifr/" },
    { "title": "Federal Reserve: Regulation II (Debit Card Interchange Fees and Routing)", "url": "https://www.federalreserve.gov/paymentsystems/regii-about.htm" },
    { "title": "FCA: Safeguarding requirements for payment institutions and e-money institutions", "url": "https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements" },
    { "title": "Visa: Visa Acquirer Monitoring Program fact sheet (2025)", "url": "https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf" },
    { "title": "PCI SSC FAQ: What evidence is a TPSP expected to provide to customers?", "url": "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/What-evidence-is-a-TPSP-expected-to-provide-to-customers-to-demonstrate-PCI-DSS-compliance" },
    { "title": "PCI SSC FAQ: What is an Attestation of Compliance?", "url": "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/what-is-an-attestation-of-compliance" },
    { "title": "Mastercard Developers: MATCH Pro documentation", "url": "https://developer.mastercard.com/match/documentation/" }
  ]
}
---
A payment gateway contract looks like a pricing page, but most of the risk sits elsewhere: who holds your money, when you get it, what can be held back, and what happens when a customer disputes a charge. The seven questions below work whether you are talking to a gateway, a full-stack acquirer or a payment facilitator, and in any market. Ask them in writing and keep the answers with the contract.

## 1. Which licensed entity will I actually contract with?

Payment brands often operate through several legal entities, each licensed in a different country. Ask for the **legal name**, **regulator** and **licence or registration number** of the entity on your order form, and for the entity that will hold your funds if it is a different one.

Then check those details yourself on the regulator's public register. Our guide to [checking if a payment company is licensed](/blog/how-to-check-if-a-payment-company-is-licensed/) walks through the UK, EU, US and Singapore registers step by step. If the provider relies on a partner bank or acquirer, ask for that partner's name too.

## 2. How is the price built, and can I see each layer?

Card acceptance pricing has three layers: the **interchange fee** paid to the card issuer, the **card scheme fees**, and the provider's own **markup**. Ask whether you will be quoted interchange-plus (each layer shown separately) or one blended rate, and request a sample statement.

Some of these layers are regulated, which helps you sanity-check a quote:

- In the EU, [Regulation 2015/751](https://eur-lex.europa.eu/EN/legal-content/summary/fees-for-card-based-payments.html) caps interchange at 0.2% of the transaction value for consumer debit cards and 0.3% for consumer credit cards.
- The UK kept the same caps after Brexit. The [Payment Systems Regulator](https://www.psr.org.uk/our-work/card-payments/the-ifr/) notes that UK-EU cross-border consumer card payments are no longer covered by either cap, and that acquirers must tell merchants the cost of accepting different card brands and categories.
- In the US, the Federal Reserve's [Regulation II](https://www.federalreserve.gov/paymentsystems/regii-about.htm) limits debit interchange for large issuers and requires debit cards to be routable over at least two unaffiliated networks. Ask whether the provider routes debit to the cheaper network.

Also ask about fees outside the rate card: refunds, chargebacks, currency conversion, monthly minimums, PCI fees and early termination.

## 3. When will I be paid, and where is my money until then?

Ask for the **settlement schedule** (how many days after a sale funds reach your bank account), the **cut-off time** for each day, and whether payouts are delayed for new accounts, weekends or certain currencies.

Then ask how your funds are protected while the provider holds them. In the UK, for example, the [FCA](https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements) requires payment and e-money institutions to safeguard customer funds against insolvency, either by keeping them segregated or by covering them with an insurance policy or comparable guarantee, and to reconcile and report on them regularly. Other regulators have their own rules, so ask the provider to describe its method in plain words.

## 4. Will you hold a reserve, and on what terms?

A reserve is part of your takings that the provider keeps back to cover future refunds and chargebacks. It can be fixed, rolling (a percentage of each day's sales, released after a set period) or imposed later if your risk profile changes.

Ask for answers in the contract, not on a sales call:

- whether a reserve applies at sign-up, and its size and release period;
- which events let the provider add or raise a reserve later (a spike in disputes, a change of business model, long delivery times);
- how much notice you get, and how long funds are held after the contract ends.

A reserve you did not plan for can cause a cash-flow problem very quickly, especially for subscription, travel or pre-order businesses.

## 5. How do you handle disputes and card-scheme fraud monitoring?

Ask how chargebacks are notified, how long you have to respond, what evidence the provider submits for you, and what each dispute costs.

Then ask how the provider tracks your ratios against card-scheme programmes. Visa's [Acquirer Monitoring Program fact sheet](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) describes a single global programme that counts reported fraud plus disputes against settled card-not-present transactions. It lists an "excessive" merchant level of 220 basis points in most regions, with a footnote saying this falls to 150 basis points in Asia-Pacific, Canada, the EU and the US from 1 April 2026, plus minimum monthly counts. A good provider will tell you where you stand before a scheme does.

## 6. Can I see your PCI DSS Attestation of Compliance and responsibility matrix?

If the gateway stores, processes or transmits card data for you, it is a third-party service provider under PCI DSS. The [PCI Security Standards Council](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/What-evidence-is-a-TPSP-expected-to-provide-to-customers-to-demonstrate-PCI-DSS-compliance) expects it to give customers its **Attestation of Compliance (AOC)** on request, covering the services you use, and to set out which requirements it handles and which stay with you. A responsibility matrix is one way to do that.

An [AOC](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/what-is-an-attestation-of-compliance) confirms that a Report on Compliance or Self-Assessment Questionnaire has been completed. Check its date, the legal entity named and whether the services in scope match yours.

## 7. What happens if you terminate me?

Ask for the termination clause in plain terms: the notice period, the grounds for immediate termination, how long funds and reserves are held afterwards, and how you can export your data and stored card tokens to a new provider.

Ask too whether termination could lead to a listing on a scheme database. Mastercard's [MATCH Pro documentation](https://developer.mastercard.com/match/documentation/) says the system is mandatory for its acquirers, that terminated merchants are added with a reason code, and that acquirers query it before signing a new merchant agreement. A listing can make it much harder to find a new provider.

## Keep the answers, and compare like for like

Put every answer in a simple table and score providers on the same seven rows. The cheapest headline rate rarely wins once settlement delays, reserves and dispute fees are counted.

Browse checked payment providers in [The Fintech Roster's paytech directory](/directory/paytech/), see [every sector in the directory](/directory/), or [send us a brief](/#brief) and we will point you to providers that fit your markets and volumes.

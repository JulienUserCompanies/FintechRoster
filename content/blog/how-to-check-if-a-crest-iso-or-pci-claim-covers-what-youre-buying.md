---
{
  "title": "How to check if a CREST, ISO or PCI claim actually covers what you're buying",
  "description": "A vendor's security badge may cover only one service, one site or one payment channel. Here's how to check CREST, ISO/IEC 27001 and PCI DSS scope before you rely on it.",
  "date": "2026-12-25",
  "sector": "Regtech",
  "kind": "how-to",
  "answer": "A trade-body or standards-mark claim covers a defined scope, not automatically the whole company. CREST accredits a member company service by service (penetration testing, SOC, threat intelligence and so on), and its own Code of Conduct says a report must say plainly when a service \"is not covered by the Member Company's CREST Accreditation.\" An ISO/IEC 27001 certificate carries a scope statement naming the sites, teams or services it covers, and anything outside that line is not certified. A PCI DSS Attestation of Compliance is scoped to specific systems and payment channels, and the assessing QSA company itself is only authorised to work in the regions PCI SSC lists for it. Before you rely on any of the three, ask the vendor for the certificate or report and check the scope line names the specific service, product, site or channel you are buying \u2014 not just the company.",
  "faq": [
    { "q": "Does a CREST-accredited company guarantee every service it sells is covered?", "a": "No. CREST's own Code of Conduct for member companies (clause 2.2.2) defines accreditation as being granted for a specific Service, such as penetration testing or security operations centres. Clause 3.3.18 requires a report to state explicitly when the work delivered is not covered by the company's CREST accreditation, so ask which named service the vendor is accredited for and check it matches what you are buying." },
    { "q": "If a vendor's ISO/IEC 27001 certificate says \"certified,\" does that cover everything they do for me?", "a": "Not necessarily. Every ISO/IEC 27001 certificate carries a scope statement describing which sites, teams, products or services were audited. A narrow scope, for example one office or one platform, says nothing about work done elsewhere in the same group. Ask for the certificate and read the scope line before assuming it covers the product or data you are handing over." },
    { "q": "Can a QSA company that assessed a vendor in one country assess it everywhere?", "a": "No. PCI SSC's FAQ on QSA authorisation explains that a QSA company's \"Servicing Markets\" listing shows the specific regions or countries it is authorised to perform PCI DSS assessments in, and states that a QSA company must not perform assessments outside those regions. A vendor operating in a country outside its QSA's authorised markets needs a different, properly authorised assessor for that part of the business." },
    { "q": "Does a PCI DSS Attestation of Compliance cover a vendor's whole business?", "a": "An AOC is scoped to the systems, networks and payment channels that were actually assessed, not necessarily every product or service the company sells. A vendor can hold a valid AOC for one payment channel, such as its hosted checkout, while a different channel, such as a mobile SDK or a legacy API, sits outside that scope." }
  ],
  "sources": [
    { "title": "CREST: Code of Conduct, Member Companies (All Consultants), v23.0", "url": "https://www.crest-approved.org/wp-content/uploads/2022/10/code-of-conduct_company-all-consultants_v23_2023-01_web-copy.pdf" },
    { "title": "PCI SSC FAQ 1598: Are ASVs and QSAs considered third-party service providers?", "url": "https://www.pcisecuritystandards.org/faqs/1598/" },
    { "title": "PCI SSC FAQ 1472: How to determine whether a QSA is authorised in all countries in scope", "url": "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/how-can-i-determine-whether-a-qsa-is-authorized-to-perform-pci-dss-assessments-in-all-countries-that-are-in-scope-for-my-company-s-pci-dss-assessment" },
    { "title": "PCI SSC: QSA Qualification Requirements, v3.0", "url": "https://listings.pcisecuritystandards.org/documents/QSA_Qualification_Requirements_v3_0.pdf" },
    { "title": "Heimdal Security: How to read a vendor's ISO 27001 certificate", "url": "https://heimdalsecurity.com/blog/how-read-vendors-iso-27001-certificate/" }
  ]
}
---
A security badge on a vendor's website is a shortcut, and shortcuts hide detail. "CREST-accredited," "ISO 27001 certified" and "PCI DSS compliant" are all real, checkable claims, but each one is scoped: to a service, a site, a system or a country. A badge that is genuine for one part of a vendor's business can be meaningless for the part you are actually buying. Here is how to check the scope behind each of the three marks before you rely on them.

## 1. Start with the document, not the badge

A logo on a website proves nothing by itself. Ask the vendor for the underlying document: the CREST assessment report (or a letter confirming the accreditation it was carried out under), the ISO/IEC 27001 certificate itself, or the PCI DSS Attestation of Compliance. Every genuine claim has a paper trail, and the scope detail you need lives in that document, not in the marketing page that links to it.

## 2. CREST: check which Service the company is accredited for, not just that it holds CREST status

CREST does not accredit a company in general. Its Code of Conduct for member companies defines "Approved" as a company that has been "successfully Accredited for a Service," and lists named Services including penetration testing, intelligence-led testing, incident response, threat intelligence, security operations centres and vulnerability assessment. A company can be accredited for one of these and not another.

The Code is explicit about what happens when it isn't: clause 3.3.18 requires that if a service delivered to you was not itself covered by the company's CREST accreditation, the report "must state that the Services are not covered by the Member Company's CREST Accreditation." So the question to ask a vendor is not "are you CREST accredited?" but "which named Service covers the work you did for us, and can I see that stated in the report?"

It is also worth separating the company's accreditation from any individual's personal CREST certification. The Code notes that a consultant holding a personal certification "may or may not mean that they are a Certificant" in the sense the company-level scheme uses, so a named tester's personal exam pass is not the same thing as the company's own accredited scope.

## 3. ISO/IEC 27001: read the scope statement before you read the logo

An ISO/IEC 27001 certificate is not a blanket statement that a company is "secure." Every certificate carries a scope statement, a line or short paragraph naming the sites, teams, products or services that were actually audited. Security researcher commentary on reading these certificates (via Heimdal Security, citing auditor Simon Green) describes the scope line as something buyers routinely skip past, even though it is the part that tells you what was actually checked: "particular services, teams, locations, or types of information," and nothing outside that.

Treat vague scope wording, such as a certificate that simply says it covers "the entire business" with no further detail, as a prompt to ask more questions rather than as reassurance. The two checks that matter: is the specific service you are buying named in the scope, and is the kind of data you will be sharing with the vendor named in it? If either is missing, the certificate is silent on exactly the part you care about.

## 4. PCI DSS: match the Attestation of Compliance to the payment channel you're using

A PCI DSS Attestation of Compliance documents the result of an assessment against a defined set of systems, networks and payment channels, not automatically every product a payment company sells. A vendor can be validly compliant for its hosted checkout while a separate channel, such as a mobile SDK, a legacy API or a newly acquired platform, was never in scope for that assessment at all. Ask which channel or product the AOC you were given actually covers, and whether the one you are integrating with is the same one.

## 5. Check the assessor is authorised for where the vendor operates

The assessor matters as much as the assessment. PCI SSC's own guidance on QSA authorisation explains that a Qualified Security Assessor company's listing shows its "Servicing Markets," the specific regions or countries PCI SSC authorises it to perform PCI DSS assessments in, separately from its "Place of Business," which is only informational. A QSA company must not perform assessments, or act in a QSA capacity, outside its authorised markets. PCI SSC's QSA Qualification Requirements document reinforces this with a geographic restriction on where a qualified company may work, and shows that related qualifications, such as QSA (P2PE), PA-QSA and PFI, are separate programmes with their own requirements, not interchangeable labels for the same assessor status. If a vendor operates in a country its named QSA is not authorised for, that part of the business needs its own properly authorised assessment.

## 6. Ask for the scope line in writing, every time

Build one habit into vendor due diligence: whenever a CREST, ISO or PCI claim comes up, ask for the scope line in writing and keep a copy with the date you checked it. A badge can stay on a website long after the underlying scope has changed, a certificate has lapsed, or a new product line has launched outside what was ever assessed. The paper trail, not the logo, is what you can actually rely on.

Every company in [The Fintech Roster directory](/directory/regtech/) is checked with its certification and scope on record, not just its badge. If you need a properly scoped regtech or security partner, [send us a brief](/#brief) and we will point you to checked options, or see [the full directory](/directory/) to compare your options.

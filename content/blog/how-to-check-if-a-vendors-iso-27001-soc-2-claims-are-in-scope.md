---
{
  "title": "How to check if a regtech vendor's ISO 27001 or SOC 2 claims actually cover what you're buying",
  "description": "A step-by-step way to read an ISO 27001 scope statement or SOC 2 system description and confirm it covers the product, system and period you're buying.",
  "date": "2026-12-22",
  "sector": "Regtech",
  "kind": "how-to",
  "answer": "An ISO 27001 certificate or SOC 2 report is only as useful as its scope. Before relying on either, find the certificate's scope statement or the report's system description, check that it names the specific product, system or data centre you are buying, confirm which SOC 2 Trust Services Categories were actually tested, check the audit period and type, and read the complementary-user-entity-controls section so you know what you still have to do yourself.",
  "faq": [
    { "q": "Does an ISO 27001 certificate automatically cover every product a vendor sells?", "a": "No. Clause 4.3 of ISO/IEC 27001 requires the organisation to set its own ISMS boundary, and that boundary can be a single product line, one data centre or one business unit rather than the whole company. The certificate's scope statement says which it is." },
    { "q": "Is a SOC 2 report automatically about security, availability and the other Trust Services Categories?", "a": "No. A SOC 2 engagement is built around the categories the service organization chooses to include, usually driven by customer demand, and a report can cover Security alone. Check the system description's own list of in-scope criteria rather than assuming all five apply." },
    { "q": "What's the difference between a SOC 2 Type I and Type II report?", "a": "A Type I report describes whether controls were suitably designed at a single point in time. A Type II report tests whether those controls actually operated effectively over a review period, typically several months to a year, so it carries more assurance." },
    { "q": "What are complementary user entity controls (CUECs)?", "a": "CUECs are controls the SOC 2 system description says the customer is expected to run themselves, such as promptly revoking an offboarded employee's access. The vendor's report assumes these are in place, so missing them can undercut the assurance the report otherwise gives." }
  ],
  "sources": [
    { "title": "Cloud Security Alliance / Schellman: ISO 27001 Certification — How to Determine Your Scope", "url": "https://cloudsecurityalliance.org/articles/iso-27001-certification-how-to-determine-your-scope" },
    { "title": "DataGuard: ISO 27001 Clause 4.3 — How to Determine the Scope of Your ISMS", "url": "https://www.dataguard.com/knowledge/iso-27001/clause-4-3-how-to-determine-the-scope-of-your-isms/" },
    { "title": "ISMS.online: Clause 4.3 — Determining the Scope of the ISMS", "url": "https://www.isms.online/iso-27001/requirements-2013/4-3-determining-scope-information-security-management-system-2013/" },
    { "title": "SANS: An Expert's Guide to Reviewing SOC 2 Reports", "url": "https://www.sans.org/blog/expert-guide-reviewing-soc2-reports" },
    { "title": "Secureframe: What Does a SOC 2 Report Cover?", "url": "https://secureframe.com/hub/soc-2/report-coverage" },
    { "title": "Secureframe: How to Write a SOC 2 System Description", "url": "https://secureframe.com/blog/soc-2-system-description" }
  ]
}
---
A certification badge on a vendor's website tells you almost nothing by itself. ISO 27001 and SOC 2 are both scoped assessments: the organisation being assessed chooses what is inside the boundary, and a lot of what matters to you as a buyer — which product, which data centre, which controls, which time period — sits in documents most buyers never ask to see. Here's how to actually check.

## 1. Start from the scope statement, not the logo

Every ISO 27001 certificate has a scope statement printed on it, and every SOC 2 report opens with a "system description." Both exist for the same reason: to say exactly what was assessed. Ask the vendor for the certificate (which shows the scope statement) and, for SOC 2, the full report rather than a one-page summary letter — a marketing badge or an executive summary strips out the one section you actually need.

## 2. ISO 27001: read what the scope statement actually names

ISO/IEC 27001 Clause 4.3 requires an organisation to "determine the boundaries and applicability" of its information security management system (ISMS), weighing its business context, what interested parties require, and its interfaces and dependencies with other organisations and suppliers. Critically, that boundary does not have to be the whole company. Guidance on scoping the standard describes the boundary as something that "can range from the limits of information systems to organizational restrictions to physical boundaries," and explicitly notes that when a customer wants a single product or service certified, a vendor may "initially scope the ISMS around that product or service" alone.

So when you read the scope statement, check it names:

1. The specific **product, application or service line** you are buying, not just the parent company.
2. The **locations or data centres** that store or process your data.
3. Any **exclusions** — anything the vendor has deliberately left outside the boundary, which should be justified and should not quietly cover the part of the service you depend on.

A certificate that only names "Example Corp" with no product or system detail may still be genuine, but it tells you the company has *an* ISMS somewhere — not that the product you're buying sits inside it.

## 3. SOC 2: find the system description and read what it actually covers

A SOC 2 report's system description is the section that, as one audit-focused guide puts it, "outlines the actual scope of the SOC 2 examination covered." It typically includes the services provided, the system's components, and — for Type II reports — any significant changes during the review period. The same guidance warns buyers directly: "It is possible this SaaS vendor earned a SOC 2 but not on the service or application that is relevant to your organization," using the example of a SaaS product hosted on a cloud platform that is never actually named inside the system description. If the infrastructure or product you're relying on isn't described there, the report isn't telling you anything about it.

## 4. Check which Trust Services Categories were actually tested

SOC 2 is built around five possible Trust Services Categories: security, availability, processing integrity, confidentiality and privacy. A vendor's audit does not need to cover all five — which categories are "in scope" is a choice the vendor and its auditor make for each engagement, commonly driven by what customers are asking for contractually. A report can be built around Security alone. Read the system description's own list of in-scope criteria rather than assuming availability or confidentiality controls were tested just because the vendor says it has "a SOC 2."

## 5. Check the report type and the audit period

A **Type I** report only assesses whether controls were suitably designed at one point in time. A **Type II** report tests whether those same controls operated effectively across a review period, which auditing guidance describes as typically running for several months up to a year, and is the stronger form of assurance. Look at the dates on the cover page: a Type II report that ended 14 months ago is stale, and a Type I report tells you nothing about how controls performed day to day. For ISO 27001, check the certificate's issue and expiry dates and ask whether the vendor has passed its annual surveillance audit, since a lapsed surveillance audit can put a certificate at risk of suspension even before its three-year expiry.

## 6. Read the exceptions, not just the opinion page

A SOC 2 Type II report includes the auditor's test results, and it is normal — not necessarily disqualifying — for a report to include an exception where, in the auditor's words, a "control activity ... was not operating effectively." What matters is whether the exception touches a control you're relying on, and whether the vendor's response addresses it. A report with zero exceptions over a full year is less common than buyers often assume; the response to an exception often tells you more than its presence.

## 7. Read the complementary-controls sections — they describe your job, not the vendor's

Both frameworks describe shared responsibility. A SOC 2 system description lists **complementary user entity controls (CUECs)** — the controls the report explicitly expects *you* to run, such as promptly revoking access for an offboarded employee — and, where relevant, **complementary subservice organization controls (CSOCs)** covering a cloud provider or other subcontractor the vendor itself relies on. Skipping this section is one of the most common ways buyers overstate what a certification actually protects them from.

## 8. Verify independently, and put the scope in the contract

Don't rely solely on a PDF the vendor sent you. For ISO 27001, confirm the certificate against the accredited certification body that issued it or the IAF's consolidated CertSearch database, since fake and cloned certificates do circulate. For SOC 2, there is no public register — the report itself, with its auditor's signature and opinion letter, is the primary record, so request the full report under NDA rather than accepting a summary. Finally, write what you checked into the contract: the specific product or system in scope, the categories or controls you're relying on, and a requirement that the vendor supply the next report or certificate on renewal, not just the first one.

Use this alongside the directory's existing guide on [checking payment company licences](/blog/how-to-check-if-a-payment-company-is-licensed/) and [reading a SOC 2 report](/blog/how-to-read-a-soc-2-report-from-a-fintech-vendor/) for the fuller picture, browse [regtech vendors in the directory](/directory/regtech/), or [tell us what you need](/#brief) and we'll help you find a match.

This article is general information, not legal or compliance advice. The companies listed in [the directory](/directory/) are sample data for demonstration.

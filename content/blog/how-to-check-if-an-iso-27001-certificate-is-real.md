---
{
  "title": "How to check if an ISO 27001 certificate is real",
  "description": "A step-by-step way to verify a vendor's ISO 27001 certificate: reading the scope, confirming the certification body is accredited, and using IAF CertSearch.",
  "date": "2026-12-13",
  "sector": "Regtech",
  "kind": "how-to",
  "answer": "Ask the vendor for the certificate number, the issuing certification body, and the scope statement, then check two things independently: that the certification body is accredited for ISO/IEC 27001 by a national accreditation body, and that the certificate itself is listed as valid in the IAF CertSearch database (iafcertsearch.org) or the issuing accreditation body's own directory (such as UKAS CertCheck or ANAB's directory). ISO itself does not issue or verify certificates, so a vendor's claim alone, or a logo on a website, is not proof - only a lookup in one of these independent registers is.",
  "faq": [
    { "q": "Does ISO itself certify companies against ISO 27001?", "a": "No. ISO develops the standard but does not perform certifications or accredit certification bodies itself. Certification is carried out by independent certification bodies, which are in turn accredited by national accreditation bodies. If a vendor implies ISO certified them directly, that is already a red flag." },
    { "q": "What does it mean if a certificate doesn't show up in IAF CertSearch?", "a": "IAF CertSearch lists only accredited certificates, built from data supplied by accreditation bodies and certification bodies that participate in the system. A genuine certificate from a participating accredited body should appear there; if it doesn't, the next step is to contact the certification body or its accreditation body directly, since the certificate could be unaccredited, lapsed, or fabricated." },
    { "q": "Is a certificate from any certification body good enough?", "a": "Only if that certification body is itself accredited for ISO/IEC 27001 by a recognised national accreditation body - in the US, ANAB; in the UK, UKAS; in Germany, DAkkS; and equivalents elsewhere, all operating under International Accreditation Forum (IAF) rules. Unaccredited \"certification\" bodies can issue certificates that look identical but carry no independent oversight." },
    { "q": "Why do fake ISO certificates exist if they can be checked online?", "a": "Because most buyers don't check. National accreditation bodies have documented counterfeit certificates and organisations falsely claiming accreditation, and a clone of the IAF CertSearch website itself has been reported. Checking the certificate number against the real register, not a link the vendor supplies, is what catches both problems." }
  ],
  "sources": [
    { "title": "ISO: How to verify an accredited certification", "url": "https://help.iso.org/en/articles/424922-how-to-verify-an-accredited-certification" },
    { "title": "NSF: What you need to know about IAF CertSearch", "url": "https://www.nsf.org/knowledge-library/what-you-need-to-know-about-iaf-certsearch" },
    { "title": "UKAS: Counterfeit certificates and false claims of UKAS accreditation", "url": "https://www.ukas.com/accreditation/counterfeit-certificates/" },
    { "title": "DAkkS: Warning - fake clone IAF CertSearch website published", "url": "https://www.dakks.de/en/pressrelease/warning-fake-clone-iaf-certsearch-website-published.html" },
    { "title": "ANAB: ISO/IEC 27001 Information Security accreditation", "url": "https://anab.ansi.org/accreditation/iso-iec-27001-information-security/" }
  ]
}
---
A vendor's ISO 27001 badge on a pitch deck or a PDF attached to a questionnaire proves nothing by itself. Certificates can lapse, be issued by bodies with no real oversight, or simply be invented. The good news is that the whole system behind a genuine certificate is built to be checked independently, in minutes, without asking the vendor's permission.

## 1. Understand who actually issues and polices a certificate

ISO writes the ISO/IEC 27001 standard, but ISO does not certify anyone against it and does not accredit the bodies that do. Certification is carried out by independent **certification bodies** (CBs), and those CBs are in turn overseen by national **accreditation bodies** (ABs) - UKAS in the UK, ANAB in the US, DAkkS in Germany, JAS-ANZ in Australia and New Zealand, and similar bodies elsewhere. Accreditation bodies that recognise each other's work sit inside the International Accreditation Forum's Multilateral Recognition Arrangement (IAF MLA), which is what makes an accredited certificate from one country meaningful to a buyer in another.

That gives you three layers to potentially check: the vendor's certificate, the certification body that issued it, and the accreditation body that oversees that certification body. A genuine certificate should trace cleanly through all three.

## 2. Get the exact details from the vendor, not a summary

Before you check anything, ask the vendor (or pull from the document they shared) for:

- the **certificate number** and the **legal entity name** it was issued to;
- the **certification body** that issued it, by name;
- the **standard and version** - ISO/IEC 27001:2013 and ISO/IEC 27001:2022 are both still in circulation, and some certification bodies are mid-transition between the two;
- the **scope statement** - the specific sites, business units, systems or services the certificate actually covers.

A vendor that can only offer a logo, a one-line claim, or a certificate with no scope statement at all has given you nothing to verify.

## 3. Confirm the certification body is accredited for this standard

A certificate is only as good as the body that issued it. Check that the named certification body is accredited specifically for ISO/IEC 27001 (not just accredited in general, for some other standard) by searching the relevant national accreditation body's own directory - for example ANAB's accreditation search in the US or UKAS's "who's accredited" listings in the UK. Certification bodies providing ISO/IEC 27001 audits are assessed against a dedicated standard for this purpose, ISO/IEC 27006, which sets competence requirements specific to information security management system audits - a general management-systems accreditation is not automatically the same thing.

## 4. Look the certificate up in IAF CertSearch

The International Accreditation Forum runs IAF CertSearch, an online database built from data supplied by IAF member accreditation bodies and the certification bodies they accredit. You can search it by company name or certificate number, and a listing lets you confirm three things at once: that the certification is currently valid, that the certification body that issued it is accredited, and that the accreditation body behind it is an IAF MLA signatory. Crucially, CertSearch includes only accredited certificates - an unaccredited or self-declared "certification" will simply not be there.

Before you click through, double-check the web address. In 2025, Germany's DAkkS warned that a fake clone of the IAF CertSearch website had been published, built to look "almost indistinguishable from the original." Type the address in rather than following a link supplied by the vendor you are trying to verify, and treat any CertSearch-like page that asks for unusual information as suspect.

## 5. Use the accreditation body's own tools as a second check

Several national accreditation bodies run their own verification tools in parallel with IAF CertSearch - UKAS, for instance, launched its CertCheck service in 2022 specifically so buyers could independently verify claims of accredited certification. Using a second, independent lookup matters because accreditation bodies have identified real cases of businesses falsely claiming their accreditation or symbol. UKAS has publicly named several organisations - including firms claiming to be UKAS's "China operation" and firms using near-identical names to genuine accredited bodies - that it says are "not UKAS accredited and have no affiliation with UKAS," warning buyers to treat certificates from them "with extreme caution."

## 6. Read the scope statement before you rely on anything

Even a verified, accredited certificate can cover less than you assume. A scope statement might certify one office, one product line, or one legal entity within a wider group, while the system you're buying touches other parts of the business entirely. Match the scope wording against the specific product, data flow, or service you are evaluating, and ask the vendor directly whether the certified scope is the one that actually processes your data - not just the one named on the certificate.

## 7. If you can't find it, go to the source

If a certificate doesn't appear in IAF CertSearch or the relevant accreditation body's directory, don't accept an explanation that it's "still processing" or "not in that system." Contact the named certification body directly to confirm the certificate number and status, or contact the accreditation body (or the IAF) to confirm the certification body's accreditation is current. A legitimate vendor will not be put out by this request, since the whole point of accredited certification is that it can withstand exactly this kind of independent check.

Every company in [The Fintech Roster directory](/directory/regtech/) lists the certifications we have checked and the date we last verified them. If you're evaluating a regtech or compliance vendor and want help narrowing the field, [send us a brief](/#brief) and we'll point you to checked options. For related buyer checks, see our guide on [how to read a SOC 2 report from a fintech vendor](/blog/how-to-read-a-soc-2-report-from-a-fintech-vendor/).

More broadly, see [The Fintech Roster directory](/directory/) for regulated and certified companies across fintech, paytech, regtech and insurtech.

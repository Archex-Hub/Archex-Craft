import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Archex Craft handles website and enquiry information across the Archex ecosystem.",
};

interface PrivacySection {
  id: string;
  number: string;
  tocLabel: string;
  title: string;
  paragraphs?: string[];
  subsections?: {
    subtitle: string;
    intro?: string;
    bullets?: string[];
    outro?: string;
  }[];
  bullets?: { label?: string; text: string }[];
  afterBullets?: string[];
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "information-collected",
    number: "02",
    tocLabel: "Information we collect",
    title: "2. Information we collect",
    paragraphs: [
      "We collect information that you voluntarily provide through our website, along with limited technical information that may be processed when you visit the site.",
    ],
    subsections: [
      {
        subtitle: "2.1 Information you provide",
        intro:
          "When you contact us or submit a project enquiry, we may collect:",
        bullets: [
          "Identity information: Your name.",
          "Contact information: Your work email address and other contact details you choose to provide.",
          "Business information: Your company or organization name.",
          "Project information: The service type and description, requirements or context you provide.",
          "Project preferences: Optional budget, preferred start date or preferred contact method.",
          "Consent information: Your confirmation that you have read and agreed to the applicable enquiry and privacy notice.",
        ],
        outro:
          "Please do not submit passwords, authentication credentials, payment card information, confidential production data or other sensitive information through general enquiry forms.",
      },
      {
        subtitle: "2.2 Technical information",
        intro:
          "Website hosting, delivery and security infrastructure may automatically process limited technical information, including:",
        bullets: [
          "IP address, browser type and version, and device and operating system information.",
          "Requested pages and resources, date and time of access, and referring page where available.",
          "Technical and diagnostic information associated with requests.",
        ],
        outro:
          "This information may be processed to deliver the website, maintain availability, diagnose technical problems, protect against malicious activity and investigate abuse.",
      },
      {
        subtitle: "2.3 Information from third-party services",
        intro:
          "If you interact with an external service linked from our website, that service may collect information directly from your browser or device under its own privacy policy. We do not control the independent privacy practices of external websites or services.",
      },
    ],
  },
  {
    id: "how-we-use",
    number: "03",
    tocLabel: "How we use information",
    title: "3. How we use your information",
    paragraphs: [
      "We use the information described above for the following purposes:",
    ],
    bullets: [
      {
        label: "Responding to enquiries:",
        text: "To review your message, understand your requirements, respond to questions and discuss potential projects.",
      },
      {
        label: "Project communication:",
        text: "To communicate about a proposed engagement, request information, prepare estimates or proposals and coordinate discussions.",
      },
      {
        label: "Website operation:",
        text: "To operate, maintain and improve the website and ensure that its features function correctly.",
      },
      {
        label: "Security and abuse prevention:",
        text: "To detect and reduce spam, fraudulent submissions, unauthorized access, malicious activity and other threats.",
      },
      {
        label: "Business administration:",
        text: "To maintain appropriate enquiry records and document discussions or decisions where necessary.",
      },
      {
        label: "Legal obligations:",
        text: "To comply with applicable laws, regulations, lawful requests and other legitimate legal requirements.",
      },
    ],
    afterBullets: [
      "We do not use information submitted through a general project enquiry to send unrelated promotional communications unless we have an appropriate basis and, where required, your permission.",
    ],
  },
  {
    id: "storage-processing",
    number: "04",
    tocLabel: "Storage and processing",
    title: "4. How enquiry information is stored and processed",
    paragraphs: [
      "Archex uses third-party technology providers to support the operation of its website and enquiry process. Depending on the website configuration and services enabled, these may include:",
    ],
    bullets: [
      {
        label: "Supabase:",
        text: "May store and manage enquiry information submitted through website forms.",
      },
      {
        label: "Resend:",
        text: "May deliver transactional notification emails associated with submitted enquiries.",
      },
      {
        label: "Vercel:",
        text: "Provides hosting and delivery infrastructure that may process technical request information.",
      },
      {
        label: "Cloudflare Turnstile:",
        text: "May help identify and prevent automated or abusive form submissions where configured.",
      },
    ],
    afterBullets: [
      "These providers process information according to their respective services, contractual arrangements and privacy documentation. We aim to limit information shared with providers to what is reasonably necessary for their role.",
    ],
  },
  {
    id: "sharing",
    number: "05",
    tocLabel: "How we share information",
    title: "5. How we share information & internal practice handling",
    paragraphs: [
      "We do not sell personal information. Information submitted through this website is reviewed directly by the individual operator (Kaif).",
      "Ecosystem Practice Handling: Submitting an enquiry does not broadcast your information across all Archex practices automatically. If your project enquiry specifically relates to brand identity, creative direction, or UI/UX, it may be handled under the Archex Studio practice. If it relates to go-to-market strategy, it may be evaluated for Archex GTM. Otherwise, technical engineering enquiries remain strictly confined to Archex Craft.",
      "We share information externally only in limited, necessary circumstances:",
    ],
    bullets: [
      {
        label: "Service providers:",
        text: "With verified infrastructure providers supporting database storage (Supabase), email transmission (Resend), edge hosting (Vercel), and spam mitigation (Cloudflare Turnstile).",
      },
      {
        label: "Legal and regulatory requirements:",
        text: "Where disclosure is required by law, court order, lawful government request or valid legal process in India or relevant jurisdictions.",
      },
      {
        label: "Protection of rights and security:",
        text: "Where reasonably necessary to investigate suspected fraud, protect systems, enforce agreements or protect rights and safety.",
      },
      {
        label: "Business changes:",
        text: "If the business undergoes restructuring, merger, or transfer of relevant assets, subject to confidentiality and legal safeguards.",
      },
    ],
    afterBullets: [
      "We do not authorize service providers to use enquiry information for their own unrelated marketing merely because they process it on our behalf.",
    ],
  },
  {
    id: "cookies",
    number: "06",
    tocLabel: "Cookies and similar technologies",
    title: "6. Cookies and similar technologies",
    paragraphs: [
      "Our website may use cookies, browser storage or similar technologies for functionality, user preferences, security or reliable delivery. Browser storage may remember a preference such as a selected appearance theme, if enabled.",
      "Hosting and security infrastructure may also use technically necessary mechanisms to deliver pages, protect the website or manage traffic. We do not intend to use enquiry information for advertising profiling.",
      "You can manage cookies and browser storage through your browser settings. Restricting certain technologies may affect functionality. If additional analytics, advertising or tracking technologies are introduced, this Policy should be updated.",
    ],
  },
  {
    id: "retention",
    number: "07",
    tocLabel: "Data retention",
    title: "7. Data retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this Policy, subject to applicable legal requirements.",
    ],
    bullets: [
      {
        label: "Enquiry information:",
        text: "As long as necessary to review and respond, maintain relevant records and manage resulting discussions or engagements.",
      },
      {
        label: "Project-related records:",
        text: "For the duration of a professional engagement and an appropriate period afterwards, in accordance with the agreement and legal requirements.",
      },
      {
        label: "Technical and security logs:",
        text: "According to operational and security requirements of relevant infrastructure providers.",
      },
    ],
    afterBullets: [
      "When information is no longer required, we take reasonable steps to delete it or remove it from active use, subject to legal retention, legitimate record-keeping needs and technical backup cycles. Specific periods may depend on the information and purpose for which it was collected.",
    ],
  },
  {
    id: "protection",
    number: "08",
    tocLabel: "How we protect information",
    title: "8. How we protect information",
    paragraphs: [
      "We take reasonable technical and organizational measures designed to protect personal information against unauthorized access, disclosure, alteration, loss or misuse. These measures may include:",
    ],
    bullets: [
      { text: "Restricted access to systems containing enquiry information." },
      { text: "Appropriate authentication and access controls." },
      { text: "Secure website connections using HTTPS." },
      { text: "Established infrastructure and service providers." },
      { text: "Reasonable measures to prevent spam and unauthorized form submissions." },
      { text: "Appropriate handling of business and enquiry records." },
    ],
    afterBullets: [
      "No website, internet transmission or electronic storage system can be guaranteed to be completely secure. If you believe information submitted to Archex has been exposed or misused, please contact us using the details below.",
    ],
  },
  {
    id: "rights",
    number: "09",
    tocLabel: "Your privacy rights",
    title: "9. Your privacy rights and request categories",
    paragraphs: [
      "Under applicable Indian data protection law—including the Information Technology Act, 2000 (and applicable SPDI rules) and the Digital Personal Data Protection Act, 2023 (as statutory provisions and rules are notified)—individuals possess specific rights regarding personal data held by data fiduciaries.",
      "You may submit requests concerning any of the following distinct categories:",
    ],
    bullets: [
      {
        label: "Access to personal data:",
        text: "Request confirmation and an overview of the personal data held about you within the Archex ecosystem.",
      },
      {
        label: "Correction of information:",
        text: "Request the correction, completion, or updating of inaccurate or outdated personal records.",
      },
      {
        label: "Deletion / erasure requests:",
        text: "Request the erasure of personal records where continued retention is no longer necessary for the original enquiry purpose.",
      },
      {
        label: "Withdrawal of consent:",
        text: "Withdraw previously granted consent for enquiry handling or communications at any time.",
      },
      {
        label: "Privacy complaints & grievances:",
        text: "Raise concerns or formal grievances regarding how your information was processed.",
      },
      {
        label: "General data protection questions:",
        text: "Inquire about security, infrastructure processors, or compliance practices.",
      },
    ],
    afterBullets: [
      "Separation from Sales Workflows: Privacy, erasure, and grievance requests are processed strictly for data protection governance and are never routed to commercial sales, lead scoring, or marketing workflows.",
      "To make a request, contact us using the details in Section 13 below. We may need to verify your identity to ensure data is not disclosed to unauthorized parties. Valid requests will be processed promptly in accordance with applicable legal timelines.",
    ],
  },
  {
    id: "children",
    number: "10",
    tocLabel: "Children's privacy",
    title: "10. Children's privacy",
    paragraphs: [
      "The Archex Craft site and professional services are intended for businesses, professionals and others seeking technology services. The website is not designed to collect personal information specifically from children.",
      "If you believe a child has provided personal information through our website, please contact us so that we can review the matter and take appropriate action.",
    ],
  },
  {
    id: "international",
    number: "11",
    tocLabel: "International processing",
    title: "11. International processing",
    paragraphs: [
      "Some technology providers used to operate our website may process information in data centres or locations outside your country of residence. Technical or enquiry information may therefore be processed across geographical locations depending on provider, service configuration and infrastructure.",
      "Where required by applicable law, appropriate measures will be taken in relation to such processing and transfers.",
    ],
  },
  {
    id: "third-party",
    number: "12",
    tocLabel: "Third-party websites",
    title: "12. Third-party websites and services",
    paragraphs: [
      "Our website may contain links to third-party websites, platforms, documentation or services. These operate independently and have their own privacy policies, terms and data-handling practices.",
      "Archex is not responsible for the privacy practices or content of third-party websites that we do not operate. We encourage you to review the privacy policy of any external service before providing information to it.",
    ],
  },
];

const TOC_ITEMS = [
  { id: "who-we-are", number: "01", label: "Who we are" },
  ...PRIVACY_SECTIONS.map((s) => ({
    id: s.id,
    number: s.number,
    label: s.tocLabel,
  })),
  { id: "contact", number: "13", label: "Contact and requests" },
  { id: "changes", number: "14", label: "Changes to this Policy" },
] as const;

export default function PrivacyPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="bg-hero-gradient relative w-full px-2 pt-6 pb-6 text-white sm:px-6 sm:pt-24 sm:pb-12 lg:px-12 lg:pb-16 xl:px-16">
        <div className="max-w-4xl">
          <h1 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[52px] lg:text-[60px]">
            Privacy <span className="text-aqua-splash">policy</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-white/75">
            <span>Revision date: 5 December 2026</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>How Archex handles website and enquiry information</span>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Table of Contents */}
      <section className="relative w-full bg-soft-white pt-6 pb-8 text-midnight-teal sm:pt-8 sm:pb-12 lg:pt-16 lg:pb-16 xl:pt-24 xl:pb-24">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="grid w-full gap-8 px-2 sm:px-4 lg:grid-cols-12 lg:gap-16 lg:px-12 xl:px-16">
          {/* Left Sticky TOC */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-mist-border bg-white/85 p-5 shadow-[0_12px_32px_rgba(20,11,28,0.04)] sm:p-6">
              <p className="editorial-overline text-ocean-teal">On this page</p>
              <nav aria-label="Privacy policy sections" className="mt-4">
                <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline gap-2.5 rounded-lg px-2 py-1 text-[13px] text-dark-surface/80 transition-colors hover:bg-ice-mist/70 hover:text-ocean-teal"
                      >
                        <span className="w-5 shrink-0 text-[11px] font-semibold tracking-[0.08em] text-slate-muted group-hover:text-aqua-splash">
                          {item.number}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Right Legal Body */}
          <div className="lg:col-span-8">
            <div className="space-y-5 text-[16px] leading-[1.72] text-dark-surface/85">
              <p>
                At Archex, we respect the privacy of people who visit our website
                and contact us about our services.
              </p>
              <p>
                This Privacy Policy explains what information we collect, why we
                collect it, how we use and protect it, and the choices available to
                you when you visit{" "}
                <span className="font-medium text-midnight-teal">
                  https://craft.archexweb.in
                </span>{" "}
                or submit an enquiry.
              </p>
            </div>

            <div className="mt-12 space-y-10">
              {/* 01. Who we are */}
              <article
                id="who-we-are"
                className="scroll-mt-28 border-t border-mist-border pt-8"
              >
                <p className="editorial-overline text-ocean-teal">01</p>
                <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-midnight-teal sm:text-[25px]">
                  1. Who we are &amp; operating identity
                </h2>
                <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.72] text-dark-surface/85">
                  <p>
                    This website is operated under the name Archex Craft, the
                    software engineering and digital product development practice
                    of the Archex ecosystem.
                  </p>
                  <p>
                    Archex is an independently operated brand managed by Kaif, an
                    individual based in West Bengal, India. Archex is not a
                    separately incorporated company or limited liability
                    partnership. References to &ldquo;Archex Craft&rdquo;,
                    &ldquo;Archex&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
                    &ldquo;our&rdquo; refer to the individual operating the brand,
                    unless the context indicates otherwise.
                  </p>
                  <p>
                    Archex Craft provides digital product engineering, custom
                    software development, AI integration, web and mobile
                    development, business-system integration, application
                    modernization and related technology services. In addition,
                    Archex Craft serves as the centralised contact and enquiry
                    intake destination for the entire Archex brand ecosystem,
                    including the parent brand (
                    <a
                      href="https://www.archexweb.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                    >
                      archexweb.in
                    </a>
                    ), Archex Studio (
                    <a
                      href="https://studio.archexweb.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                    >
                      studio.archexweb.in
                    </a>
                    ), and Archex GTM (
                    <a
                      href="https://gtm.archexweb.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                    >
                      gtm.archexweb.in
                    </a>
                    ).
                  </p>
                  <p>
                    <span className="font-semibold text-midnight-teal">
                      Website:
                    </span>{" "}
                    https://craft.archexweb.in
                  </p>
                  <p>
                    The individual operator identified above is responsible for the
                    personal information described in this Policy, subject to
                    applicable law.
                  </p>
                </div>
              </article>

              {/* Sections 02 - 12 */}
              {PRIVACY_SECTIONS.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 border-t border-mist-border pt-8"
                >
                  <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-midnight-teal sm:text-[25px]">
                    {sec.title}
                  </h2>

                  {sec.paragraphs && (
                    <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.72] text-dark-surface/85">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}

                  {sec.subsections && (
                    <div className="mt-6 space-y-6">
                      {sec.subsections.map((sub) => (
                        <div key={sub.subtitle}>
                          <h3 className="text-[17px] font-semibold text-midnight-teal">
                            {sub.subtitle}
                          </h3>
                          {sub.intro && (
                            <p className="mt-2 text-[15.5px] leading-[1.72] text-dark-surface/85">
                              {sub.intro}
                            </p>
                          )}
                          {sub.bullets && (
                            <ul className="mt-3 space-y-2.5 pl-1 text-[15.5px] leading-[1.68] text-dark-surface/85">
                              {sub.bullets.map((b) => (
                                <li key={b} className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {sub.outro && (
                            <p className="mt-3 text-[15.5px] leading-[1.72] text-dark-surface/85">
                              {sub.outro}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5 pl-1 text-[15.5px] leading-[1.68] text-dark-surface/85">
                      {sec.bullets.map((b) => (
                        <li key={b.text} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                          />
                          <span>
                            {b.label && (
                              <strong className="font-semibold text-midnight-teal">
                                {b.label}{" "}
                              </strong>
                            )}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.afterBullets && (
                    <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.72] text-dark-surface/85">
                      {sec.afterBullets.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}
                </article>
              ))}

              {/* 13. Contact, privacy requests & grievance handling */}
              <article
                id="contact"
                className="scroll-mt-28 border-t border-mist-border pt-8"
              >
                <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-midnight-teal sm:text-[25px]">
                  13. Contact, privacy requests &amp; grievance handling
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.72] text-dark-surface/85">
                  If you have questions about this Privacy Policy, wish to
                  understand how your information is handled, or want to submit an
                  applicable privacy or grievance request, contact us:
                </p>

                <ul className="mt-4 space-y-2.5 pl-1 text-[15.5px] leading-[1.68] text-dark-surface/85">
                  <li className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>
                      <strong className="font-semibold text-midnight-teal">
                        Operating Individual:
                      </strong>{" "}
                      Kaif (Sole Founder &amp; Operator, Archex)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>
                      <strong className="font-semibold text-midnight-teal">
                        Location:
                      </strong>{" "}
                      West Bengal, India
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>
                      <strong className="font-semibold text-midnight-teal">
                        Privacy &amp; Data Protection Inquiries:
                      </strong>{" "}
                      <a
                        href="mailto:privacy@archexweb.in"
                        className="font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                      >
                        privacy@archexweb.in
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>
                      <strong className="font-semibold text-midnight-teal">
                        Grievance Redressal:
                      </strong>{" "}
                      <a
                        href="mailto:grievance@archexweb.in"
                        className="font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                      >
                        grievance@archexweb.in
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>
                      <strong className="font-semibold text-midnight-teal">
                        General Communications:
                      </strong>{" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>
                      <strong className="font-semibold text-midnight-teal">
                        Central Web Intake:
                      </strong>{" "}
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                      >
                        <span>craft.archexweb.in/contact</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>{" "}
                      (select &ldquo;Data Protection / Privacy Request&rdquo;)
                    </span>
                  </li>
                </ul>

                <p className="mt-4 text-[15.5px] leading-[1.72] text-dark-surface/85">
                  Requests are reviewed and resolved directly by Kaif as the
                  individual responsible for privacy matters across the Archex
                  ecosystem. We do not operate a corporate Data Protection Officer.
                  Please provide sufficient details to identify your prior
                  submission, and do not include passwords or sensitive credentials
                  in your message.
                </p>
              </article>

              {/* 14. Changes to this Privacy Policy */}
              <article
                id="changes"
                className="scroll-mt-28 border-t border-mist-border pt-8"
              >
                <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-midnight-teal sm:text-[25px]">
                  14. Changes to this Privacy Policy
                </h2>
                <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.72] text-dark-surface/85">
                  <p>
                    We may update this Privacy Policy when our website, services,
                    technology providers or data-handling practices change, or when
                    required by applicable law. The latest version will be published
                    on this page with its revised &ldquo;Last updated&rdquo; date.
                  </p>
                  <p>
                    We encourage visitors to review this page periodically to
                    understand how their information is handled.
                  </p>
                  <p className="rounded-xl border border-mist-border bg-white/80 p-4 text-[14.5px] text-dark-surface/85">
                    <strong className="font-semibold text-midnight-teal">
                      About this policy:
                    </strong>{" "}
                    This policy describes how Archex currently intends to handle
                    information submitted through this website and the technology
                    providers used to operate it. If you have a question about how
                    your information is handled or would like to make a privacy
                    request, please contact us using the details above.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

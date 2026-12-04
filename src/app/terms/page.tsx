import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Section } from "@/components/layout/PageLayout";
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "Terms of Use & Service Terms",
  description:
    "Website use and professional service terms for Archex Craft, an independently operated software engineering practice.",
};

interface TermsSection {
  id: string;
  number: string;
  tocLabel: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBullets?: string[];
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: "about-archex",
    number: "01",
    tocLabel: "About Archex",
    title: "1. About Archex & operating identity",
    paragraphs: [
      "Archex provides digital product and software engineering services, including custom software development, AI integration and intelligent automation, web and mobile development, ecommerce solutions, business-system integrations, application modernization, quality engineering and ongoing technical support.",
      'Archex is an independently operated brand managed by Kaif, an individual based in West Bengal, India. Archex is not a company incorporated under the Companies Act or an LLP registered under the Limited Liability Partnership Act. References to "Archex Craft", "Archex", "we", "us" and "our" refer to the individual operating the brand, unless the context indicates otherwise.',
      "The precise services, deliverables, and commercial specifications for an individual project are defined strictly in the applicable written proposal, Statement of Work, or project agreement entered into with the client.",
    ],
  },
  {
    id: "website-use",
    number: "02",
    tocLabel: "Use of this website",
    title: "2. Use of this website",
    paragraphs: [
      "You may use this website to learn about Archex, explore its services and submit legitimate business enquiries.",
      "You agree not to:",
    ],
    bullets: [
      "Use the website for unlawful, fraudulent or misleading purposes.",
      "Attempt to gain unauthorized access to the website, its infrastructure or related systems.",
      "Interfere with the website's availability, security or normal operation.",
      "Introduce malicious code or attempt to compromise the website.",
      "Copy, reproduce or commercially exploit website materials without permission, except where permitted by applicable law.",
    ],
    afterBullets: [
      "We may restrict access where reasonably necessary to protect the website, its users or our systems.",
    ],
  },
  {
    id: "website-information",
    number: "03",
    tocLabel: "Website information",
    title: "3. Website information and service descriptions",
    paragraphs: [
      "The information on this website is provided for general informational purposes. Service descriptions, technical explanations, examples and illustrations are intended to help visitors understand the types of work Archex may undertake. They do not, by themselves, constitute a binding proposal, technical specification, delivery commitment or guarantee of a particular outcome.",
      "We make reasonable efforts to keep website information accurate and current, but we do not guarantee that every page or description will always be complete or up to date.",
    ],
  },
  {
    id: "enquiries",
    number: "04",
    tocLabel: "Enquiries and proposals",
    title: "4. Enquiries, estimates and proposals",
    paragraphs: [
      "Submitting a website enquiry form, email, WhatsApp message, or other communication through this website or related practice channels does not automatically create a client relationship, partnership, or retainer, nor does it require Archex to accept an engagement.",
      "Any preliminary discussion, indicative estimate, or website information is subject to further assessment. Before work begins, the parties must agree in writing on the applicable project scope, deliverables, fees, timelines, assumptions and responsibilities through a mutually accepted agreement.",
      "A proposal or estimate is not binding beyond the period and conditions expressly stated in it.",
    ],
  },
  {
    id: "scope",
    number: "05",
    tocLabel: "Project scope",
    title: "5. Project scope and changes",
    paragraphs: [
      "Each professional engagement should be governed by a written proposal, SOW, MSA or other mutually accepted project agreement.",
      "The applicable agreement should describe, as relevant:",
    ],
    bullets: [
      "Project objectives and requirements.",
      "Features, deliverables and exclusions.",
      "Technical scope and integrations.",
      "Milestones and delivery expectations.",
      "Fees and payment arrangements.",
      "Acceptance criteria.",
      "Responsibilities of each party.",
    ],
    afterBullets: [
      "Requests that materially change the agreed scope may require revised fees, timelines or delivery arrangements. Such changes should be reviewed and agreed in writing before additional work is undertaken.",
    ],
  },
  {
    id: "client-responsibilities",
    number: "06",
    tocLabel: "Client responsibilities",
    title: "6. Client responsibilities",
    paragraphs: ["Clients are expected to:"],
    bullets: [
      "Provide accurate requirements, information and project materials.",
      "Appoint an appropriate contact for decisions and approvals.",
      "Provide authorized access to relevant systems, environments and services.",
      "Ensure that materials and data supplied to Archex may lawfully be used for the project.",
      "Review deliverables and provide feedback within agreed timeframes.",
      "Maintain appropriate backups and access controls for their own systems.",
      "Pay agreed fees according to the applicable project agreement.",
    ],
    afterBullets: [
      "Delays caused by missing information, access, approvals or other client dependencies may affect delivery schedules. The parties should discuss and document any resulting changes.",
    ],
  },
  {
    id: "fees",
    number: "07",
    tocLabel: "Fees and payments",
    title: "7. Fees and payments",
    paragraphs: [
      "Fees, payment schedules, taxes, reimbursable expenses and any applicable deposits will be set out in the relevant proposal, invoice or project agreement. Unless otherwise agreed in writing, payment obligations are governed by those project-specific documents.",
      "Any changes to fees or payment arrangements should be communicated and agreed in writing.",
    ],
  },
  {
    id: "intellectual-property",
    number: "08",
    tocLabel: "Intellectual property",
    title: "8. Intellectual property and ownership",
    paragraphs: [
      "Unless otherwise specified in the applicable project agreement, clients receive 100% ownership of custom deliverables and source code built specifically for their project upon agreed handover and payment. The agreement should clearly distinguish between:",
    ],
    bullets: [
      "Custom deliverables created specifically for the client.",
      "Materials, software, tools and components owned or developed by Archex before the engagement or independently of it.",
      "Open-source and third-party software.",
      "Client-provided materials, data and intellectual property.",
    ],
    afterBullets: [
      "No transfer or licence of intellectual property should be assumed beyond the rights expressly agreed by the parties.",
      "Unless separately authorized in writing, Archex will not assume permission to publish confidential client materials, project details, screenshots or the client's identity in its portfolio or marketing.",
    ],
  },
  {
    id: "third-party",
    number: "09",
    tocLabel: "Third-party services",
    title: "9. Third-party services and software",
    paragraphs: [
      "Projects may depend on third-party platforms, cloud providers, APIs, libraries, payment services, content-management systems or other external products. Such services may be governed by separate terms, licences, pricing and usage restrictions.",
      "Archex does not control independent third-party providers and cannot guarantee their uninterrupted availability, continued functionality, pricing or future compatibility. Any project-specific responsibilities for selecting, configuring, licensing or maintaining third-party services should be documented in the relevant agreement.",
    ],
  },
  {
    id: "ai",
    number: "10",
    tocLabel: "AI and automated systems",
    title: "10. AI and automated systems",
    paragraphs: [
      "Some services may involve artificial intelligence, machine learning, language models, automated workflows or other probabilistic systems.",
      "AI-generated outputs may be inaccurate, incomplete, inconsistent or unsuitable for a particular purpose. Their quality may depend on the available data, model behaviour, configuration and third-party services.",
      "Where appropriate, systems should include evaluation, monitoring, validation and human review. Clients remain responsible for determining whether outputs are suitable for their intended business decisions and uses.",
      "The parties should agree on relevant data permissions, security requirements, human oversight and operational responsibilities before deploying AI-enabled systems.",
    ],
  },
  {
    id: "confidentiality",
    number: "11",
    tocLabel: "Confidentiality",
    title: "11. Confidentiality",
    paragraphs: [
      "Confidential information shared during a professional engagement should be handled in accordance with any applicable NDA, MSA or project agreement.",
      "Where no separate confidentiality agreement exists, the parties should agree on appropriate confidentiality obligations before exchanging sensitive business, technical or personal information. Confidentiality arrangements should address permitted use, access, disclosure, protection and any required return or deletion of information.",
    ],
  },
  {
    id: "delivery",
    number: "12",
    tocLabel: "Delivery and acceptance",
    title: "12. Delivery, testing and acceptance",
    paragraphs: [
      "Project milestones, testing responsibilities, acceptance criteria and handover requirements should be defined in the relevant project agreement.",
      "Clients should review submitted deliverables and communicate any material issues within the agreed review period.",
      "Any warranty period, defect correction obligation, deployment responsibility or post-delivery support arrangement should be expressly documented rather than assumed.",
    ],
  },
  {
    id: "support",
    number: "13",
    tocLabel: "Maintenance and support",
    title: "13. Maintenance and support",
    paragraphs: [
      "Ongoing maintenance, monitoring, hosting, incident response, updates and technical support are not automatically included in every development engagement.",
      "Where these services are required, their scope, availability, response expectations, fees and responsibilities should be agreed separately in writing.",
    ],
  },
  {
    id: "termination",
    number: "14",
    tocLabel: "Suspension and termination",
    title: "14. Suspension and termination",
    paragraphs: [
      "The conditions for suspension or termination of a professional engagement should be specified in the applicable project agreement. That agreement should address outstanding fees, work completed, committed third-party costs, access to systems, transfer of deliverables and the return or handling of confidential information.",
      "Archex may restrict or suspend access to its website where reasonably necessary for security, maintenance, legal compliance or protection against misuse.",
    ],
  },
  {
    id: "warranties",
    number: "15",
    tocLabel: "Warranties and disclaimers",
    title: "15. Warranties and disclaimers",
    paragraphs: [
      "To the extent permitted by applicable law, website content is provided for general information without a guarantee that the website will always be uninterrupted, error-free or suitable for every purpose.",
      "Any warranties relating to professional services, software deliverables, performance, security, compatibility or defect correction should be set out in the applicable project agreement.",
      "Nothing in these Terms is intended to exclude a right or protection that cannot lawfully be excluded.",
    ],
  },
  {
    id: "liability",
    number: "16",
    tocLabel: "Limitation of liability",
    title: "16. Limitation of liability",
    paragraphs: [
      "The allocation and limitation of liability for a professional engagement should be set out in the applicable MSA, SOW or other project agreement.",
      "Any limitation should be reasonable, clearly drafted and reviewed for compliance with applicable law. It should address the relevant categories of loss, any agreed financial cap and any exceptions required by law.",
      "Nothing in these Terms excludes liability to the extent that such exclusion is prohibited by applicable law.",
    ],
  },
  {
    id: "external-links",
    number: "17",
    tocLabel: "External links",
    title: "17. External links",
    paragraphs: [
      "This website may contain links to third-party websites or services for convenience or reference. Archex does not control those external resources and is not responsible for their content, availability, security or privacy practices.",
      "Accessing third-party websites is at your discretion and subject to their own terms.",
    ],
  },
  {
    id: "governing-law",
    number: "18",
    tocLabel: "Governing law & jurisdiction",
    title: "18. Governing law and dispute resolution",
    paragraphs: [
      "These Terms, and any non-contractual obligations arising out of or in connection with them, shall be governed by and construed in accordance with the laws of India.",
      "Any dispute, controversy, or claim arising out of or related to these Terms or the use of the website shall be subject to the exclusive jurisdiction of the competent courts in West Bengal, India.",
      "For substantial professional engagements, specific dispute resolution mechanisms (such as good-faith escalation or arbitration under the Arbitration and Conciliation Act, 1996) should be specified in the mutually accepted project agreement (MSA/SOW).",
    ],
  },
  {
    id: "changes",
    number: "19",
    tocLabel: "Changes to these Terms",
    title: "19. Changes to these Terms",
    paragraphs: [
      "We may update these Terms to reflect changes to the website, our services or applicable requirements. The revised version will be published on this page with an updated revision date.",
      "Changes to an existing professional engagement will be governed by the applicable project agreement and any mutually agreed amendments.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      {/* Hero Header */}
      <PageHero>
        <div className="max-w-4xl">
          <h1 className="text-[38px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[52px] lg:text-[60px]">
            Terms of use &amp;{" "}
            <span className="text-aqua-splash">service terms</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-white/75">
            <span>Revision date: 5 December 2026</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>Website use and professional service terms</span>
          </div>
        </div>
      </PageHero>

      {/* Main Content + Sticky Table of Contents */}
      <Section
        tone="soft-white"
        containerClassName="grid gap-8 lg:grid-cols-12 lg:gap-16"
      >
          {/* Left Sticky TOC */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-mist-border bg-white/85 p-5 shadow-[0_12px_32px_rgba(20,11,28,0.04)] sm:p-6">
              <p className="editorial-overline text-ocean-teal">On this page</p>
              <nav aria-label="Terms sections" className="mt-4">
                <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                  {TERMS_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="group flex items-baseline gap-2.5 rounded-lg px-2 py-1 text-[13px] text-dark-surface/80 transition-colors hover:bg-ice-mist/70 hover:text-ocean-teal"
                      >
                        <span className="w-5 shrink-0 text-[11px] font-semibold tracking-[0.08em] text-slate-muted group-hover:text-aqua-splash">
                          {sec.number}
                        </span>
                        <span>{sec.tocLabel}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#contact"
                      className="group flex items-baseline gap-2.5 rounded-lg px-2 py-1 text-[13px] text-dark-surface/80 transition-colors hover:bg-ice-mist/70 hover:text-ocean-teal"
                    >
                      <span className="w-5 shrink-0 text-[11px] font-semibold tracking-[0.08em] text-slate-muted group-hover:text-aqua-splash">
                        20
                      </span>
                      <span>Contact</span>
                    </a>
                  </li>
                </ol>
              </nav>
            </div>
          </aside>

          {/* Right Legal Body */}
          <div className="lg:col-span-8">
            <div className="space-y-5 text-[16px] leading-[1.72] text-dark-surface/85">
              <p>
                These Terms of Use &amp; Service Terms (&ldquo;Terms&rdquo;) govern access to
                the Archex Craft website at{" "}
                <span className="font-medium text-midnight-teal">
                  https://craft.archexweb.in
                </span>{" "}
                and the general basis on which Archex Craft (&ldquo;Archex Craft&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) provides software
                engineering, digital product development, AI integration and related
                technology services.
              </p>
              <p>
                Archex Craft is an independently operated practice under the Archex
                brand, managed by Kaif, an individual based in West Bengal, India.
                Archex is not a separately incorporated company or limited liability
                partnership. The individual operating Archex is the contracting party
                for professional services until a different legal entity is formally
                established and disclosed.
              </p>
              <p>
                By accessing this website, you agree to comply with the provisions that
                apply to website use. If you engage Archex Craft for professional
                services, the additional service terms below apply together with the
                relevant written proposal, Statement of Work (SOW), Master Services
                Agreement (MSA) or other agreement accepted by both parties.
              </p>
            </div>

            <div className="mt-12 space-y-10">
              {TERMS_SECTIONS.map((sec) => (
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

                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[1.68] text-dark-surface/85">
                      {sec.bullets.map((b) => (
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

                  {sec.afterBullets && (
                    <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.72] text-dark-surface/85">
                      {sec.afterBullets.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}
                </article>
              ))}

              {/* 20. Contact */}
              <article
                id="contact"
                className="scroll-mt-28 border-t border-mist-border pt-8"
              >                <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-midnight-teal sm:text-[25px]">
                  20. Contact
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.72] text-dark-surface/85">
                  If you have questions regarding these Terms or our professional
                  services, contact us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  , message on WhatsApp at{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                  >
                    {WHATSAPP_NUMBER}
                  </a>
                  , or reach us through our contact page at{" "}
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
                  >
                    <span>craft.archexweb.in/contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  .
                </p>
              </article>
            </div>
          </div>
      </Section>
    </>
  );
}

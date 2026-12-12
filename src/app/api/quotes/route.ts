import { FORMSPREE_ENDPOINT } from "@/data/forms";
import { PRICING_CONFIG } from "@/data/pricing";
import { calculateQuote, sanitizeQuoteAnswers } from "@/lib/quote-engine";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { answers?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The submission could not be read." }, { status: 400 });
  }

  const answers = sanitizeQuoteAnswers(body?.answers);
  if (!answers) return Response.json({ error: "The submission is invalid." }, { status: 400 });
  if (answers.honeypot) return Response.json({ ok: true, reference: `AC-${crypto.randomUUID().slice(0, 8).toUpperCase()}` });
  if (!answers.projectType || !answers.name || !EMAIL_PATTERN.test(answers.email)) {
    return Response.json({ error: "Enter your name, a valid email, and project type." }, { status: 400 });
  }
  if (answers.phone.replace(/\D/g, "").length < 8) {
    return Response.json({ error: "Enter a valid phone or WhatsApp number." }, { status: 400 });
  }
  if (!answers.contactMethod || !answers.consent || !answers.description.trim() || !answers.timeline || !answers.budget || !answers.businessStage) {
    return Response.json({ error: "Complete the required contact and consent fields." }, { status: 400 });
  }

  let estimate: ReturnType<typeof calculateQuote>;
  try {
    estimate = calculateQuote(answers);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not verify this estimate." },
      { status: 400 }
    );
  }

  const reference = `AC-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const breakdown = estimate.lineItems.map((item) => `${item.label}: ₹${item.amount.toLocaleString("en-IN")}`).join("\n");
  const requirements = {
    projectType: estimate.projectName,
    selectedPackage: estimate.packageName,
    estimateStatus: estimate.status,
    estimateTotal: estimate.total,
    estimateBreakdown: estimate.lineItems,
    manualReviewReason: estimate.manualReason,
    selectedAddons: answers.selectedAddons,
    landingSections: answers.landingSections,
    additionalPages: answers.additionalPages,
    businessPageRange: answers.businessPageRange,
    businessNeeds: answers.businessNeeds,
    productRange: answers.productRange,
    productsExact: answers.productsExact,
    storeNeeds: answers.storeNeeds,
    contentReady: answers.contentReady,
    timeline: answers.timeline,
    budget: answers.budget,
    businessStage: answers.businessStage,
    existingWebsite: answers.existingWebsite,
    projectDescription: answers.description,
    preferredContactMethod: answers.contactMethod,
    introductoryPricingVersion: PRICING_CONFIG.version,
  };

  const formspreePayload = {
    formName: "Archex Craft — Instant Quote Enquiry",
    _subject: `Instant Quote ${reference}: ${estimate.projectName} — ${answers.name}`,
    _replyto: answers.email,
    reference,
    name: answers.name,
    businessName: answers.businessName || "Not provided",
    email: answers.email,
    phone: answers.phone,
    estimateStatus: estimate.status,
    estimateTotal: estimate.total === null ? "Manual quotation required" : `₹${estimate.total.toLocaleString("en-IN")}`,
    estimateBreakdown: breakdown || estimate.manualReason || "Manual scope review required",
    timeline: answers.timeline,
    budget: answers.budget,
    businessStage: answers.businessStage,
    preferredContactMethod: answers.contactMethod,
    existingWebsite: answers.existingWebsite || "Not provided",
    projectDescription: answers.description,
    requirements: JSON.stringify(requirements),
    consent: "Customer agreed to be contacted about this project enquiry.",
  };

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formspreePayload),
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json({ error: "Formspree could not accept the enquiry. Please try again or email us directly." }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "Could not send the enquiry. Check your connection and try again." }, { status: 502 });
  }

  return Response.json({ ok: true, reference, estimate });
}

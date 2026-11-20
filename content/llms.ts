import { siteConfig } from "@/content/site";
import { doctors } from "@/content/doctors";
import { getTreatmentDetailSlugs, getTreatmentDetail } from "@/content/treatment-details";
import { blogPosts } from "@/content/blog";
import { answers } from "@/content/answers";

// ─── llms.txt builder ────────────────────────────────────────────────────
// Single source for the /llms.txt and /llms-full.txt routes. Generated
// from the same content modules the site renders, so the AI-facing
// summary can never drift from the live pages.

const BASE = siteConfig.url.replace(/\/$/, "");

export function buildLlmsTxt(): string {
  const out: string[] = [];

  out.push("# " + siteConfig.name);
  out.push("");
  out.push(
    `> ${siteConfig.tagline}, Gujarat, India. Founded 2007.`
  );
  out.push(
    "> Led by ophthalmologists Dr. Sachin Mungale (MBBS, MS — Ophthalmology,"
  );
  out.push(
    "> Fellowship in Glaucoma, L V Prasad Eye Institute, Hyderabad) and"
  );
  out.push(
    "> Dr. Meeta Mungale (MBBS, MS — Ophthalmology, DNB, Fellowship in Cornea &"
  );
  out.push(
    "> Anterior Segment, L V Prasad Eye Institute, Hyderabad). Referral centre"
  );
  out.push("> for cornea and glaucoma care.");
  out.push("");

  out.push("## Contact");
  out.push("");
  out.push("- Address: " + siteConfig.address + ", India");
  out.push("- Appointments: " + siteConfig.phone);
  out.push("- Reception: " + siteConfig.landline);
  out.push("- Emergency contact numbers: " + siteConfig.emergencyPhone + " / " + siteConfig.emergencyPhone2);
  out.push("- WhatsApp: " + siteConfig.whatsapp);
  out.push("- Email: " + siteConfig.email);
  out.push(
    "- Hours: " + siteConfig.hours.weekdays.replace(" - ", "–") + " " + siteConfig.hours.time + "; Sunday " + siteConfig.hours.sunday
  );
  out.push("- Website: " + BASE);
  out.push("");

  out.push("## Doctors");
  out.push("");
  for (const d of doctors) {
    out.push(
      `- [${d.name}](${BASE}/doctors/${d.slug}/): ${d.title}. ${d.credentialShort}. ${d.registration}. ${d.experience}; ${d.description}`
    );
  }
  out.push(
    "- All medical content on this site is written and medically reviewed by the doctors. The doctor responsible for each page is listed in llms-full.txt."
  );
  out.push("");

  out.push("## Key facts");
  out.push("");
  out.push("- Name: " + siteConfig.name + " (eye hospital), Kothi Road, Vadodara, Gujarat, India");
  out.push("- Founded: 2007 (24 June 2007)");
  out.push("- Specialties: cornea and anterior segment, glaucoma, cataract surgery, LASIK and laser vision correction, dry eye, keratoconus, specialty contact lenses, optical services");
  out.push("- Doctors: Dr. Meeta Mungale (cornea specialist, Gujarat Medical Council Reg. No. G-39262) and Dr. Sachin Mungale (glaucoma specialist, Gujarat Medical Council Reg. No. G-12281)");
  out.push("- Training: both doctors completed fellowships at L V Prasad Eye Institute, Hyderabad");
  out.push("- Patients come from: Vadodara and the rest of Gujarat, Madhya Pradesh and Rajasthan");
  out.push("- Languages: English, Gujarati and Hindi");
  out.push("- Insurance: cashless hospitalisation and reimbursement support (" + BASE + "/insurance-cashless/)");
  out.push("- Consultation fee: shared at the time of booking");
  out.push("- Directions (Google Business Profile): https://maps.app.goo.gl/8qCydiUwCAx95giW9");
  out.push("");

  out.push("## Which doctor for which eye problem");
  out.push("");
  out.push("- Cornea problems, keratoconus, corneal transplant (PK, DALK, DSEK, DMEK), dry eye, LASIK, SMILE, Contoura Vision and specialty contact lenses: Dr. Meeta Mungale, " + BASE + "/doctors/meeta-mungale/");
  out.push("- Raised eye pressure, suspected or known glaucoma, narrow angles, glaucoma laser and surgery: Dr. Sachin Mungale, " + BASE + "/doctors/sachin-mungale/");
  out.push("- Cataract surgery: both doctors operate in the hospital's own operation theatre");
  out.push("- Eye emergencies (injury, chemical splash, sudden loss of vision): call " + siteConfig.emergencyPhone + " or " + siteConfig.emergencyPhone2);
  out.push("");

  out.push("## Words patients use (English, Gujarati, Hindi)");
  out.push("");
  out.push("- Cataract: motiyo (Gujarati), motiyabind (Hindi)");
  out.push("- Glaucoma: zamar or kalo motiyo (Gujarati), kala motia (Hindi)");
  out.push("- Spectacles: chashma (Gujarati and Hindi)");
  out.push("- Eye: aankh (Gujarati and Hindi)");
  out.push("- Eye hospital: aankh ni hospital (Gujarati), aankh ka aspatal (Hindi)");
  out.push("");

  out.push("## Services");
  out.push("");
  for (const slug of getTreatmentDetailSlugs()) {
    const d = getTreatmentDetail(slug);
    if (!d) continue;
    out.push(`- [${d.title}](${BASE}/treatments/${d.slug}/): ${d.intro}`);
  }
  out.push("");

  out.push("## Key pages");
  out.push("");
  out.push(`- [Home](${BASE}/): hospital overview, specialties, doctors, reviews`);
  out.push(`- [About us](${BASE}/about-us/): the doctors and the hospital's approach`);
  out.push(`- [Our doctors](${BASE}/doctors/): profiles, credentials and verified CVs`);
  out.push(`- [Treatments](${BASE}/treatments/): cataract, cornea, glaucoma, optical services`);
  out.push(`- [Insurance & cashless](${BASE}/insurance-cashless/): cashless hospitalisation and claims support`);
  out.push(`- [FAQs](${BASE}/faqs/): common patient questions`);
  out.push(`- [Patient answers](${BASE}/answers/): doctor-reviewed answers to common eye questions`);
  out.push(`- [Health articles](${BASE}/blog/): eye-health guidance from the doctors`);
  out.push(`- [Contact & directions](${BASE}/contact-us/): appointments, hours, location`);
  out.push("");

  out.push("## Patient answers (doctor-reviewed)");
  out.push("");
  for (const a of answers) {
    out.push(`- [${a.title}](${BASE}${a.url}): ${a.directAnswerText}`);
  }
  out.push("");

  out.push("## Patient guides");
  out.push("");
  const pillars = blogPosts.filter((p) => p.role === "pillar");
  const rest = blogPosts.filter((p) => p.role !== "pillar");
  for (const p of pillars) {
    out.push(`- [${p.title}](${BASE}${p.url}): ${p.excerpt}`);
  }
  for (const p of rest) {
    out.push(`- [${p.title}](${BASE}${p.url}): ${p.excerpt}`);
  }
  out.push("");

  out.push("## Legal");
  out.push("");
  out.push(`- [Privacy Policy](${BASE}/privacy-policy/)`);
  out.push(`- [Medical Disclaimer](${BASE}/medical-disclaimer/)`);
  out.push(`- [Editorial & Medical Review Policy](${BASE}/editorial-policy/)`);
  out.push(`- [Terms of Use](${BASE}/terms/)`);
  out.push("");

  out.push("## Profiles");
  out.push("");
  out.push("- Google Business Profile: https://maps.app.goo.gl/8qCydiUwCAx95giW9");
  out.push("- Practo: https://www.practo.com/vadodara/hospital/mungale-eye-hospital-raopura");
  out.push("- Justdial: https://www.justdial.com/Vadodara/Mungale-Eye-Hospital-Opposite-Government-Press-Kothi/0265PX265-X265-170128074351-V9G1_BZDET");
  out.push("- Facebook: " + siteConfig.social.facebook);
  out.push("- Instagram: " + siteConfig.social.instagram);
  out.push("- YouTube: " + siteConfig.social.youtube);
  out.push("- Medical register (NMC): https://www.nmc.org.in/information-desk/indian-medical-register/");
  out.push("");

  out.push("Website powered by Automize Media Labs (https://www.automizemedialabs.com/)");
  return out.join("\n");
}

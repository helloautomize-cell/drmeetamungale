import type { ReviewerKey } from "@/content/doctors";
import { GLOSSARY, termLabel, type GlossaryKey } from "@/content/glossary";

// "Full name (SHORT): explanation" — the visible two-line note under a
// procedure/test name on treatment pages.
function noteLine(key: GlossaryKey): string {
  const t = GLOSSARY[key];
  return `${termLabel(key)}: ${t.explanation}`;
}

export interface TreatmentDetailSection {
  heading: string;
  body: string;
  /** Plain-language lines under the title, sourced from content/glossary.ts */
  notes?: string[];
}

export interface TreatmentDetail {
  slug: string;
  title: string;
  intro: string;
  sections: TreatmentDetailSection[];
  // Reviewer mapping confirmed by both doctors (Oct 2026).
  reviewedBy?: ReviewerKey | ReviewerKey[];
  reviewedOn?: string;
}

// ─── 6.3 treatment detail bodies ────────────────────────────────────────
// ALL body copy VERBATIM from archive/content/pages/<slug>.md.
// Equipment names kept exactly as published (Ellips FXO, Oertli CataRhex 3,
// ANTERION, ZEISS HFA3, SLT, YAG, GATT, Rose K…). No invented text.
export const treatmentDetails: TreatmentDetail[] = [
  {
    slug: "cataract-surgery",
    reviewedOn: "2026-11-17", // doctor-approved edits, 17 Nov 2026
    reviewedBy: ["sachin", "meeta"],
    title: "Cataract Surgery",
    // TODO(doctor): approve any pricing statement — "very reasonable prices"
    // was a price claim; reworded to a neutral availability statement.
    intro:
      "Phacoemulsification is a short day-care procedure. A range of intraocular lenses is offered.",
    sections: [
      {
        heading: "Ellips FXO",
        body: "Ellips FXO AMO Phaco Machine (Sovereign Compact System With Advanced Ellips FXO Technology), used for phacoemulsification cataract surgery.",
      },
      {
        heading: "OERTLI CataRhex 3",
        body: "The Oertli CataRhex 3 is a surgical platform used for cataract and glaucoma surgery. A compact and lightweight phaco machine with an integrated compressor for anterior vitrectomy. It has a control panel with bright displays, logical button arrangement, and a pivotable display panel. The CataRhex 3 can be used for both cataract and glaucoma surgery.",
      },
    ],
  },
  {
    slug: "cornea-evaluation",
    reviewedBy: "meeta",
    title: "Cornea Evaluation",
    intro:
      "An imaging slit lamp used for detailed eye examination.",
    sections: [
      {
        heading: "LED CSO Slit Lamp With Imaging",
        body: "Slit lamp with brilliant LED illumination which allows simultaneous visualisation by both doctors and relatives of the patient. It has imaging systems that capture photos and real time videos of the eye, used for detailed eye examination.",
      },
      {
        heading: "Corneal Handy Pachymeter SP-100",
        body: "Pachymetry is a procedure to measure the corneal thickness of our eyes. This can be done in two ways: Optical and Ultrasonic of which the ultrasonic measurement is slightly more accurate. This is required in conditions of glaucoma and cornea.",
      },
      {
        heading: "Dry Eye Analysis (IDRA)",
        body: "The IDRA is a non-invasive, user-friendly ophthalmic device that analyzes tear film layers, diagnoses dry eye disease, offers automated lipid analysis, and provides 3D demonstrations with documented results and treatment options.",
      },
      {
        heading: "EM-3000 TOMEY Specular Microscope",
        body: "Specular microscopy is a photographic technique that allows you to visualize and analyze the corneal endothelium’s size, shape and population of the endothelial cells. It is useful in conditions like Fuch’s endothelial dystrophy, pseudophakic bullous keratopathy.",
      },
      {
        heading: "Rose K Contact Lens",
        body: "Rose K lenses improve visual acuity in keratoconus; fit and result vary by eye.",
      },
      {
        heading: "Scleral Contact Lens",
        body: "Scleral contact lenses are large-diameter, gas-permeable lenses designed for individuals with keratoconus, dry eyes, Stevens-Johnson syndrome, or irregular corneas.",
      },
      {
        heading: "Anterion",
        body: "The ANTERION is an advanced, optical coherence tomography (OCT)-based device specifically designed for anterior segment imaging, including corneal tomography. It provides high-resolution cross-sectional images of the cornea, as well as detailed measurements of corneal thickness, curvature, and elevation. This helps in diagnosing and managing corneal diseases like keratoconus and planning procedures such as refractive surgeries. The device’s precision allows for a comprehensive evaluation of the cornea, ensuring accurate and reliable assessments.",
      },
    ],
  },
  {
    slug: "corneal-treatments",
    reviewedBy: "meeta",
    title: "Corneal Treatments",
    intro:
      "Corneal treatments address infections, injuries, or conditions through medication, surgeries, or specialized therapies.",
    sections: [
      {
        heading: "Keratoconus Treatment",
        body: "Keratoconus is a progressive eye disease where the cornea thins and bulges into a cone shape, distorting vision. Treatments for progressive keratoconus include: Corneal Collagen Cross-linking (C3R), Scleral and semi-scleral lenses, Corneal transplant.",
        notes: [`${GLOSSARY.cxl.full}: ${GLOSSARY.cxl.explanation}`],
      },
      {
        heading: "Corneal Infection",
        body: "Eye infections can be caused by viruses, bacteria, or fungi. A microbiology test (scraping) helps determine whether it’s bacterial or fungal, guiding treatment.",
      },
      {
        heading: "Transplantation",
        body: "Corneal transplantation involves replacing a diseased cornea with a healthy donor cornea. Indications include infection, keratoconus, or post-surgery complications. Newer techniques allow for partial corneal replacement: Deep Anterior Lamellar Keratoplasty (DALK) replaces anterior layers of the cornea. Descemet’s Stripping Endothelial Keratoplasty (DSEK) replaces Descemet’s layer. Penetrating Keratoplasty (PK) replaces all five layers of the cornea.",
        notes: [noteLine("dalk"), noteLine("dsek"), noteLine("keratoplasty")],
      },
      {
        heading: "Chemical Burns",
        body: "Patients with chemical eye injuries require emergency medical care. Treatment may involve amniotic membrane transplantation, tenonplasty, or tarsorrhaphy. Further treatment could include conjunctival autografts, Simple Limbal Epithelial Transplantation (SLET), penetrating keratoplasty, keratoprosthesis for vision restoration.",
        notes: [noteLine("slet")],
      },
      {
        heading: "Dry Eye Treatments",
        body: "Evaluation of dry eye involves assessing tear production and evaporation.",
      },
      {
        heading: "Eye Allergy Treatments",
        body: "Allergic eye symptoms can be easily identified and may contribute to vision loss if untreated.",
      },
      {
        heading: "Steven Johnson Syndrome",
        body: "A rare disorder affecting the skin and mucous membranes, often triggered by medications or infections. Treatment involves ocular lubrication and surveillance of infections. In the acute stage, amniotic membrane transplantation is performed, while in the chronic stage, mucous membrane grafts and scleral lenses are offered.",
      },
    ],
  },
  {
    slug: "glaucoma-evaluation",
    reviewedOn: "2026-11-17", // doctor-approved edits, 17 Nov 2026
    reviewedBy: "sachin",
    title: "Glaucoma Evaluation",
    intro:
      "Glaucoma evaluation measures eye pressure, optic nerve health, and visual field to detect vision loss.",
    sections: [
      {
        heading: "Tonometry",
        body: "At Mungale Eye Hospital we have tonometers as shown below, which measures the eye pressure.",
      },
      {
        heading: "Goldmann Applanation Tonometer",
        body: "Goldmann applanation tonometry — the standard clinical method for measuring eye pressure.",
      },
      {
        heading: "Perkins Hand Held Tonometer",
        body: "Used for patients who cannot sit at the slit lamp, such as older or immobile patients, and for children examined under general anaesthesia.",
      },
      {
        heading: "Tono-pen AVIA",
        body: "For scarred corneas, edematous corneas, and irregular astigmatism following keratoplasty.",
      },
      {
        heading: "Gonioscopy Lenses",
        body: "Gonioscopy is performed during the eye exam to evaluate the internal drainage system of the eye, also referred to as the anterior chamber angle. Gonioscopy lenses help us to differentiate different types of glaucomas which in turn helps us to treat glaucomas appropriately.",
      },
      {
        heading: "ZEISS Humphrey Field Analyzer 3",
        body: "The ZEISS Humphrey Field Analyzer 3 (HFA3) maps visual fields, detects early vision loss, and aids in treatment planning for conditions like glaucoma.",
      },
      {
        heading: "Fundus Camera",
        body: "Fundus photography is taking the image of the retina of the eye with a fundus camera. Fundus photography is important for diagnosing and treating various posterior segments and other ocular diseases.",
      },
      {
        heading: "iCare IC100 Tonometer",
        body: "With this tonometer, you can measure the intraocular pressure of patients in a sitting or standing position.",
      },
      {
        heading: "Pachymetry",
        body: "It measures corneal thickness. Corneal thickness affects glaucoma management; hence, measurement of corneal thickness is very important.",
      },
      {
        heading: "Perimetry / Visual Field",
        body: "Peripheral vision is affected in glaucoma. Hence in the initial part of the disease the patient is unaware of this and is symptom free. Measurement of peripheral vision helps us in quantifying the disease which helps in further management of the disease. The visual field needs to be repeated at least every year.",
      },
      {
        heading: "Optical Coherence Tomography (OCT)",
        body: "OCT is very useful in assessing the structural damage to the eye. It helps in identifying early glaucoma cases.",
        notes: [noteLine("oct")],
      },
    ],
  },
  {
    slug: "glaucoma-treatments",
    reviewedOn: "2026-11-17", // doctor-approved edits, 17 Nov 2026
    reviewedBy: "sachin",
    title: "Glaucoma Treatments",
    intro:
      "Glaucoma treatments include eye drops, oral medications, laser therapy, and surgical options to lower eye pressure.",
    sections: [
      {
        heading: "Selective Laser Trabeculoplasty (SLT)",
        body: "SLT lowers eye pressure for many patients and can be repeated; its effect can lessen over time and drops may still be needed. Your doctor will explain the likely benefit for your eyes.",
        notes: [noteLine("slt")],
      },
      {
        heading: "Nd:YAG Laser Peripheral Iridotomy",
        body: "Nd:YAG iridotomy creates a small opening in the iris so fluid can drain; it is a short clinic procedure, and your doctor will explain its risks and benefits for your eyes.",
        notes: [noteLine("yagIridotomy")],
      },
      {
        heading: "Glaucoma surgery — conventional and Minimally Invasive Glaucoma Surgery (MIGS)",
        body: "Conventional surgery — Trabeculectomy with Mitomycin-C (MMC): a filtration surgery to lower intraocular pressure (IOP) by creating a drainage flap. Minimally Invasive Glaucoma Surgery (MIGS) — Gonioscopy-Assisted Transluminal Trabeculotomy (GATT) opens the trabecular meshwork to improve outflow of fluid; Kahook Dual Blade (KDB) excises part of the trabecular meshwork; iStent is a tiny device implanted to create a pathway for fluid drainage and lower IOP.",
        notes: [
          noteLine("conventionalGlaucomaSurgery"),
          noteLine("migs"),
          noteLine("gatt"),
        ],
      },
      {
        heading: "Glaucoma surgery — valve implants and congenital glaucoma",
        body: "Valve surgeries: Ahmed Glaucoma Valve (AGV), Ahmed ClearPath (ACP), Aurolab Aqueous Drainage Implant (AADI). Surgery for congenital glaucoma: Trabeculotomy + Trabeculectomy, Goniotomy, valve surgeries for severe cases, and GATT to enhance outflow from the anterior chamber.",
        notes: [noteLine("agv"), noteLine("trabeculotomyCongenital")],
      },
    ],
  },
  {
    slug: "optical-contact-lenses",
    // TODO(doctor): confirm mapping — optical/contact lenses mapped to
    // Dr. Meeta (cornea/anterior segment).
    reviewedBy: "meeta",
    title: "Optical & Contact Lenses",
    intro:
      "Optical and contact lenses correct vision by refracting light, providing options for myopia, hyperopia, and astigmatism.",
    sections: [
      {
        heading: "Optical & Contact Lenses",
        body: "We offer our eye patients various types of spectacles and contact lenses. This includes rigid lenses, soft lenses, and cosmetic lenses to change eye color. In addition, specialty contact lenses for keratoconus which includes Rose K lenses, mini scleral lenses, and Boston scleral lenses (PROSE) are also provided. Our contact lenses are custom-fit for your eyes and vision.",
      },
      {
        heading: "GL7000 Auto Lensometer",
        body: "The GL7000 also has a full-graphic LCD monitor that displays the measured values for both eyes at once. It comes with a high-speed thermal printer to quickly print out the measured data. It has the capability to verify the prescription of your Glasses Lens as well as your hard/soft Contact Lens.",
      },
    ],
  },
  // Added 17 Nov 2026 — in-house laser vision correction confirmed by
  // Dr. Meeta Mungale. Pending doctor review before going live.
  {
    slug: "lasik-laser-vision-correction",
    reviewedBy: "meeta",
    reviewedOn: "2026-11-17",
    title: "LASIK & Laser Vision Correction",
    intro:
      "LASIK, Contoura Vision, SMILE and PRK are done in-house at Mungale Eye Hospital, Kothi, Vadodara, after a detailed pre-LASIK evaluation of your cornea and tear film.",
    sections: [
      {
        heading: "LASIK",
        body: "A thin flap is made on the cornea, the laser reshapes the tissue underneath, and the flap is laid back. Vision usually clears within a day or two.",
      },
      {
        heading: "Contoura Vision",
        body: "Topography-guided LASIK that uses a detailed map of your cornea to plan the treatment for each eye.",
      },
      {
        heading: "SMILE",
        body: "Small Incision Lenticule Extraction: a thin disc of tissue is shaped inside the cornea and removed through a small keyhole opening, without a flap.",
      },
      {
        heading: "PRK",
        body: "Photorefractive Keratectomy treats the surface of the cornea without a flap. Recovery is slower, but it can suit some thinner corneas.",
      },
      {
        heading: "Pre-LASIK evaluation",
        body: "Corneal thickness (pachymetry), corneal tomography on the ANTERION, IDRA tear film analysis and a full eye examination decide whether laser vision correction is safe for your eyes and which type suits you.",
      },
    ],
  },
];

export function getTreatmentDetail(slug: string): TreatmentDetail | undefined {
  return treatmentDetails.find((t) => t.slug === slug);
}

export function getTreatmentDetailSlugs(): string[] {
  return treatmentDetails.map((t) => t.slug);
}

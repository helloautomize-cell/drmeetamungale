import type { TreatmentDraft } from "./index";

// LASIK service page patient guide — drafted 17 Nov 2026 from the site's
// own LASIK cluster articles, after Dr. Meeta Mungale confirmed that
// LASIK, Contoura Vision, SMILE and PRK are done in-house. Pending doctor
// review (see clients/mungale/05 review document). General patient-education
// phrasing only: no prices, success rates or outcome promises.

export const lasikLaserVisionCorrectionDraft: TreatmentDraft = {
  whatIsIt: [
    "Laser vision correction reshapes the cornea, the clear window at the front of the eye, so that light focuses properly on the retina. It can reduce or remove the need for glasses or contact lenses for short-sightedness (myopia), long-sightedness (hyperopia) and astigmatism.",
    "At Mungale Eye Hospital, Kothi, Vadodara, four types are done in-house: LASIK, Contoura Vision (topography-guided LASIK), SMILE and PRK. Which one suits you depends on your cornea, your prescription and your eyes' overall health.",
  ],
  symptoms: [
    "People usually consider laser vision correction when glasses or contact lenses get in the way of daily life: glasses that fog up on a scooter ride, contact lenses that sting after a long day at the laptop, or work and sport that need good vision without glasses.",
    "Laser vision correction is a choice, not a treatment for disease, so the bar for safety is high.",
  ],
  whoNeedsIt: [
    "You may be suitable if you are over 18, your glasses power has been stable for about a year, and your corneas are healthy and thick enough.",
    "Laser vision correction is usually not advised with keratoconus or a thin or irregular cornea, significant dry eye, some other eye diseases, or during pregnancy. In these cases the doctor explains the safer alternatives.",
  ],
  howDiagnosed: [
    "Every patient has a detailed pre-LASIK evaluation before any decision. It includes a full eye examination and glasses power check, corneal thickness (pachymetry), a map of the front and back of the cornea (tomography on the ANTERION) and a tear film analysis (IDRA) to look for dry eye.",
    "These tests show whether laser vision correction is safe for your eyes, and which type suits them. Two people with the same glasses number can receive different advice.",
  ],
  treatmentOptions: [
    "LASIK: a thin flap is made on the cornea, the laser reshapes the tissue underneath, and the flap is laid back in place.",
    "Contoura Vision: a topography-guided form of LASIK that uses a detailed map of your cornea to plan the treatment for each eye.",
    "SMILE (Small Incision Lenticule Extraction): a laser shapes a thin disc of tissue inside the cornea, which is removed through a small keyhole opening, without a flap.",
    "PRK (Photorefractive Keratectomy): the laser treats the surface of the cornea without a flap. Recovery is slower, but it can suit some thinner corneas.",
  ],
  whatToExpect: [
    "The procedure is done as a day-care visit with numbing eye drops, so it is not painful. The laser itself takes only a short time for each eye, though you should plan to spend a few hours at the hospital for preparation and checks.",
    "Bring someone to take you home, and do not drive on the day of the procedure.",
  ],
  recovery: [
    "After LASIK, Contoura Vision or SMILE, most people see clearly within a day or two, with vision continuing to settle over the following weeks. After PRK, the surface takes a few days to heal, so discomfort and blurring last longer.",
    "Use the prescribed drops exactly as advised, do not rub your eyes, avoid swimming, dust and eye make-up for the period your doctor advises, and keep every follow-up visit.",
  ],
  risks: [
    "Laser vision correction is safe for suitable eyes, but no procedure is risk free. Possible effects include dry eye, glare and haloes at night, and a small remaining power that may need glasses or a further treatment. Rarely, the cornea can weaken after surgery, which is why careful testing beforehand matters most.",
  ],
  costAndInsurance: [
    "The cost depends on the technique and the tests needed. The team gives a written estimate after the pre-LASIK evaluation. Most health insurance policies treat laser vision correction as elective and do not cover it; see /insurance-cashless/ or ask the team.",
  ],
  urgentHelp:
    "After laser vision correction, increasing pain, redness, discharge or a sudden drop in vision needs care the same day. Call +91 97233 11209 or +91 81402 50055, or go to the nearest emergency department.",
  faqs: [
    {
      question: "Is LASIK done at Mungale Eye Hospital?",
      answer:
        "Yes. LASIK, Contoura Vision, SMILE and PRK are done in-house at Mungale Eye Hospital, Kothi, Vadodara, after a detailed pre-LASIK evaluation. Book on +91 81400 50055 by call or WhatsApp.",
    },
    {
      question: "Is LASIK painful?",
      answer:
        "No. Numbing eye drops are used, so most people feel only some pressure for a short time. The eyes may feel gritty or watery for a few hours afterwards.",
    },
    {
      question: "Which is better: LASIK, Contoura Vision, SMILE or PRK?",
      answer:
        "No single type is best for everyone. The right choice depends on your corneal thickness and shape, your prescription, your work and your eyes' surface. The pre-LASIK evaluation decides which options are safe for you.",
    },
    {
      question: "Can I have LASIK if I have keratoconus or a thin cornea?",
      answer:
        "Usually not. Laser vision correction removes corneal tissue, which can weaken a cornea that is already thin or irregular. Your doctor will explain safer options to correct your vision.",
    },
    {
      question: "When can I return to work after LASIK?",
      answer:
        "Many people return to desk work within a few days after LASIK, Contoura Vision or SMILE. PRK usually needs a longer break. Your doctor advises based on your recovery.",
    },
    {
      question: "Is LASIK covered by insurance?",
      answer:
        "Most health insurance policies in India treat laser vision correction as elective and do not cover it. The team can check your policy and gives a written estimate after the evaluation.",
    },
  ],
};

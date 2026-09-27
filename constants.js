import heroBanner from "./src/assets/hero-image.png";
import heroBannerMobile from "./src/assets/hero-image-mobile.png";
import howItWorksImg from "./src/assets/how-it-works.jpg";
import bowenPractice from "./src/assets/bowen-practice.jpeg";
import emmetPractice from "./src/assets/emmet-practice.jpeg";
import trePractice from "./src/assets/tre-practice.jpeg";
import bowenLogo from "./src/assets/bowen-logo.png";
import emmetLogo from "./src/assets/emmet-logo.png";
import treLogo from "./src/assets/tre-logo.png";
import marionImage from "./src/assets/about-marion.jpeg";
import aboutSummaryBanner from "./src/assets/about-summary-banner.jpeg";

export const site = {
  name: "Release & Restore",
  url: "https://releaseandrestore.co.za",
  description:
    "Bowen Therapy, Emmett Technique and TRE® provider in Somerset West, helping clients across Strand, Gordon's Bay and the Helderberg release tension, restore balance and move with greater ease.",
  themeColor: "#001f5c",
};

export const pages = [
  {
    path: "/",
    title:
      "Bowen Therapy, Emmett & TRE® Provider in Somerset West | Release & Restore",
    description:
      "Release & Restore offers Bowen Therapy, Emmett Technique and TRE® in Somerset West. Gentle, hands-on therapies serving Strand, Gordon's Bay, Stellenbosch and the Helderberg.",
  },
  {
    path: "/about",
    title: "About Marion Coetzee — Bowen & TRE® Provider Somerset West",
    description:
      "Meet Marion Coetzee — Bowen Therapy, Emmett Technique and TRE® provider in Somerset West with 20+ years of experience serving the Helderberg community.",
  },
  {
    path: "/bowen-and-emmett",
    title: "Bowen & Emmett Provider in Somerset West | Release & Restore",
    description:
      "Looking for a Bowen provider near you? Gentle Bowen Therapy and Emmett Technique in Somerset West, also serving Strand, Gordon's Bay and Stellenbosch.",
  },
  {
    path: "/tre",
    title: "TRE® Provider in Somerset West (Tension & Trauma Release) | Release & Restore",
    description:
      "TRE® (Tension & Trauma Releasing Exercises) provider in Somerset West. Guided sessions for stress, tension and nervous system regulation in the Helderberg.",
  },
  {
    path: "/faq",
    title: "FAQs — Bowen, Emmett & TRE® in Somerset West | Release & Restore",
    description:
      "Answers about Bowen Therapy, Emmett Technique and TRE® sessions in Somerset West — what to expect, who they're for, where we're located and how to book.",
  },
  {
    path: "/contact",
    title: "Contact & Book — Somerset West Bowen & TRE® | Release & Restore",
    description:
      "Book Bowen Therapy, Emmett or TRE® in Somerset West. Contact us via WhatsApp, email or phone — serving Strand, Gordon's Bay and the Helderberg.",
  },
];

export const navigationLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Methods",
    href: "/",
    submenu: [
      {
        label: "TRE® — Tension & Trauma Releasing Exercises",
        href: "/tre",
      },
      {
        label: "Bowen & Emmett",
        href: "/bowen-and-emmett",
      },
    ],
  },
  {
    label: "FAQ",
    href: "/faq",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const faqs = [
  {
    question:
      "What is the difference between Bowen Therapy and the Emmett Technique?",
    answer:
      "Bowen Therapy uses precise, rolling movements over muscles, tendons, ligaments and fascia, with short pauses that give the body time to respond and initiate its own healing. The Emmett Technique uses light finger pressure on specific 'Emmett Points' to ease muscular tension and improve movement. Both are gentle and hands-on, and the Emmett Technique can also be integrated with Bowen Therapy.",
  },
  {
    question:
      "How is TRE® different from Bowen Therapy and the Emmett Technique?",
    answer:
      "Bowen Therapy and the Emmett Technique are hands-on treatments applied by the practitioner. TRE® (Tension & Trauma Releasing Exercises) is a guided practice that encourages the body to activate its natural therapeutic tremor mechanism, releasing tension without the need to relive or talk through experiences. You remain in control throughout and learn a self-care tool you can use independently.",
  },
  {
    question: "Do I need to remove my clothes for a session?",
    answer:
      "No. The Emmett Technique is performed fully clothed whenever possible, and Bowen Therapy is a gentle, fully clothed bodywork treatment. Simply wear comfortable clothing you can relax in.",
  },
  {
    question: "Are these therapies suitable for children and older adults?",
    answer:
      "Yes. Both Bowen Therapy and the Emmett Technique are gentle enough for people of all ages—from newborn babies to older adults. TRE® is suitable for most people and can be adapted to different levels of mobility and fitness.",
  },
  {
    question: "Can Bowen Therapy and the Emmett Technique be combined?",
    answer:
      "Yes. The Emmett Technique can be provided as a stand-alone therapy or integrated with Bowen Therapy to enhance relaxation and support the body's natural healing processes.",
  },
  {
    question: "Is TRE® safe — do I need any experience?",
    answer:
      "TRE® is suitable for most people and can be adapted to your mobility and fitness. No prior experience is needed. Each session is guided at your own pace in a safe, supportive environment where you remain in control throughout.",
  },
  {
    question: "What should I expect in my first session?",
    answer:
      "We begin by talking through your concerns and history, then plan a session tailored to your needs. Every session is calm and unhurried, guided by how your body responds.",
  },
  {
    question: "Where are you located, and which areas do you serve?",
    answer:
      "Release & Restore is based in Somerset West, South Africa. Clients visit from across the Helderberg — including Strand, Gordon's Bay, Stellenbosch, Lwandle and Macassar — for Bowen Therapy, Emmett Technique and TRE® sessions. Contact us on WhatsApp to confirm directions and the best time to visit.",
  },
  {
    question: "How do I find a Bowen or TRE® provider near me?",
    answer:
      "Look for a certified practitioner with professional training and experience. If you're in or near Somerset West, Strand, Gordon's Bay or Stellenbosch, you're welcome to book with Marion Coetzee at Release & Restore — a certified Bowen practitioner, certified Emmett practitioner and certified TRE® provider with 20+ years of experience.",
  },
  {
    question: "Do these therapies replace medical treatment?",
    answer:
      "No. These are gentle complementary therapies. They are not intended to diagnose or replace conventional medical care, but can be a valuable addition to your overall health and wellness plan.",
  },
];
export const methods = [
  {
    key: "bowen",
    title: "Bowen Therapy",
    href: "/bowen-and-emmett",
    external: {
      label: "Bowen Therapy — the Bowen Association UK",
      href: "https://www.bowen-technique.co.uk/",
    },
    logo: bowenLogo,
    img: bowenPractice,
    summary:
      "Bowen Therapy is a gentle, hands-on bodywork technique that encourages the body's natural ability to heal and restore balance. Using precise, rolling movements over muscles, tendons, ligaments and fascia, it stimulates the nervous system and promotes deep relaxation.",
    introduction: [
      "Bowen Therapy is a gentle, hands-on bodywork technique that encourages the body's natural ability to heal and restore balance. Using a series of precise, rolling movements over muscles, tendons, ligaments, and fascia, Bowen Therapy stimulates the nervous system and promotes deep relaxation.",
      "Unlike many forms of bodywork, Bowen Therapy is performed using light pressure, with short pauses between sets of movements. These pauses give the body time to respond, allowing the nervous system to process the information and initiate its own healing mechanisms.",
    ],
    reasons: {
      heading: "Many people seek Bowen Therapy for support with:",
      items: [
        "Back, neck, and shoulder pain",
        "Muscle and joint discomfort",
        "Sports injuries",
        "Headaches and migraines",
        "Sciatica",
        "Stress and tension",
        "Fatigue",
        "Postural imbalances",
        "Pregnancy-related discomfort",
        "General health and wellbeing",
      ],
    },
    approach:
      "Every Bowen session is tailored to the individual's needs. Because Bowen Therapy works holistically, many clients notice improvements beyond the area of concern, including better sleep, reduced stress, increased mobility, and an overall sense of wellbeing. Bowen Therapy is suitable for people of all ages—from newborn babies to older adults—and can complement conventional medical care. While it is not intended to diagnose or replace medical treatment, it can be a valuable addition to your overall health and wellness plan.",
    closing:
      "At Release & Restore, Bowen Therapy is offered in a calm, supportive environment where your body is given the opportunity to relax, reset, and heal naturally.",
  },
  {
    key: "emmet",
    title: "Emmett Technique",
    href: "/bowen-and-emmett",
    external: {
      label: "EMMETT Technique international headquarters",
      href: "https://www.emmett-technique-hq.com/",
    },
    logo: emmetLogo,
    img: emmetPractice,
    summary:
      "The Emmett Technique is a gentle, safe, and effective muscle release therapy that uses light finger pressure on specific points of the body to help ease muscular tension, improve movement, and promote relaxation. Many people experience changes during or shortly after treatment.",
    introduction: [
      "The Emmett Technique is a gentle, safe, and effective muscle release therapy that uses light finger pressure on specific points of the body to help ease muscular tension, improve movement, and promote relaxation. Developed by Ross Emmett, this unique approach works by applying precise, gentle pressure to specific 'Emmett Points'. These points communicate with the brain through the nervous system, encouraging muscles to relax and allowing the body to move more freely. Many people experience changes during or shortly after treatment.",
      "Treatment is performed fully clothed whenever possible and is gentle enough for people of all ages, from children to older adults. Sessions can be provided as a stand-alone therapy or integrated with Bowen Therapy to enhance relaxation and support the body's natural healing processes.",
    ],
    reasons: {
      heading: "The Emmett Technique may help with:",
      items: [
        "Neck and shoulder tension",
        "Back discomfort",
        "Hip and pelvic tightness",
        "Arm and wrist discomfort",
        "Knee and leg pain",
        "Restricted movement and flexibility",
        "Poor posture",
        "Muscle tightness following exercise",
        "Stress-related muscular tension",
        "General aches and pains",
      ],
    },
    approach:
      "Many clients report feeling lighter, more balanced, and able to move with greater ease following treatment. The Emmett Technique can be a valuable complementary therapy for improving comfort, mobility, and overall wellbeing.",
    closing:
      "At Release & Restore, the Emmett Technique is offered with a gentle, holistic approach, helping your body release tension, restore balance, and move with greater comfort and freedom.",
  },
  {
    key: "tre",
    title: "TRE®",
    subtitle: "Tension & Trauma Releasing Exercises",
    href: "/tre",
    external: {
      label: "TRE® for All — official Trauma Prevention site",
      href: "https://traumaprevention.com/",
    },
    logo: treLogo,
    img: trePractice,
    summary:
      "TRE® (Tension & Trauma Releasing Exercises) is a gentle, body-based practice developed by Dr. David Berceli to help release deep muscular tension and support regulation of the nervous system. Through simple exercises, the body activates its natural therapeutic tremor mechanism to release accumulated stress and tension.",
    introduction: [
      "TRE® (Tension & Trauma Releasing Exercises) is a gentle, body-based practice developed by Dr. David Berceli to help release deep muscular tension and support regulation of the nervous system. Through a simple series of exercises, the body is encouraged to activate its natural therapeutic tremor mechanism—a normal, involuntary response that helps release accumulated stress and tension.",
      "Stress, anxiety, trauma, and the demands of everyday life can become stored in the body, contributing to physical discomfort, emotional overwhelm, and nervous system dysregulation. TRE® works with the body's innate wisdom, allowing it to release tension safely and naturally without the need to relive or talk through difficult experiences.",
    ],
    reasons: {
      heading:
        "People choose TRE® for a variety of reasons, including support with:",
      items: [
        "Chronic stress and tension",
        "Anxiety and overwhelm",
        "Emotional resilience",
        "Better sleep",
        "Muscle tightness and physical tension",
        "Recovery from stressful life events",
        "Improved body awareness",
        "Nervous system regulation",
        "General health and wellbeing",
      ],
    },
    approach:
      "TRE® is suitable for most people and can be adapted to different levels of mobility and fitness. Each session is guided at your own pace, creating a safe and supportive environment where you remain in control throughout the process. As you learn the technique, you also develop a practical self-care tool that can be used independently to help manage stress and maintain wellbeing.",
    closing:
      "At Release & Restore, TRE® sessions are offered with compassion, respect, and individual guidance. Whether you are looking to reduce stress, reconnect with your body, or support your overall wellbeing, TRE® provides a gentle pathway towards greater balance, resilience, and relaxation.",
  },
];

export const hero = {
  heading: "Release Tension, Restore Balance",
  eyebrow: "Bowen • Emmett • TRE® provider in Somerset West",
  description:
    "Specialising in Bowen Therapy, Emmett Technique and TRE® in Somerset West — gentle, hands-on therapies that help your body heal naturally and move with greater freedom. Serving Strand, Gordon's Bay, Stellenbosch and the Helderberg.",
  image: heroBanner,
  imageMobile: heroBannerMobile,
  alt: "Physiotherapy treatment session",
  ctaPrimary: {
    label: "Book a consultation",
    href: "/contact",
  },
  ctaSecondary: {
    label: "Explore methods",
    href: "#methods",
  },
};

export const howItWorks = {
  heading: "A simple, supportive journey",
  description:
    "From your first conversation to follow-up care, every step is designed around you — calm, unhurried and tailored to how your body responds.",
  image: howItWorksImg,
  alt: "Client receiving a gentle therapy session",
  steps: [
    {
      title: "Book a consultation",
      description:
        "Reach out through the contact page, by whatsapp, phone call or email. We'll find a time that suits you.",
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    },
    {
      title: "Initial assessment",
      description:
        "We talk through your concerns and history, then plan a session tailored to your needs.",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    },
    {
      title: "Personalised treatment",
      description:
        "A gentle, fully clothed treatment followed by guidance so you can keep feeling the benefits.",
      icon: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
    },
  ],
};

export const about = {
  name: "Marion Coetzee",
  bio: "Marion is a gentle, experienced bodywork therapist dedicated to helping people release tension, reduce discomfort and restore balance. With a calm, holistic approach, she creates a safe space for your body to reset and heal naturally.",
  image: marionImage,
  alt: "Marion Coetzee, Bowen Therapy practitioner",
  features: [
    {
      title: "20+ years of experience",
      description: "Working with clients to support lasting recovery.",
    },
    {
      title: "Certified Emmett practitioner",
      description: "Trained in both gentle, hands-on techniques.",
    },
    {
      title: "Certified TRE® provider",
      description: "Guiding safe nervous-system and tension release.",
    },
    {
      title: "Certified Bowen practitioner",
      description: "Practising to professional, safe standards.",
    },
  ],
  cta: {
    label: "Book a consultation",
    href: "/contact",
  },
};

export const philosophy = {
  heading: "My approach",
  intro:
    "Therapy should never feel rushed or clinical. My work is built on a few simple principles that shape every session — so you always know what to expect and feel held throughout.",
  principles: [
    {
      title: "Gentle by nature",
      description:
        "Every technique I use is light, non-invasive and fully clothed. There is no forceful manipulation — just calm, respectful bodywork your body can actually receive.",
    },
    {
      title: "Holistic & client-led",
      description:
        "I treat the whole person, not just a symptom. Sessions are shaped around how you feel on the day, at a pace that keeps you comfortable and in control.",
    },
    {
      title: "A safe space to reset",
      description:
        "My priority is helping your nervous system settle. In a quiet, unhurried setting, your body is given the room it needs to release, restore and heal naturally.",
    },
  ],
};

export const contact = {
  whatsappNumber: "+27729061010",
  whatsappHref: "https://wa.me/27729061010",
  email: "marioncoe@mweb.co.za",
  phone: "+27 72 906 1010",
  phoneHref: "tel:+27729061010",
  address: "Somerset West, Western Cape, South Africa",
  mapQuery: "Somerset West, Western Cape, South Africa",
  areasServed: [
    "Somerset West",
    "Strand",
    "Gordon's Bay",
    "Stellenbosch",
    "Helderberg",
  ],
  operatingHours: [
    {
      days: "Monday - Friday",
      hours: "08:00 - 17:00",
    },
    {
      days: "Weekends",
      hours: "Closed",
    },
  ],
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/BowenTherapyStrand/about/",
    },
  ],
};

export const footer = {
  description:
    "Bowen Therapy, Emmett Technique and TRE® provider in Somerset West — helping clients across Strand, Gordon's Bay and the Helderberg release tension, restore balance and move with greater ease.",
  email: contact.email,
  phone: contact.phone,
  phoneHref: contact.phoneHref,
  address: contact.address,
  exploreTitle: "Explore",
  contactTitle: "Contact",
  copyright: "All Rights Reserved.",
};

export { aboutSummaryBanner };

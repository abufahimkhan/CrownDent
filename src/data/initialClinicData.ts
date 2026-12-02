import type { ClinicDatabase } from '../types/clinic.ts';

export const INITIAL_CLINIC_DATA: ClinicDatabase = {
  "settings": {
    "brandName": {
      "en": "CrownDent Dental Care",
      "bn": "ক্রাউনডেন্ট ডেন্টাল কেয়ার"
    },
    "tagline": {
      "en": "Dental Clinic and Oral Healthcare Centre",
      "bn": "ডেন্টাল ক্লিনিক এবং ওরাল হেলথকেয়ার সেন্টার"
    },
    "address": {
      "en": "63/C Asad Avenue, Mohammadpur, Dhaka, Bangladesh",
      "bn": "৬৩/সি আসাদ এভিনিউ, মোহাম্মদপুর, ঢাকা, বাংলাদেশ"
    },
    "landmarkNote": {
      "en": "Please call for directions before your first visit.",
      "bn": "প্রথমবার আসার আগে অনুগ্রহ করে ফোনে দিকনির্দেশনা জেনে নিন।"
    },
    "phones": [
      "+8801817545869"
    ],
    "primaryAppointmentPhone": "+8801817545869",
    "appointmentEmail": "admin@crowndentdental.com",
    "secondaryEmail": "crowndentdental@gmail.com",
    "secondaryEmailVerified": false,
    "workingDays": {
      "en": "Saturday to Thursday",
      "bn": "শনিবার থেকে বৃহস্পতিবার"
    },
    "closedDay": {
      "en": "Friday: Closed",
      "bn": "শুক্রবার: বন্ধ"
    },
    "hoursConfirmed": true,
    "confirmedHours": {
      "en": "Saturday–Thursday: 10:00 AM–2:00 PM and 5:00 PM–10:00 PM. Friday closed.",
      "bn": "শনিবার–বৃহস্পতিবার: সকাল ১০টা–দুপুর ২টা এবং বিকাল ৫টা–রাত ১০টা। শুক্রবার বন্ধ।"
    },
    "unconfirmedHoursMessage": {
      "en": "Please call to confirm visiting hours.",
      "bn": "ভিজিটিং আওয়ার নিশ্চিত করতে অনুগ্রহ করে কল করুন।"
    },
    "emergencyNoticeActive": false,
    "emergencyNotice": {
      "en": "Holiday & emergency notice: For severe facial swelling or breathing difficulty, seek immediate hospital emergency care.",
      "bn": "জরুরি বিজ্ঞপ্তি: মুখমণ্ডলে তীব্র ফোলা বা শ্বাসকষ্ট হলে নিকটস্থ হাসপাতালের জরুরি বিভাগে যোগাযোগ করুন।"
    },
    "heroHeadline": {
      "en": "Exceptional Dental Care. Beautiful Smiles.",
      "bn": "যত্নশীল দন্ত চিকিৎসা। সুস্থ ও সুন্দর হাসি।"
    },
    "heroDescription": {
      "en": "Discover personalized dental care for you and your family at CrownDent Dental Care in Mohammadpur, Dhaka. From routine examinations to restorative treatments and oral surgery, we help you understand your oral health and explore suitable treatment options.",
      "bn": "ঢাকার মোহাম্মদপুরে ক্রাউনডেন্ট ডেন্টাল কেয়ারে আপনার ও আপনার পরিবারের জন্য ব্যক্তিগতকৃত দন্ত চিকিৎসা সেবা নিন। নিয়মিত দাঁতের পরীক্ষা থেকে শুরু করে রেস্টোরেটিভ চিকিৎসা ও ওরাল সার্জারিতে আমরা প্রতিটি ধাপ স্পষ্টভাবে বুঝিয়ে সঠিক চিকিৎসা পরিকল্পনা প্রদান করি।"
    },
    "aboutSummary": {
      "en": "CrownDent Dental Care is a dental clinic in Mohammadpur, Dhaka, offering preventive, restorative and surgical dental care. Our approach focuses on understanding each patient’s concerns, explaining treatment options and encouraging healthy oral care habits. Whether you need a routine checkup or advice about a dental problem, contact our team to arrange a consultation.",
      "bn": "ক্রাউনডেন্ট ডেন্টাল কেয়ার ঢাকার মোহাম্মদপুরে অবস্থিত একটি নির্ভরযোগ্য ডেন্টাল ক্লিনিক ও ওরাল হেলথকেয়ার সেন্টার। এখানে প্রতিরোধমূলক, রেস্টোরেটিভ এবং সার্জিক্যাল দন্ত চিকিৎসা প্রদান করা হয়। প্রতিটি রোগীর সমস্যা মনোযোগ দিয়ে শোনা, চিকিৎসার বিকল্পগুলো সহজভাবে বুঝিয়ে বলা এবং দীর্ঘমেয়াদী মুখের স্বাস্থ্য সুরক্ষায় সচেতনতা গড়ে তোলাই আমাদের মূল লক্ষ্য।"
    },
    "whyChoosePoints": {
      "en": [
        "Personalized treatment planning",
        "Preventive oral health guidance",
        "A range of dental treatments in one location",
        "Clear communication about treatment options"
      ],
      "bn": [
        "প্রতিটি রোগীর প্রয়োজন অনুযায়ী ব্যক্তিগতকৃত চিকিৎসা পরিকল্পনা",
        "দাঁত ও মাড়ির রোগ প্রতিরোধে স্পষ্ট ও কার্যকর পরামর্শ",
        "একই স্থানে পরীক্ষা, চিকিৎসা ও প্রয়োজনীয় পরামর্শের সুবিধা",
        "চিকিৎসার প্রতিটি ধাপ ও বিকল্প সম্পর্কে স্বচ্ছ আলোচনা"
      ]
    },
    "appointmentBannerText": {
      "en": "Take the next step toward better oral health. Request a consultation with CrownDent Dental Care today.",
      "bn": "সুস্থ দাঁত ও সুন্দর হাসির পথে এগিয়ে যান। আজই ক্রাউনডেন্ট ডেন্টাল কেয়ারে পরামর্শের জন্য অ্যাপয়েন্টমেন্টের অনুরোধ করুন।"
    },
    "consultationFeeNote": {
      "en": "Historical consultation listing: BDT 300 for 15 minutes (awaiting clinic confirmation).",
      "bn": "পূর্ববর্তী তালিকাভুক্ত কনসালটেশন ফি: ১৫ মিনিটের জন্য ৩০০ টাকা (ক্লিনিকের অনুমোদনের অপেক্ষায়)।"
    },
    "consultationFeePublished": false,
    "whatsappNumber": "+8801817545869",
    "whatsappVerified": true,
    "googlePlaceId": "ChIJF-WOtDS_VTcRn1YIjxCbmYg",
    "googleMapsShareUrl": "https://share.google/Q82Hs5v4eoLdLXbua",
    "facebookUrl": "https://www.facebook.com/CrowndentDentalCare/",
    "legacyUrl": "https://crowndent.wixsite.com/dental",
    "clinicLogoUrl": "/assets/clinic/crowndent-logo.png"
  },
  "treatments": [
    {
      "slug": "dental-checkup",
      "category": {
        "en": "Examinations & Prevention",
        "bn": "দাঁতের পরীক্ষা ও প্রতিরোধ"
      },
      "name": {
        "en": "Routine Dental Checkups",
        "bn": "নিয়মিত দাঁতের পরীক্ষা (চেকআপ)"
      },
      "cardDescription": {
        "en": "Understand your oral health with a dental examination and individualized treatment plan.",
        "bn": "পূর্ণাঙ্গ মৌখিক পরীক্ষা এবং আপনার প্রয়োজন অনুযায়ী ব্যক্তিগতকৃত চিকিৎসা পরিকল্পনা।"
      },
      "fullDescription": {
        "en": "A dental checkup helps identify concerns affecting the teeth, gums and surrounding tissues. Your dentist may recommend further examination or imaging depending on your symptoms and findings.",
        "bn": "নিয়মিত ডেন্টাল চেকআপের মাধ্যমে দাঁত, মাড়ি ও মুখের অন্যান্য অংশের প্রাথমিক সমস্যা সহজেই শনাক্ত করা যায়। আপনার লক্ষণ ও পরীক্ষার ফলাফলের ওপর ভিত্তি করে চিকিৎসক পরবর্তী পরামর্শ বা ডেন্টাল এক্স-রে করার নির্দেশনা দিতে পারেন।"
      },
      "whenToSeekCare": {
        "en": "Routine assessment, tooth discomfort, sensitivity or concerns about oral health.",
        "bn": "নিয়মিত স্বাস্থ্য পরীক্ষা, দাঁতে ব্যথা, শিরশির অনুভূতি বা মুখের স্বাস্থ্য নিয়ে যেকোনো দুশ্চিন্তা হলে।"
      },
      "consultationProcess": {
        "en": "Discuss your concerns, undergo an examination and review recommended next steps.",
        "bn": "প্রথমে আপনার সমস্যা নিয়ে আলোচনা, এরপর দাঁত ও মাড়ি পরীক্ষা এবং পরবর্তী করণীয় সম্পর্কে বিস্তারিত পরিকল্পনা।"
      },
      "benefits": {
        "en": [
          "Early detection of tooth decay and gum concerns",
          "Clear explanation of findings and available options",
          "Structured preventive and restorative planning"
        ],
        "bn": [
          "দাঁতের ক্ষয় ও মাড়ির সমস্যা প্রাথমিক পর্যায়ে শনাক্তকরণ",
          "পরীক্ষার ফলাফল ও চিকিৎসার বিকল্প সম্পর্কে সহজ ব্যাখ্যা",
          "দীর্ঘমেয়াদী মৌখিক স্বাস্থ্যের জন্য সুপরিকল্পিত নির্দেশনা"
        ]
      },
      "faqs": [
        {
          "question": {
            "en": "What happens during a routine dental checkup?",
            "bn": "নিয়মিত ডেন্টাল চেকআপে কী কী পরীক্ষা করা হয়?"
          },
          "answer": {
            "en": "The dentist listens to your concerns, examines your teeth, gums and oral tissues, and explains any recommended next steps or imaging.",
            "bn": "চিকিৎসক আপনার সমস্যা শুনে দাঁত, মাড়ি ও মুখের ভেতরের টিস্যু পরীক্ষা করেন এবং প্রয়োজনে এক্স-রে বা পরবর্তী চিকিৎসার পরামর্শ দেন।"
          }
        }
      ],
      "seoTitle": "Routine Dental Checkups in Mohammadpur | CrownDent",
      "metaDescription": "Understand your oral health with a dental examination and individualized treatment plan. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Fees depend on the clinical assessment. Please contact the clinic for current consultation details.",
        "bn": "ফি পরীক্ষার ফলাফলের ওপর নির্ভর করে। বর্তমান কনসালটেশন ফি জানতে ক্লিনিকে যোগাযোগ করুন।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 1
    },
    {
      "slug": "preventive-dentistry",
      "category": {
        "en": "Examinations & Prevention",
        "bn": "দাঁতের পরীক্ষা ও প্রতিরোধ"
      },
      "name": {
        "en": "Preventive Dentistry",
        "bn": "প্রতিরোধমূলক দন্ত চিকিৎসা"
      },
      "cardDescription": {
        "en": "Build healthy oral care habits with professional preventive guidance.",
        "bn": "পেশাদার পরামর্শ ও সঠিক পরিচর্যার মাধ্যমে দাঁত ও মাড়ির রোগ প্রতিরোধ।"
      },
      "fullDescription": {
        "en": "Preventive dentistry focuses on reducing the risk of tooth decay and gum disease through regular assessment, oral hygiene advice and appropriate preventive measures.",
        "bn": "প্রতিরোধমূলক দন্ত চিকিৎসার মূল উদ্দেশ্য হলো নিয়মিত মূল্যায়ন, সঠিক ব্রাশিং ও ফ্লসিং পদ্ধতি শেখানো এবং খাদ্যাভ্যাস সংক্রান্ত নির্দেশনার মাধ্যমে দাঁতের ক্ষয় ও মাড়ির রোগের ঝুঁকি কমানো।"
      },
      "whenToSeekCare": {
        "en": "Questions about brushing, flossing, diet or maintaining oral health.",
        "bn": "সঠিক ব্রাশিং, ফ্লসিং, খাদ্যাভ্যাস বা পরিবারের সবার দাঁতের যত্ন সম্পর্কে জানতে চাইলে।"
      },
      "consultationProcess": {
        "en": "Receive individualized guidance and recommendations for follow-up care.",
        "bn": "আপনার দাঁত ও মাড়ির অবস্থা পর্যালোচনা করে ব্যক্তিগত যত্ন ও ফলো-আপের নির্দেশনা প্রদান।"
      },
      "benefits": {
        "en": [
          "Practical daily hygiene routines tailored to you",
          "Guidance on minimizing plaque buildup and enamel wear",
          "Proactive follow-up schedule for families"
        ],
        "bn": [
          "আপনার উপযোগী দৈনন্দিন দাঁত ও মাড়ির যত্নের নিয়মাবলি",
          "প্লাক জমা ও দাঁতের এনামেল ক্ষয় রোধে কার্যকর নির্দেশনা",
          "পরিবারের শিশু ও বয়স্কদের জন্য নিয়মিত ফলো-আপ পরিকল্পনা"
        ]
      },
      "faqs": [
        {
          "question": {
            "en": "How does preventive dentistry help avoid major procedures?",
            "bn": "প্রতিরোধমূলক দন্ত চিকিৎসা কীভাবে বড় জটিলতা এড়াতে সাহায্য করে?"
          },
          "answer": {
            "en": "Regular checkups and consistent oral hygiene habits help identify minor issues early before they require extensive restorative work.",
            "bn": "নিয়মিত পরীক্ষা ও সঠিক পরিচর্যা ছোটখাটো সমস্যাগুলো শুরুতেই ধরতে সাহায্য করে, ফলে জটিল চিকিৎসার প্রয়োজন কমে আসে।"
          }
        }
      ],
      "seoTitle": "Preventive Dentistry in Mohammadpur | CrownDent",
      "metaDescription": "Build healthy oral care habits with professional preventive guidance. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Contact the clinic for consultation details.",
        "bn": "বিস্তারিত জানতে ক্লিনিকে যোগাযোগ করুন।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 2
    },
    {
      "slug": "scaling-polishing",
      "category": {
        "en": "Dental Hygiene & Gum Care",
        "bn": "দাঁতের পরিচ্ছন্নতা ও মাড়ির যত্ন"
      },
      "name": {
        "en": "Scaling and Polishing",
        "bn": "স্কেলিং ও পলিশিং"
      },
      "cardDescription": {
        "en": "Professional cleaning to remove plaque, calculus and selected surface stains.",
        "bn": "দাঁতের প্লাক, পাথর (ক্যালকুলাস) ও বাইরের দাগ দূর করতে পেশাদার পরিচ্ছন্নতা সেবা।"
      },
      "fullDescription": {
        "en": "Scaling removes plaque and hardened calculus from tooth surfaces. Polishing may help remove some external stains. Cleaning is not the same as tooth whitening.",
        "bn": "স্কেলিং দাঁতের উপরিভাগে জমে থাকা প্লাক ও শক্ত পাথর (ক্যালকুলাস) অপসারণ করে এবং পলিশিং দাঁতের উপরের কিছু বাহ্যিক দাগ কমাতে সাহায্য করে। উল্লেখ্য, স্কেলিং ও পলিশিং এবং দাঁত সাদা করার (হোয়াইটেনিং) চিকিৎসা এক নয়।"
      },
      "whenToSeekCare": {
        "en": "Visible deposits, surface staining or a dentist’s recommendation.",
        "bn": "দাঁতে পাথর বা ময়লা জমা, বাইরের দাগ দেখা দিলে অথবা চিকিৎসকের পরামর্শ অনুযায়ী।"
      },
      "consultationProcess": {
        "en": "The dentist assesses gum health and recommends the appropriate cleaning approach.",
        "bn": "চিকিৎসক আপনার মাড়ির অবস্থা পরীক্ষা করে উপযুক্ত পরিচ্ছন্নতা পদ্ধতি নির্ধারণ করেন।"
      },
      "benefits": {
        "en": [
          "Removes hardened tartar that brushing alone cannot clear",
          "Supports healthier gum margins and cleaner tooth surfaces",
          "Includes guidance on maintaining cleanliness at home"
        ],
        "bn": [
          "সাধারণ ব্রাশে দূর না হওয়া শক্ত পাথর ও প্লাক অপসারণ",
          "মাড়ির সুস্থতা বজায় রাখতে ও মুখের পরিচ্ছন্নতা বাড়াতে সহায়ক",
          "ঘরে বসে দাঁত পরিষ্কার রাখার সঠিক পরামর্শ প্রদান"
        ]
      },
      "faqs": [
        {
          "question": {
            "en": "Is scaling the same as tooth whitening?",
            "bn": "স্কেলিং কি দাঁত সাদা করার (হোয়াইটেনিং) মতো একই চিকিৎসা?"
          },
          "answer": {
            "en": "No. Scaling removes plaque and hardened calculus deposits; polishing may lift selected external stains. Whitening is a separate cosmetic procedure.",
            "bn": "না। স্কেলিং দাঁতের প্লাক ও জমে থাকা পাথর পরিষ্কার করে এবং পলিশিং বাইরের দাগ কিছুটা কমাতে পারে। হোয়াইটেনিং একটি ভিন্ন প্রসাধনী চিকিৎসা।"
          }
        }
      ],
      "seoTitle": "Scaling and Polishing in Mohammadpur | CrownDent",
      "metaDescription": "Professional cleaning to remove deposits and selected surface stains. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Fees depend on clinical assessment. Contact the clinic for an estimate.",
        "bn": "চিকিৎসার খরচ পরীক্ষার ওপর নির্ভর করে। অনুগ্রহ করে ক্লিনিকে যোগাযোগ করুন।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 3
    },
    {
      "slug": "root-planing",
      "category": {
        "en": "Dental Hygiene & Gum Care",
        "bn": "দাঁতের পরিচ্ছন্নতা ও মাড়ির যত্ন"
      },
      "name": {
        "en": "Root Planing",
        "bn": "রুট প্ল্যানিং (গভীর মাড়ি পরিষ্কার)"
      },
      "cardDescription": {
        "en": "Deep cleaning of root surfaces when indicated for gum disease.",
        "bn": "মাড়ির রোগের প্রয়োজনে দাঁতের শিকড়ের উপরিভাগ গভীরভাবে পরিষ্কার করার চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Root planing is a periodontal treatment intended to remove deposits from root surfaces below the gumline. Suitability depends on periodontal examination.",
        "bn": "রুট প্ল্যানিং হলো একটি পেরিওডন্টাল চিকিৎসা, যার মাধ্যমে মাড়ির নিচের দাঁতের শিকড়ের উপরিভাগ থেকে জমে থাকা জীবাণু ও ময়লা পরিষ্কার করা হয়। আপনার মাড়ির অবস্থা পরীক্ষার পর এর উপযুক্ততা নির্ধারিত হয়।"
      },
      "whenToSeekCare": {
        "en": "Gum pockets or periodontal disease diagnosed by a dentist.",
        "bn": "চিকিৎসক কর্তৃক মাড়ির পকেট বা পেরিওডন্টাল রোগ নির্ণয় হলে।"
      },
      "consultationProcess": {
        "en": "Assessment, treatment planning, cleaning and follow-up as appropriate.",
        "bn": "মাড়ি পরীক্ষা, চিকিৎসা পরিকল্পনা, গভীর পরিচ্ছন্নতা এবং প্রয়োজন অনুযায়ী ফলো-আপ।"
      },
      "benefits": {
        "en": [
          "Addresses deposits beneath the gumline",
          "Supports periodontal stability alongside daily hygiene",
          "Structured follow-up evaluation of gum response"
        ],
        "bn": [
          "মাড়ির নিচে জমে থাকা ময়লা ও পাথর অপসারণে সহায়ক",
          "দৈনন্দিন পরিচর্যার পাশাপাশি মাড়ির স্থিতিশীলতা রক্ষায় ভূমিকা রাখে",
          "চিকিৎসা-পরবর্তী মাড়ির উন্নতি পর্যবেক্ষণের ব্যবস্থা"
        ]
      },
      "faqs": [
        {
          "question": {
            "en": "When is root planing recommended instead of standard scaling?",
            "bn": "সাধারণ স্কেলিংয়ের বদলে কখন রুট প্ল্যানিংয়ের পরামর্শ দেওয়া হয়?"
          },
          "answer": {
            "en": "Your dentist evaluates gum pocket depth and periodontal signs before recommending deep root surface cleaning.",
            "bn": "মাড়ির পকেটের গভীরতা ও পেরিওডন্টাল অবস্থা পরীক্ষা করার পর চিকিৎসক প্রয়োজন মনে করলে রুট প্ল্যানিংয়ের পরামর্শ দেন।"
          }
        }
      ],
      "seoTitle": "Root Planing in Mohammadpur | CrownDent",
      "metaDescription": "Deep cleaning of root surfaces when indicated for gum disease. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Determined after periodontal assessment.",
        "bn": "পেরিওডন্টাল পরীক্ষার পর নির্ধারিত হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 4
    },
    {
      "slug": "gingival-curettage",
      "category": {
        "en": "Dental Hygiene & Gum Care",
        "bn": "দাঁতের পরিচ্ছন্নতা ও মাড়ির যত্ন"
      },
      "name": {
        "en": "Gingival Curettage",
        "bn": "জিনজিভাল কিউরেটেজ (মাড়ির চিকিৎসা)"
      },
      "cardDescription": {
        "en": "Assessment and selected gum treatment based on clinical findings.",
        "bn": "ক্লিনিক্যাল পরীক্ষার ফলাফলের ওপর ভিত্তি করে নির্বাচিত মাড়ির চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Gingival curettage is a historically listed procedure involving removal of diseased soft tissue within a periodontal pocket. It is not routinely required for all gum disease; the dentist should determine whether it has a role.",
        "bn": "জিনজিভাল কিউরেটেজ হলো একটি নির্দিষ্ট পেরিওডন্টাল পদ্ধতি, যা কিছু ক্ষেত্রে পকেটের ভেতরের আক্রান্ত নরম টিস্যু অপসারণের জন্য ব্যবহৃত হয়। এটি সব ধরনের মাড়ির সমস্যায় নিয়মিত প্রয়োজন হয় না; পরীক্ষার পর চিকিৎসক সিদ্ধান্ত নেন।"
      },
      "whenToSeekCare": {
        "en": "Selected periodontal conditions after professional assessment.",
        "bn": "দাঁতের চিকিৎসকের মূল্যায়নের পর নির্দিষ্ট কিছু মাড়ির সমস্যায়।"
      },
      "consultationProcess": {
        "en": "Discuss evidence-based periodontal treatment options with the dentist.",
        "bn": "চিকিৎসকের সাথে মাড়ির স্বাস্থ্য ও প্রমাণ-ভিত্তিক চিকিৎসা বিকল্পগুলো নিয়ে বিস্তারিত আলোচনা।"
      },
      "benefits": {
        "en": [
          "Individualized periodontal evaluation before intervention",
          "Conservative discussion of all suitable gum care options"
        ],
        "bn": [
          "যে কোনো চিকিৎসার আগে নিবিড় পেরিওডন্টাল মূল্যায়ন",
          "সবগুলো উপযুক্ত মাড়ি চিকিৎসার বিকল্প নিয়ে স্বচ্ছ আলোচনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Gingival Curettage in Mohammadpur | CrownDent",
      "metaDescription": "Assessment and selected gum treatment based on clinical findings. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Provided after clinical examination.",
        "bn": "পরীক্ষার পর জানানো হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 5
    },
    {
      "slug": "composite-fillings",
      "category": {
        "en": "Restorative Dentistry",
        "bn": "দাঁত সংরক্ষণ ও ফিলিং"
      },
      "name": {
        "en": "Composite Fillings",
        "bn": "কম্পোজিট ফিলিং (দাঁতের রঙের ফিলিং)"
      },
      "cardDescription": {
        "en": "Tooth-colored restorations for suitable damaged or decayed teeth.",
        "bn": "ক্ষয়প্রাপ্ত বা ক্ষতিগ্রস্ত দাঁত পুনরুদ্ধারে দাঁতের রঙের সাথে সামঞ্জস্যপূর্ণ ফিলিং।"
      },
      "fullDescription": {
        "en": "Composite resin can restore selected cavities and damaged tooth structure. The dentist evaluates the extent of damage and whether a filling is appropriate.",
        "bn": "কম্পোজিট রেজিন ব্যবহার করে নির্দিষ্ট গর্ত (ক্যাভিটি) ও ক্ষতিগ্রস্ত দাঁতের অংশ মেরামত করা যায়। দাঁতের ক্ষতির পরিমাণ পরীক্ষা করে চিকিৎসক ফিলিংয়ের উপযুক্ততা যাচাই করেন।"
      },
      "whenToSeekCare": {
        "en": "Cavities, small defects or damaged existing fillings.",
        "bn": "দাঁতে গর্ত বা ক্যাভিটি, সামান্য ভাঙা অংশ অথবা পুরনো ফিলিং ক্ষতিগ্রস্ত হলে।"
      },
      "consultationProcess": {
        "en": "Examination, preparation where needed, placement and bite assessment.",
        "bn": "দাঁত পরীক্ষা, প্রয়োজনে প্রস্তুতি, ফিলিং স্থাপন এবং কামড় (বাইট) ঠিক আছে কি না তা যাচাই।"
      },
      "benefits": {
        "en": [
          "Shade-matched to blend naturally with tooth enamel",
          "Preserves surrounding healthy tooth structure"
        ],
        "bn": [
          "দাঁতের স্বাভাবিক রঙের সাথে সামঞ্জস্যপূর্ণ প্রাকৃতিক রূপ",
          "আশেপাশের সুস্থ দাঁতের গঠন সংরক্ষণ করতে সহায়ক"
        ]
      },
      "faqs": [],
      "seoTitle": "Composite Fillings in Mohammadpur | CrownDent",
      "metaDescription": "Tooth-colored restorations for suitable damaged or decayed teeth. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Depends on cavity size and tooth location.",
        "bn": "গর্তের আকার ও দাঁতের অবস্থানের ওপর নির্ভর করে।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 6
    },
    {
      "slug": "glass-ionomer-fillings",
      "category": {
        "en": "Restorative Dentistry",
        "bn": "দাঁত সংরক্ষণ ও ফিলিং"
      },
      "name": {
        "en": "Glass Ionomer Fillings",
        "bn": "গ্লাস আয়নোমার ফিলিং"
      },
      "cardDescription": {
        "en": "A restorative material for selected dental cavities and defects.",
        "bn": "নির্দিষ্ট কিছু দাঁতের ক্ষয় ও গর্ত পূরণের জন্য ফ্লোরাইড-যুক্ত রেস্টোরেটিভ ফিলিং।"
      },
      "fullDescription": {
        "en": "Glass ionomer cement bonds to tooth structure and releases fluoride. Its suitability depends on the location and size of the restoration and other clinical factors.",
        "bn": "গ্লাস আয়নোমার সিমেন্ট দাঁতের গঠনের সাথে যুক্ত হয় এবং ফ্লোরাইড নিঃসরণ করে। দাঁতের অবস্থান, গর্তের আকার ও ক্লিনিক্যাল অবস্থার ওপর এর ব্যবহার নির্ভর করে।"
      },
      "whenToSeekCare": {
        "en": "Selected cavities or restorations recommended by the dentist.",
        "bn": "চিকিৎসকের পরামর্শ অনুযায়ী নির্দিষ্ট দাঁতের ক্ষয় বা রেস্টোরেশনের জন্য।"
      },
      "consultationProcess": {
        "en": "Assessment, material selection and restoration.",
        "bn": "দাঁতের মূল্যায়ন, উপযুক্ত উপাদান নির্বাচন এবং ফিলিং স্থাপন।"
      },
      "benefits": {
        "en": [
          "Chemical bonding to dentin and enamel",
          "Gradual fluoride release around the restoration"
        ],
        "bn": [
          "দাঁতের গঠনের সাথে সরাসরি রাসায়নিক সংযোগ",
          "পুনরায় ক্ষয় প্রতিরোধে সহায়ক ফ্লোরাইড নিঃসরণ"
        ]
      },
      "faqs": [],
      "seoTitle": "Glass Ionomer Fillings in Mohammadpur | CrownDent",
      "metaDescription": "A restorative material for selected dental cavities and defects. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Confirmed during consultation.",
        "bn": "পরামর্শের সময় নির্ধারিত হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 7
    },
    {
      "slug": "root-canal-treatment",
      "category": {
        "en": "Endodontics",
        "bn": "রুট ক্যানেল ও পাল্প চিকিৎসা"
      },
      "name": {
        "en": "Root Canal Treatment",
        "bn": "রুট ক্যানেল চিকিৎসা"
      },
      "cardDescription": {
        "en": "Single-visit or multi-visit treatment for suitable teeth with diseased pulp.",
        "bn": "আক্রান্ত পাল্পযুক্ত দাঁত সংরক্ষণের জন্য এক বা একাধিক ভিজিটে রুট ক্যানেল চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Root canal treatment involves cleaning and sealing the internal canal system of a tooth. The number of visits and final restoration depend on the condition of the tooth.",
        "bn": "রুট ক্যানেল চিকিৎসার মাধ্যমে দাঁতের ভেতরের আক্রান্ত ক্যানেল পরিষ্কার করে সিল করা হয়। দাঁতের অবস্থা ও সংক্রমণের মাত্রার ওপর ভিজিটের সংখ্যা এবং পরবর্তী ক্যাপ বা রেস্টোরেশন নির্ভর করে।"
      },
      "whenToSeekCare": {
        "en": "Persistent tooth pain, infection or pulp damage diagnosed by a dentist.",
        "bn": "দাঁতে তীব্র বা দীর্ঘস্থায়ী ব্যথা, সংক্রমণ অথবা চিকিৎসকের দ্বারা পাল্প ক্ষতিগ্রস্ত হিসেবে শনাক্ত হলে।"
      },
      "consultationProcess": {
        "en": "Examination, imaging if indicated, canal treatment and restoration planning.",
        "bn": "দাঁত পরীক্ষা, প্রয়োজনে এক্স-রে, রুট ক্যানেল পরিষ্কার ও সিলিং এবং পরবর্তী রেস্টোরেশন পরিকল্পনা।"
      },
      "benefits": {
        "en": [
          "Aims to retain your natural tooth when restoration is viable",
          "Addresses internal canal infection and inflammation",
          "Clear guidance on single vs. multi-visit care and crown planning"
        ],
        "bn": [
          "যোগ্য ক্ষেত্রে প্রাকৃতিক দাঁতটি না তুলে সংরক্ষণ করার প্রচেষ্টা",
          "দাঁতের ভেতরের সংক্রমণ ও প্রদাহ দূর করতে সহায়ক",
          "এক বা একাধিক ভিজিট এবং পরবর্তী ক্রাউন সম্পর্কে স্পষ্ট পরিকল্পনা"
        ]
      },
      "faqs": [
        {
          "question": {
            "en": "How many visits does root canal treatment require?",
            "bn": "রুট ক্যানেল চিকিৎসায় কয়টি ভিজিট লাগতে পারে?"
          },
          "answer": {
            "en": "The number of visits depends on the tooth and clinical findings. Your dentist can explain the recommended plan after examination.",
            "bn": "ভিজিটের সংখ্যা দাঁতের ধরন ও ক্লিনিক্যাল অবস্থার ওপর নির্ভর করে। পরীক্ষার পর চিকিৎসক আপনাকে উপযুক্ত পরিকল্পনা জানাবেন।"
          }
        }
      ],
      "seoTitle": "Root Canal Treatment in Mohammadpur | CrownDent",
      "metaDescription": "Single-visit or multi-visit treatment for suitable teeth with diseased pulp. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Varies by tooth type and visit plan.",
        "bn": "দাঁতের ধরন ও ভিজিটের ওপর নির্ভরশীল।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 8
    },
    {
      "slug": "pulpotomy",
      "category": {
        "en": "Endodontics",
        "bn": "রুট ক্যানেল ও পাল্প চিকিৎসা"
      },
      "name": {
        "en": "Pulpotomy",
        "bn": "পালপোটমি"
      },
      "cardDescription": {
        "en": "Selected pulp treatment that removes affected tissue from the crown portion of a tooth.",
        "bn": "উপযুক্ত ক্ষেত্রে দাঁতের উপরিভাগের আক্রান্ত পাল্প টিস্যু অপসারণের চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Pulpotomy may preserve remaining vital pulp tissue in appropriately selected teeth. The dentist determines eligibility after clinical assessment.",
        "bn": "নির্বাচিত কিছু দাঁতের ক্ষেত্রে পালপোটমি অবশিষ্ট সুস্থ পাল্প টিস্যু সংরক্ষণে সাহায্য করতে পারে। ক্লিনিক্যাল পরীক্ষার পর চিকিৎসক এর উপযুক্ততা নির্ধারণ করেন।"
      },
      "whenToSeekCare": {
        "en": "Selected cases of pulp exposure or inflammation.",
        "bn": "পাল্প উন্মুক্ত হয়ে যাওয়া বা প্রদাহের নির্দিষ্ট কিছু ক্ষেত্রে।"
      },
      "consultationProcess": {
        "en": "Assessment, discussion of alternatives and treatment if suitable.",
        "bn": "পরীক্ষা, বিকল্প চিকিৎসা নিয়ে আলোচনা এবং উপযুক্ত হলে চিকিৎসা প্রদান।"
      },
      "benefits": {
        "en": [
          "Conservative pulp management in eligible clinical cases",
          "Thorough discussion of alternatives prior to treatment"
        ],
        "bn": [
          "উপযুক্ত ক্ষেত্রে সংরক্ষণশীল পাল্প ব্যবস্থাপনা",
          "চিকিৎসার আগে বিকল্প সব পথ নিয়ে বিস্তারিত আলোচনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Pulpotomy in Mohammadpur | CrownDent",
      "metaDescription": "Selected pulp treatment that removes affected tissue from the crown portion of a tooth. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Determined after clinical evaluation.",
        "bn": "পরীক্ষার পর নির্ধারিত।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 9
    },
    {
      "slug": "pulpectomy",
      "category": {
        "en": "Endodontics",
        "bn": "রুট ক্যানেল ও পাল্প চিকিৎসা"
      },
      "name": {
        "en": "Pulpectomy",
        "bn": "পালপেকটমি"
      },
      "cardDescription": {
        "en": "Removal of pulp tissue from the tooth’s internal canal system when indicated.",
        "bn": "প্রয়োজনীয় ক্ষেত্রে দাঁতের ভেতরের ক্যানেল থেকে সম্পূর্ণ পাল্প টিস্যু অপসারণের চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Pulpectomy involves removal of pulp tissue from the crown and root canals. Further treatment depends on tooth type and diagnosis.",
        "bn": "পালপেকটমিতে দাঁতের ক্রাউন এবং রুট ক্যানেল থেকে আক্রান্ত পাল্প টিস্যু অপসারণ করা হয়। দাঁতের ধরন ও রোগ নির্ণয়ের ওপর পরবর্তী চিকিৎসা নির্ভর করে।"
      },
      "whenToSeekCare": {
        "en": "Selected teeth with diseased or infected pulp.",
        "bn": "দাঁতের ভেতরের পাল্প সংক্রমিত বা রোগাক্রান্ত হলে।"
      },
      "consultationProcess": {
        "en": "Clinical examination and an individualized treatment plan.",
        "bn": "ক্লিনিক্যাল পরীক্ষা এবং রোগীর জন্য উপযুক্ত চিকিৎসা পরিকল্পনা।"
      },
      "benefits": {
        "en": [
          "Clears diseased internal tissue to prepare for appropriate sealing",
          "Tailored to tooth type and clinical diagnosis"
        ],
        "bn": [
          "সংক্রমিত টিস্যু অপসারণ করে পরবর্তী সুরক্ষার পথ তৈরি",
          "দাঁতের ধরন অনুযায়ী সঠিক চিকিৎসা পরিকল্পনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Pulpectomy in Mohammadpur | CrownDent",
      "metaDescription": "Removal of pulp tissue from the tooth’s internal canal system when indicated. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Confirmed during consultation.",
        "bn": "পরামর্শের পর জানানো হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 10
    },
    {
      "slug": "dental-crowns",
      "category": {
        "en": "Prosthodontics & Replacement",
        "bn": "ক্রাউন, ব্রিজ ও ডেনচার"
      },
      "name": {
        "en": "Dental Crowns",
        "bn": "ডেন্টাল ক্রাউন (দাঁতের ক্যাপ)"
      },
      "cardDescription": {
        "en": "Restore the shape and function of suitable weakened or damaged teeth.",
        "bn": "দুর্বল বা ক্ষতিগ্রস্ত দাঁতের আকৃতি ও কার্যক্ষমতা ফিরিয়ে আনতে ডেন্টাল ক্রাউন।"
      },
      "fullDescription": {
        "en": "A crown covers a prepared tooth to restore its form and function. Material choice and suitability depend on remaining tooth structure, bite and oral health.",
        "bn": "একটি ডেন্টাল ক্রাউন বা ক্যাপ প্রস্তুতকৃত দাঁতকে আবৃত করে তার স্বাভাবিক আকৃতি ও চিবানোর ক্ষমতা ফিরিয়ে আনে। অবশিষ্ট দাঁতের গঠন, কামড় ও মুখের স্বাস্থ্যের ওপর উপাদান নির্বাচন নির্ভর করে।"
      },
      "whenToSeekCare": {
        "en": "Extensive tooth damage or restoration after selected root canal treatments.",
        "bn": "দাঁত অতিরিক্ত ক্ষতিগ্রস্ত হলে অথবা নির্দিষ্ট রুট ক্যানেল চিকিৎসার পর সুরক্ষার জন্য।"
      },
      "consultationProcess": {
        "en": "Assessment, preparation, impressions or scans where available, and fitting.",
        "bn": "দাঁতের মূল্যায়ন, প্রস্তুতি, মাপ (ইম্প্রেশন) গ্রহণ এবং ক্রাউন ফিটিং।"
      },
      "benefits": {
        "en": [
          "Reinforces weakened tooth structure during everyday biting",
          "Material options discussed openly based on clinical suitability"
        ],
        "bn": [
          "দুর্বল দাঁতকে চিবানোর সময় সুরক্ষা প্রদান",
          "ক্লিনিক্যাল উপযুক্ততা অনুযায়ী উপাদানের বিকল্প নিয়ে স্বচ্ছ আলোচনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Dental Crowns in Mohammadpur | CrownDent",
      "metaDescription": "Restore the shape and function of suitable weakened or damaged teeth. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Depends on crown material selected.",
        "bn": "নির্বাচিত ক্রাউন উপাদানের ওপর নির্ভরশীল।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 11
    },
    {
      "slug": "dental-bridges",
      "category": {
        "en": "Prosthodontics & Replacement",
        "bn": "ক্রাউন, ব্রিজ ও ডেনচার"
      },
      "name": {
        "en": "Dental Bridges",
        "bn": "ডেন্টাল ব্রিজ"
      },
      "cardDescription": {
        "en": "Explore fixed tooth replacement options for suitable missing teeth.",
        "bn": "পড়ে যাওয়া বা না থাকা দাঁতের স্থায়ী বিকল্প হিসেবে ডেন্টাল ব্রিজ।"
      },
      "fullDescription": {
        "en": "A dental bridge replaces one or more missing teeth using suitable supporting structures. The dentist evaluates support, gum health and alternatives before recommending treatment.",
        "bn": "এক বা একাধিক না থাকা দাঁতের শূন্যস্থান পূরণে পাশের উপযুক্ত দাঁতের সহায়তায় ডেন্টাল ব্রিজ স্থাপন করা হয়। চিকিৎসার আগে চিকিৎসক পাশের দাঁতের ভিত্তি, মাড়ির স্বাস্থ্য ও অন্যান্য বিকল্প যাচাই করেন।"
      },
      "whenToSeekCare": {
        "en": "Missing teeth and related chewing or appearance concerns.",
        "bn": "দাঁত না থাকার কারণে চিবানো বা সৌন্দর্য নিয়ে সমস্যা হলে।"
      },
      "consultationProcess": {
        "en": "Examination, discussion of options and individualized restoration planning.",
        "bn": "পরীক্ষা, বিভিন্ন বিকল্প নিয়ে আলোচনা এবং ব্যক্তিগত চিকিৎসা পরিকল্পনা।"
      },
      "benefits": {
        "en": [
          "Fixed non-removable tooth replacement option where appropriate",
          "Supports balanced chewing and tooth alignment"
        ],
        "bn": [
          "উপযুক্ত ক্ষেত্রে স্থায়ী দাঁত প্রতিস্থাপনের ব্যবস্থা",
          "ভারসাম্যপূর্ণভাবে চিবানো ও পাশের দাঁতের অবস্থান ঠিক রাখতে সহায়ক"
        ]
      },
      "faqs": [],
      "seoTitle": "Dental Bridges in Mohammadpur | CrownDent",
      "metaDescription": "Explore fixed tooth replacement options for suitable missing teeth. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Depends on span and material.",
        "bn": "দাঁতের সংখ্যা ও উপাদানের ওপর নির্ভরশীল।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 12
    },
    {
      "slug": "dentures",
      "category": {
        "en": "Prosthodontics & Replacement",
        "bn": "ক্রাউন, ব্রিজ ও ডেনচার"
      },
      "name": {
        "en": "Dentures",
        "bn": "ডেনচার (খোলা ও পরা যায় এমন কৃত্রিম দাঁত)"
      },
      "cardDescription": {
        "en": "Removable tooth replacement options for partial or complete tooth loss.",
        "bn": "আংশিক বা সম্পূর্ণ দাঁত না থাকলে সহজে খুলে ও পরে ব্যবহারযোগ্য কৃত্রিম দাঁত।"
      },
      "fullDescription": {
        "en": "Dentures can replace missing teeth and support everyday oral function. Fit, design and adjustment needs vary by patient.",
        "bn": "ডেনচার হারিয়ে যাওয়া দাঁত প্রতিস্থাপন করে দৈনন্দিন চিবানো ও কথা বলায় সহায়তা করে। রোগীর মুখের গঠন অনুযায়ী এর ফিট ও নকশা নির্ধারিত হয় এবং প্রয়োজনে সমন্বয় করা হয়।"
      },
      "whenToSeekCare": {
        "en": "Partial or complete tooth loss.",
        "bn": "আংশিক বা সম্পূর্ণ দাঁত পড়ে গেলে।"
      },
      "consultationProcess": {
        "en": "Assessment, impressions, fitting and follow-up adjustments as needed.",
        "bn": "মূল্যায়ন, মুখের মাপ গ্রহণ, ফিটিং এবং প্রয়োজন অনুযায়ী ফলো-আপ সমন্বয়।"
      },
      "benefits": {
        "en": [
          "Partial and complete removable replacement options",
          "Follow-up adjustments for comfort and bite balance"
        ],
        "bn": [
          "আংশিক ও সম্পূর্ণ দাঁতের জন্য উপযুক্ত বিকল্প",
          "আরামদায়ক ব্যবহারের জন্য ফলো-আপ সমন্বয়ের সুবিধা"
        ]
      },
      "faqs": [],
      "seoTitle": "Dentures in Mohammadpur | CrownDent",
      "metaDescription": "Removable tooth replacement options for partial or complete tooth loss. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Varies by partial or complete design.",
        "bn": "আংশিক বা সম্পূর্ণ ডেনচারের ওপর নির্ভরশীল।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 13
    },
    {
      "slug": "tooth-extraction",
      "category": {
        "en": "Oral Surgery",
        "bn": "ওরাল সার্জারি"
      },
      "name": {
        "en": "Routine Tooth Extraction",
        "bn": "সাধারণ দাঁত তোলা (এক্সট্র্যাকশন)"
      },
      "cardDescription": {
        "en": "Removal of a tooth when preservation is not appropriate.",
        "bn": "দাঁত সংরক্ষণ করা সম্ভব না হলে নিরাপদে দাঁত অপসারণ।"
      },
      "fullDescription": {
        "en": "Extraction may be recommended for a tooth that cannot be predictably restored or for other clinical reasons. Alternatives, risks and aftercare should be discussed before treatment.",
        "bn": "যখন কোনো দাঁত নির্ভরযোগ্যভাবে সংরক্ষণ বা পুনরুদ্ধার করা সম্ভব হয় না, তখন চিকিৎসক দাঁত তোলার পরামর্শ দিতে পারেন। চিকিৎসার আগে বিকল্প, ঝুঁকি ও পরবর্তী যত্ন সম্পর্কে বিস্তারিত আলোচনা করা হয়।"
      },
      "whenToSeekCare": {
        "en": "Severe damage, decay or other dentist-diagnosed indications.",
        "bn": "দাঁতের তীব্র ক্ষয়, ভেঙে যাওয়া বা চিকিৎসক কর্তৃক চিহ্নিত অন্যান্য প্রয়োজনে।"
      },
      "consultationProcess": {
        "en": "Examination, consent, extraction if appropriate and aftercare instructions.",
        "bn": "পরীক্ষা, সম্মতি গ্রহণ, প্রয়োজন হলে দাঁত তোলা এবং পরবর্তী পরিচর্যার নির্দেশনা।"
      },
      "benefits": {
        "en": [
          "Prior evaluation of whether tooth preservation is feasible",
          "Clear post-extraction care instructions"
        ],
        "bn": [
          "প্রথমে দাঁতটি সংরক্ষণ করা সম্ভব কি না তা যাচাই",
          "দাঁত তোলার পরের যত্নের জন্য স্পষ্ট নির্দেশিকা"
        ]
      },
      "faqs": [],
      "seoTitle": "Routine Tooth Extraction in Mohammadpur | CrownDent",
      "metaDescription": "Removal of a tooth when preservation is not appropriate. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Confirmed after examination.",
        "bn": "পরীক্ষার পর নিশ্চিত করা হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 14
    },
    {
      "slug": "surgical-tooth-extraction",
      "category": {
        "en": "Oral Surgery",
        "bn": "ওরাল সার্জারি"
      },
      "name": {
        "en": "Surgical Tooth Extraction",
        "bn": "সার্জিক্যাল দাঁত তোলা"
      },
      "cardDescription": {
        "en": "Surgical removal of selected teeth requiring a more involved approach.",
        "bn": "জটিল বা মাড়ির নিচে থাকা দাঁতের জন্য সার্জিক্যাল পদ্ধতিতে দাঁত অপসারণ।"
      },
      "fullDescription": {
        "en": "Some teeth require surgical access for removal. The dentist evaluates imaging, complexity and whether referral is necessary.",
        "bn": "কিছু দাঁত সাধারণভাবে তোলা সম্ভব হয় না এবং সার্জিক্যাল পদ্ধতির প্রয়োজন হয়। চিকিৎসক এক্স-রে ও জটিলতা পর্যালোচনা করে চিকিৎসা বা প্রয়োজনে রেফারেলের পরামর্শ দেন।"
      },
      "whenToSeekCare": {
        "en": "Teeth unsuitable for routine extraction.",
        "bn": "যেসব দাঁত সাধারণ পদ্ধতিতে তোলার উপযুক্ত নয়।"
      },
      "consultationProcess": {
        "en": "Assessment, discussion of risks and appropriate treatment or referral.",
        "bn": "মূল্যায়ন, ঝুঁকি নিয়ে আলোচনা এবং উপযুক্ত চিকিৎসা বা রেফারেল।"
      },
      "benefits": {
        "en": [
          "Careful pre-procedure clinical and radiographic assessment",
          "Transparent referral guidance when specialized hospital care is indicated"
        ],
        "bn": [
          "পদ্ধতির আগে নিখুঁত ক্লিনিক্যাল ও ইমেজিং মূল্যায়ন",
          "প্রয়োজনে বিশেষায়িত সেবার জন্য সঠিক রেফারেল নির্দেশনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Surgical Tooth Extraction in Mohammadpur | CrownDent",
      "metaDescription": "Surgical removal of selected teeth requiring a more involved approach. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Determined by case complexity.",
        "bn": "জটিলতার ওপর নির্ভর করে।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 15
    },
    {
      "slug": "apicectomy",
      "category": {
        "en": "Oral Surgery",
        "bn": "ওরাল সার্জারি"
      },
      "name": {
        "en": "Apicectomy",
        "bn": "অ্যাপিসেকটমি (মাইক্রো-সার্জারি)"
      },
      "cardDescription": {
        "en": "Selected surgical treatment around the tip of a tooth root.",
        "bn": "নির্বাচিত ক্ষেত্রে দাঁতের শিকড়ের অগ্রভাগের সংক্রমণ দূর করতে সার্জিক্যাল চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Apicectomy may be considered for persistent disease around a root tip in selected cases. Alternatives and prognosis require professional assessment.",
        "bn": "পূর্ববর্তী চিকিৎসার পরও দাঁতের শিকড়ের অগ্রভাগে সংক্রমণ থেকে গেলে নির্বাচিত কিছু ক্ষেত্রে অ্যাপিসেকটমি বিবেচনা করা হতে পারে। বিকল্প ও ফলাফল সম্পর্কে চিকিৎসকের মূল্যায়ন প্রয়োজন।"
      },
      "whenToSeekCare": {
        "en": "Persistent root-tip disease after previous treatment in selected cases.",
        "bn": "পূর্ববর্তী রুট ক্যানেল চিকিৎসার পরও শিকড়ের প্রান্তে সমস্যা থেকে গেলে।"
      },
      "consultationProcess": {
        "en": "Clinical and imaging assessment, treatment planning and follow-up.",
        "bn": "ক্লিনিক্যাল ও এক্স-রে মূল্যায়ন, চিকিৎসা পরিকল্পনা এবং ফলো-আপ।"
      },
      "benefits": {
        "en": [
          "Evaluates options to retain a previously treated tooth",
          "Guided by imaging and thorough prognosis review"
        ],
        "bn": [
          "পূর্বে চিকিৎসা করা দাঁত সংরক্ষণের বিকল্প যাচাই",
          "ইমেজিং ও বাস্তবসম্মত ফলাফল পর্যালোচনার মাধ্যমে সিদ্ধান্ত"
        ]
      },
      "faqs": [],
      "seoTitle": "Apicectomy in Mohammadpur | CrownDent",
      "metaDescription": "Selected surgical treatment around the tip of a tooth root. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Provided following clinical assessment.",
        "bn": "পরীক্ষার পর জানানো হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 16
    },
    {
      "slug": "cystic-lesion-removal",
      "category": {
        "en": "Oral Surgery",
        "bn": "ওরাল সার্জারি"
      },
      "name": {
        "en": "Excision of Cystic Lesions",
        "bn": "সিস্টিক লিশন অপসারণ"
      },
      "cardDescription": {
        "en": "Assessment and management of selected cystic lesions in the oral region.",
        "bn": "মুখগহ্বর অঞ্চলের নির্দিষ্ট সিস্ট বা অস্বাভাবিক গ্রন্থির মূল্যায়ন ও চিকিৎসা।"
      },
      "fullDescription": {
        "en": "Oral lesions require careful diagnosis. Surgical removal, pathology assessment or referral may be recommended depending on the findings and clinic scope.",
        "bn": "মুখের ভেতরের যেকোনো লিশন বা সিস্ট সতর্কতার সাথে রোগ নির্ণয় দাবি করে। পরীক্ষার ফলাফল ও ক্লিনিকের সুযোগ অনুযায়ী সার্জিক্যাল অপসারণ, প্যাথলজি পরীক্ষা বা রেফারেলের পরামর্শ দেওয়া হতে পারে।"
      },
      "whenToSeekCare": {
        "en": "A lesion identified during examination or imaging.",
        "bn": "পরীক্ষা বা এক্স-রেতে মুখের ভেতরে কোনো সিস্ট বা অস্বাভাবিকতা শনাক্ত হলে।"
      },
      "consultationProcess": {
        "en": "Diagnostic assessment and discussion of appropriate treatment or referral.",
        "bn": "রোগ নির্ণয়মূলক পরীক্ষা এবং উপযুক্ত চিকিৎসা বা রেফারেল নিয়ে আলোচনা।"
      },
      "benefits": {
        "en": [
          "Structured diagnostic evaluation and pathology guidance",
          "Clear communication on scope and specialist referral if needed"
        ],
        "bn": [
          "সুশৃঙ্খল রোগ নির্ণয় ও প্যাথলজি পরীক্ষার দিকনির্দেশনা",
          "প্রয়োজনে বিশেষজ্ঞ রেফারেল সম্পর্কে স্পষ্ট পরামর্শ"
        ]
      },
      "faqs": [],
      "seoTitle": "Excision of Cystic Lesions in Mohammadpur | CrownDent",
      "metaDescription": "Assessment and management of selected cystic lesions in the oral region. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Confirmed after diagnostic evaluation.",
        "bn": "রোগ নির্ণয়ের পর জানানো হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 17
    },
    {
      "slug": "dental-x-ray",
      "category": {
        "en": "Diagnostics & Specialized Care",
        "bn": "রোগ নির্ণয় ও বিশেষায়িত সেবা"
      },
      "name": {
        "en": "Dental X-Ray",
        "bn": "ডেন্টাল এক্স-রে"
      },
      "cardDescription": {
        "en": "Diagnostic imaging to support dental assessment when indicated.",
        "bn": "প্রয়োজনে দাঁত ও চোয়ালের সঠিক অবস্থা নির্ণয়ের জন্য ডায়াগনস্টিক ইমেজিং।"
      },
      "fullDescription": {
        "en": "Dental radiographs can help evaluate structures not fully visible during examination. Imaging is recommended according to clinical need.",
        "bn": "সাধারণ পরীক্ষায় খালি চোখে দেখা যায় না এমন দাঁতের শিকড়, হাড় ও ভেতরের ক্ষয় মূল্যায়নে ডেন্টাল এক্স-রে সহায়তা করে। শুধুমাত্র ক্লিনিক্যাল প্রয়োজনেই ইমেজিংয়ের পরামর্শ দেওয়া হয়।"
      },
      "whenToSeekCare": {
        "en": "Assessment of decay, roots, bone or other dental concerns.",
        "bn": "দাঁতের ভেতরের ক্ষয়, শিকড়, হাড় বা অন্যান্য সমস্যা মূল্যায়নের প্রয়োজনে।"
      },
      "consultationProcess": {
        "en": "The dentist determines whether imaging is necessary and explains the findings.",
        "bn": "চিকিৎসক এক্স-রে প্রয়োজন কি না তা নির্ধারণ করেন এবং প্রাপ্ত ফলাফল আপনাকে বুঝিয়ে দেন।"
      },
      "benefits": {
        "en": [
          "Supports accurate diagnosis of root and bone structures",
          "Recommended strictly when clinically indicated"
        ],
        "bn": [
          "দাঁতের শিকড় ও চোয়ালের হাড়ের সঠিক রোগ নির্ণয়ে সহায়ক",
          "শুধুমাত্র চিকিৎসকের প্রয়োজন মনে করলেই ব্যবহারের পরামর্শ"
        ]
      },
      "requiresEquipmentNote": {
        "en": "Legacy clinic information advertises on-site dental X-ray facilities; current on-site equipment availability should be confirmed by phone prior to visiting solely for imaging.",
        "bn": "পূর্ববর্তী তথ্যে ক্লিনিকে এক্স-রে সুবিধার উল্লেখ রয়েছে; শুধুমাত্র এক্স-রের জন্য আসার আগে বর্তমান প্রাপ্যতা ফোনে নিশ্চিত করে নিন।"
      },
      "faqs": [],
      "seoTitle": "Dental X-Ray in Mohammadpur | CrownDent",
      "metaDescription": "Diagnostic imaging to support dental assessment when indicated. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Please call to confirm current availability and fee.",
        "bn": "প্রাপ্যতা ও ফি জানতে অনুগ্রহ করে কল করুন।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 18
    },
    {
      "slug": "oral-maxillofacial-care",
      "category": {
        "en": "Diagnostics & Specialized Care",
        "bn": "রোগ নির্ণয় ও বিশেষায়িত সেবা"
      },
      "name": {
        "en": "Oral and Maxillofacial Care",
        "bn": "ওরাল ও ম্যাক্সিলোফেসিয়াল কেয়ার"
      },
      "cardDescription": {
        "en": "Assessment of concerns involving the mouth, jaws and related structures.",
        "bn": "মুখগহ্বর, চোয়াল ও সংশ্লিষ্ট অংশের সমস্যার প্রাথমিক মূল্যায়ন ও চিকিৎসা পরামর্শ।"
      },
      "fullDescription": {
        "en": "Patients with concerns involving the mouth, jaws or surrounding oral tissues may seek an initial clinical assessment. Specific procedures and referral needs depend on the diagnosis and available clinical expertise.",
        "bn": "মুখগহ্বর, চোয়াল ও আশেপাশের টিস্যু সংক্রান্ত সমস্যায় রোগীরা প্রাথমিক ক্লিনিক্যাল মূল্যায়নের জন্য আসতে পারেন। রোগ নির্ণয় এবং ক্লিনিকের উপলব্ধ দক্ষতার ওপর ভিত্তি করে নির্দিষ্ট চিকিৎসা বা রেফারেল নির্ধারিত হয়।"
      },
      "whenToSeekCare": {
        "en": "Concerns involving oral tissues, jaws or related structures.",
        "bn": "মুখের টিস্যু, চোয়াল বা সংশ্লিষ্ট অংশে ব্যথা, ফোলা বা অন্য কোনো সমস্যা হলে।"
      },
      "consultationProcess": {
        "en": "Initial assessment and appropriate treatment planning or referral.",
        "bn": "প্রাথমিক পরীক্ষা এবং উপযুক্ত চিকিৎসা পরিকল্পনা বা বিশেষজ্ঞ রেফারেল।"
      },
      "benefits": {
        "en": [
          "Structured clinical triage and examination",
          "Clear guidance on in-clinic care vs. specialist referral"
        ],
        "bn": [
          "সুশৃঙ্খল প্রাথমিক পরীক্ষা ও রোগ নির্ণয়",
          "ক্লিনিক পর্যায়ে চিকিৎসা নাকি বিশেষজ্ঞ রেফারেল প্রয়োজন সে বিষয়ে স্পষ্ট দিকনির্দেশনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Oral and Maxillofacial Care in Mohammadpur | CrownDent",
      "metaDescription": "Assessment of concerns involving the mouth, jaws and related structures. Contact CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Assessed during consultation.",
        "bn": "পরামর্শের সময় নির্ধারিত হয়।"
      },
      "pricingPublished": false,
      "status": "published",
      "order": 19
    },
    {
      "slug": "orthodontics-braces",
      "category": {
        "en": "Draft / Pending Confirmation",
        "bn": "খসড়া / অনুমোদনের অপেক্ষায়"
      },
      "name": {
        "en": "Orthodontics and Braces",
        "bn": "অর্থোডন্টিক্স ও ব্রেসেস"
      },
      "cardDescription": {
        "en": "Alignment assessment and orthodontic appliances (pending service confirmation).",
        "bn": "দাঁতের সারিবদ্ধতা মূল্যায়ন ও অর্থোডন্টিক চিকিৎসা (সেবা অনুমোদনের অপেক্ষায়)।"
      },
      "fullDescription": {
        "en": "Draft service page prepared from historical social-post leads. Keep unpublished until the clinic confirms current orthodontist roster and scope.",
        "bn": "ক্লিনিকের অনুমোদন সাপেক্ষে অর্থোডন্টিক ও ব্রেসেস সেবা প্রকাশের জন্য প্রস্তুত খসড়া পাতা।"
      },
      "whenToSeekCare": {
        "en": "Crowded, spaced or misaligned teeth.",
        "bn": "আঁকাবাঁকা বা ফাঁকা দাঁতের সমস্যায়।"
      },
      "consultationProcess": {
        "en": "Orthodontic evaluation, records and treatment planning.",
        "bn": "অর্থোডন্টিক পরীক্ষা ও চিকিৎসা পরিকল্পনা।"
      },
      "benefits": {
        "en": [
          "Structured bite and alignment planning"
        ],
        "bn": [
          "দাঁত ও কামড়ের সুশৃঙ্খল পরিকল্পনা"
        ]
      },
      "faqs": [],
      "seoTitle": "Orthodontics and Braces in Mohammadpur | CrownDent",
      "metaDescription": "Orthodontic consultation and braces assessment at CrownDent Dental Care, Mohammadpur.",
      "pricingNote": {
        "en": "Pending clinic confirmation.",
        "bn": "ক্লিনিক অনুমোদনের অপেক্ষায়।"
      },
      "pricingPublished": false,
      "status": "draft",
      "order": 20
    },
    {
      "slug": "dental-implants",
      "category": {
        "en": "Draft / Pending Confirmation",
        "bn": "খসড়া / অনুমোদনের অপেক্ষায়"
      },
      "name": {
        "en": "Dental Implants",
        "bn": "ডেন্টাল ইমপ্ল্যান্ট"
      },
      "cardDescription": {
        "en": "Implant-supported tooth replacement options (pending confirmation).",
        "bn": "ইমপ্ল্যান্ট-ভিত্তিক দাঁত প্রতিস্থাপন (সেবা অনুমোদনের অপেক্ষায়)।"
      },
      "fullDescription": {
        "en": "Draft service page based on historical clinic educational posts. Confirm active implant availability and specialist coverage before publishing.",
        "bn": "ক্লিনিকের অনুমোদনের পর প্রকাশের জন্য প্রস্তুত ডেন্টাল ইমপ্ল্যান্ট বিষয়ক খসড়া তথ্য।"
      },
      "whenToSeekCare": {
        "en": "Missing teeth where implant assessment is desired.",
        "bn": "দাঁত না থাকলে এবং ইমপ্ল্যান্ট সম্পর্কে জানতে চাইলে।"
      },
      "consultationProcess": {
        "en": "Bone assessment, imaging and suitability review.",
        "bn": "হাড়ের অবস্থা ও ইমেজিং পরীক্ষা।"
      },
      "benefits": {
        "en": [
          "Individualized suitability review"
        ],
        "bn": [
          "ব্যক্তিগত উপযুক্ততা যাচাই"
        ]
      },
      "faqs": [],
      "seoTitle": "Dental Implants in Mohammadpur | CrownDent",
      "metaDescription": "Dental implant assessment at CrownDent Dental Care, Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Pending clinic confirmation.",
        "bn": "ক্লিনিক অনুমোদনের অপেক্ষায়।"
      },
      "pricingPublished": false,
      "status": "draft",
      "order": 21
    },
    {
      "slug": "wisdom-tooth-surgery",
      "category": {
        "en": "Draft / Pending Confirmation",
        "bn": "খসড়া / অনুমোদনের অপেক্ষায়"
      },
      "name": {
        "en": "Wisdom Tooth Surgery",
        "bn": "আক্কেল দাঁতের সার্জারি"
      },
      "cardDescription": {
        "en": "Assessment and surgical management of impacted wisdom teeth (pending confirmation).",
        "bn": "আক্কেল দাঁতের পরীক্ষা ও সার্জিক্যাল চিকিৎসা (অনুমোদনের অপেক্ষায়)।"
      },
      "fullDescription": {
        "en": "Draft service page for impacted third molar evaluation. Publish after clinic confirms surgical scope.",
        "bn": "আক্কেল দাঁতের সার্জারি সংক্রান্ত খসড়া পাতা।"
      },
      "whenToSeekCare": {
        "en": "Pain, swelling or impaction near wisdom teeth.",
        "bn": "আক্কেল দাঁতের আশেপাশে ব্যথা বা ফোলা হলে।"
      },
      "consultationProcess": {
        "en": "Clinical exam, radiograph review and surgical plan.",
        "bn": "ক্লিনিক্যাল পরীক্ষা ও এক্স-রে পর্যালোচনা।"
      },
      "benefits": {
        "en": [
          "Imaging-guided surgical evaluation"
        ],
        "bn": [
          "ইমেজিং-নির্ভর সার্জিক্যাল মূল্যায়ন"
        ]
      },
      "faqs": [],
      "seoTitle": "Wisdom Tooth Surgery in Mohammadpur | CrownDent",
      "metaDescription": "Wisdom tooth assessment at CrownDent Dental Care, Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Pending clinic confirmation.",
        "bn": "ক্লিনিক অনুমোদনের অপেক্ষায়।"
      },
      "pricingPublished": false,
      "status": "draft",
      "order": 22
    },
    {
      "slug": "tongue-tie-treatment",
      "category": {
        "en": "Draft / Pending Confirmation",
        "bn": "খসড়া / অনুমোদনের অপেক্ষায়"
      },
      "name": {
        "en": "Tongue-Tie Treatment",
        "bn": "টাং-টাই (জিহ্বার জড়তা) চিকিৎসা"
      },
      "cardDescription": {
        "en": "Evaluation of lingual frenulum restriction (pending confirmation).",
        "bn": "জিহ্বার নিচের পর্দার সীমাবদ্ধতা মূল্যায়ন (অনুমোদনের অপেক্ষায়)।"
      },
      "fullDescription": {
        "en": "Draft service entry derived from historical social posts. Confirm current clinical scope before publishing.",
        "bn": "ক্লিনিক্যাল অনুমোদনের পর প্রকাশযোগ্য খসড়া সেবা।"
      },
      "whenToSeekCare": {
        "en": "Restricted tongue movement diagnosed by a clinician.",
        "bn": "চিকিৎসক কর্তৃক জিহ্বার নড়াচড়ায় বাধা শনাক্ত হলে।"
      },
      "consultationProcess": {
        "en": "Assessment and discussion of management options.",
        "bn": "পরীক্ষা ও উপযুক্ত চিকিৎসা নিয়ে আলোচনা।"
      },
      "benefits": {
        "en": [
          "Careful functional evaluation"
        ],
        "bn": [
          "কার্যকরী মূল্যায়ন"
        ]
      },
      "faqs": [],
      "seoTitle": "Tongue-Tie Treatment in Mohammadpur | CrownDent",
      "metaDescription": "Tongue-tie evaluation at CrownDent Dental Care, Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Pending clinic confirmation.",
        "bn": "ক্লিনিক অনুমোদনের অপেক্ষায়।"
      },
      "pricingPublished": false,
      "status": "draft",
      "order": 23
    },
    {
      "slug": "childrens-dentistry",
      "category": {
        "en": "Draft / Pending Confirmation",
        "bn": "খসড়া / অনুমোদনের অপেক্ষায়"
      },
      "name": {
        "en": "Children's Dentistry",
        "bn": "শিশুদের দন্ত চিকিৎসা"
      },
      "cardDescription": {
        "en": "Gentle checkups and preventive care for children (pending confirmation).",
        "bn": "শিশুদের জন্য যত্নশীল দাঁতের পরীক্ষা ও প্রতিরোধমূলক সেবা (অনুমোদনের অপেক্ষায়)।"
      },
      "fullDescription": {
        "en": "Draft pediatric dental care page awaiting clinic confirmation of dedicated pediatric hours and protocols.",
        "bn": "শিশুদের দন্ত চিকিৎসা সংক্রান্ত খসড়া পাতা।"
      },
      "whenToSeekCare": {
        "en": "Routine pediatric checkups and cavity prevention.",
        "bn": "শিশুদের নিয়মিত দাঁত পরীক্ষা ও ক্ষয় প্রতিরোধে।"
      },
      "consultationProcess": {
        "en": "Child-friendly oral assessment and parent guidance.",
        "bn": "শিশুবান্ধব পরীক্ষা ও অভিভাবকদের পরামর্শ।"
      },
      "benefits": {
        "en": [
          "Early habit building for lifelong oral health"
        ],
        "bn": [
          "ছোটবেলা থেকেই সুস্থ দাঁতের অভ্যাস গঠন"
        ]
      },
      "faqs": [],
      "seoTitle": "Children's Dentistry in Mohammadpur | CrownDent",
      "metaDescription": "Children's dental checkups and preventive care at CrownDent Dental Care, Dhaka.",
      "pricingNote": {
        "en": "Pending clinic confirmation.",
        "bn": "ক্লিনিক অনুমোদনের অপেক্ষায়।"
      },
      "pricingPublished": false,
      "status": "draft",
      "order": 24
    },
    {
      "slug": "cosmetic-dentistry",
      "category": {
        "en": "Draft / Pending Confirmation",
        "bn": "খসড়া / অনুমোদনের অপেক্ষায়"
      },
      "name": {
        "en": "Cosmetic Dentistry",
        "bn": "কসমেটিক ডেন্টিস্ট্রি"
      },
      "cardDescription": {
        "en": "Aesthetic dental consultations within verified scope (pending confirmation).",
        "bn": "দাঁতের নান্দনিক চিকিৎসা পরামর্শ (অনুমোদনের অপেক্ষায়)।"
      },
      "fullDescription": {
        "en": "Draft service page for smile aesthetics and whitening consultations. Keep unpublished until clinic confirms available aesthetic treatments.",
        "bn": "ক্লিনিকের অনুমোদন সাপেক্ষে কসমেটিক ডেন্টিস্ট্রি বিষয়ক খসড়া পাতা।"
      },
      "whenToSeekCare": {
        "en": "Inquiries regarding tooth shade or aesthetic restorations.",
        "bn": "দাঁতের রঙ বা নান্দনিক উন্নতির বিষয়ে পরামর্শের জন্য।"
      },
      "consultationProcess": {
        "en": "Oral health check prior to discussing aesthetic options.",
        "bn": "নান্দনিক বিকল্পের আগে মৌখিক স্বাস্থ্য পরীক্ষা।"
      },
      "benefits": {
        "en": [
          "Evidence-based overview of safe options"
        ],
        "bn": [
          "নিরাপদ বিকল্পগুলো সম্পর্কে সঠিক ধারণা"
        ]
      },
      "faqs": [],
      "seoTitle": "Cosmetic Dentistry in Mohammadpur | CrownDent",
      "metaDescription": "Aesthetic dental consultations at CrownDent Dental Care in Mohammadpur, Dhaka.",
      "pricingNote": {
        "en": "Pending clinic confirmation.",
        "bn": "ক্লিনিক অনুমোদনের অপেক্ষায়।"
      },
      "pricingPublished": false,
      "status": "draft",
      "order": 25
    }
  ],
  "doctors": [
    {
      "slug": "dr-tareq-alam",
      "name": {
        "en": "Dr. Tareq Alam",
        "bn": "ডা. তারেক আলম"
      },
      "qualifications": "BDS, PGT, MPH",
      "designation": {
        "en": "Historical clinic profile — current affiliation pending confirmation",
        "bn": "ডেন্টাল সার্জন (তথ্য অনুমোদনের অপেক্ষায়)"
      },
      "bmdcNumber": "Awaiting clinic confirmation",
      "biography": {
        "en": "Dr. Tareq Alam is listed on CrownDent’s original dental team. His listed qualifications are BDS, PGT and MPH. The clinic photographs show him providing dental care at CrownDent.",
        "bn": "ডা. তারেক আলম ক্রাউনডেন্টের মূল ডেন্টাল টিমে তালিকাভুক্ত। তাঁর প্রকাশিত যোগ্যতা BDS, PGT ও MPH।"
      },
      "clinicalInterests": {
        "en": [
          "Routine Dental Examinations",
          "Restorative & Preventive Guidance"
        ],
        "bn": [
          "নিয়মিত দাঁতের পরীক্ষা",
          "প্রতিরোধমূলক ও রেস্টোরেটিভ পরামর্শ"
        ]
      },
      "scheduleSummary": {
        "en": "Schedule awaiting clinic confirmation — please call to confirm availability.",
        "bn": "সময়সূচি ক্লিনিকের অনুমোদনের অপেক্ষায় — অনুগ্রহ করে কল করে নিশ্চিত হন।"
      },
      "availableDays": [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      "photoUrl": "/assets/clinic/dr-tareq-alam.avif",
      "isFemale": false,
      "status": "published",
      "order": 1
    },
    {
      "slug": "dr-ishrukh-sabin",
      "name": {
        "en": "Dr. Ishrukh Bari",
        "bn": "ডা. ইশরুখ বারী"
      },
      "qualifications": "BDS, PGT (conservative and endodontics)",
      "designation": {
        "en": "Historical clinic profile — current affiliation pending confirmation",
        "bn": "ডেন্টাল সার্জন (তথ্য অনুমোদনের অপেক্ষায়)"
      },
      "bmdcNumber": "Awaiting clinic confirmation",
      "biography": {
        "en": "Dr. Ishrukh Bari is listed on CrownDent’s original dental team with BDS and PGT (conservative and endodontics) qualifications. Her clinical photograph is featured in the CrownDent gallery.",
        "bn": "ডা. ইশরুখ বারী ক্রাউনডেন্টের মূল ডেন্টাল টিমে তালিকাভুক্ত। তাঁর প্রকাশিত যোগ্যতা BDS ও PGT (কনজারভেটিভ ও এন্ডোডন্টিক্স)।"
      },
      "clinicalInterests": {
        "en": [
          "Patient Education & Oral Hygiene",
          "Preventive & Family Care"
        ],
        "bn": [
          "রোগী সচেতনতা ও মৌখিক স্বাস্থ্যবিধি",
          "পারিবারিক দন্ত চিকিৎসা"
        ]
      },
      "scheduleSummary": {
        "en": "Schedule awaiting clinic confirmation — please call to confirm availability.",
        "bn": "সময়সূচি ক্লিনিকের অনুমোদনের অপেক্ষায় — অনুগ্রহ করে কল করে নিশ্চিত হন।"
      },
      "availableDays": [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      "photoUrl": "/assets/clinic/dr-ishrukh-sabin.jpeg",
      "isFemale": true,
      "status": "published",
      "order": 2
    },
    {
      "slug": "dr-shahriar-karim",
      "name": {
        "en": "Dr. Shahriar Karim",
        "bn": "ডা. শাহরিয়ার করিম"
      },
      "qualifications": "BDS, MPH",
      "designation": {
        "en": "Historical clinic profile — current affiliation pending confirmation",
        "bn": "ডেন্টাল সার্জন (তথ্য অনুমোদনের অপেক্ষায়)"
      },
      "bmdcNumber": "Awaiting clinic confirmation",
      "biography": {
        "en": "Dr. Shahriar Karim is listed on CrownDent’s original dental team with BDS and MPH qualifications.",
        "bn": "ডা. শাহরিয়ার করিম ক্রাউনডেন্টের মূল ডেন্টাল টিমে তালিকাভুক্ত। তাঁর প্রকাশিত যোগ্যতা BDS ও MPH।"
      },
      "clinicalInterests": {
        "en": [
          "Restorative Dentistry",
          "Root Canal & Tooth Preservation"
        ],
        "bn": [
          "রেস্টোরেটিভ ডেন্টিস্ট্রি",
          "রুট ক্যানেল ও দাঁত সংরক্ষণ"
        ]
      },
      "scheduleSummary": {
        "en": "Schedule awaiting clinic confirmation — please call to confirm availability.",
        "bn": "সময়সূচি ক্লিনিকের অনুমোদনের অপেক্ষায় — অনুগ্রহ করে কল করে নিশ্চিত হন।"
      },
      "availableDays": [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      "photoUrl": "/assets/clinic/dr-shahriar-karim.avif",
      "isFemale": false,
      "status": "published",
      "order": 3
    },
    {
      "slug": "dr-rishad-manzoor",
      "name": {
        "en": "Dr. Rishad Manzoor",
        "bn": "ডা. রিশাদ মঞ্জুর"
      },
      "qualifications": "BDS, CPR; Higher Training in Orthodontic Mini Implant",
      "designation": {
        "en": "Historical clinic profile — current affiliation pending confirmation",
        "bn": "ডেন্টাল সার্জন (তথ্য অনুমোদনের অপেক্ষায়)"
      },
      "bmdcNumber": "Awaiting clinic confirmation",
      "biography": {
        "en": "Dr. Rishad Manzoor is listed on CrownDent’s original dental team. His listed qualifications are BDS and CPR, with higher training in orthodontic mini implants.",
        "bn": "ডা. রিশাদ মনজুর ক্রাউনডেন্টের মূল ডেন্টাল টিমে তালিকাভুক্ত। তাঁর প্রকাশিত যোগ্যতা BDS ও CPR; অর্থোডন্টিক মিনি ইমপ্ল্যান্টে উচ্চতর প্রশিক্ষণ রয়েছে।"
      },
      "clinicalInterests": {
        "en": [
          "Orthodontic Mini Implant Training",
          "Comprehensive Dental Assessment"
        ],
        "bn": [
          "অর্থোডন্টিক মিনি ইমপ্ল্যান্ট প্রশিক্ষণ",
          "সমন্বিত দন্ত মূল্যায়ন"
        ]
      },
      "scheduleSummary": {
        "en": "Schedule awaiting clinic confirmation — please call to confirm availability.",
        "bn": "সময়সূচি ক্লিনিকের অনুমোদনের অপেক্ষায় — অনুগ্রহ করে কল করে নিশ্চিত হন।"
      },
      "availableDays": [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      "photoUrl": "/assets/clinic/dr-rishad-manzoor.jpg",
      "isFemale": false,
      "status": "published",
      "order": 4
    },
    {
      "slug": "dr-sajid",
      "name": {
        "en": "Dr. Sajid",
        "bn": "ডা. সাজিদ"
      },
      "qualifications": "Qualifications awaiting confirmation",
      "designation": {
        "en": "Unverified Historical Social-Post Mention (Draft)",
        "bn": "অননুমোদিত তথ্য (খসড়া)"
      },
      "bmdcNumber": "Pending confirmation",
      "biography": {
        "en": "Mentioned in a September 2025 historical clinic post. Keep unpublished until full name, verified qualifications, BMDC registration and current clinic affiliation are confirmed.",
        "bn": "সেপ্টেম্বর ২০২৫-এর একটি সামাজিক মাধ্যমের পোস্টে উল্লেখিত। পূর্ণ নাম, যোগ্যতা ও বর্তমান সংশ্লিষ্টতা নিশ্চিত না হওয়া পর্যন্ত অপ্রকাশিত রাখুন।"
      },
      "clinicalInterests": {
        "en": [],
        "bn": []
      },
      "scheduleSummary": {
        "en": "Pending confirmation",
        "bn": "নিশ্চিতকরণের অপেক্ষায়"
      },
      "availableDays": [],
      "photoUrl": "",
      "isFemale": false,
      "status": "draft",
      "order": 5
    }
  ],
  "appointments": [],
  "testimonials": [
    {
      "id": "t-shuvo-kamal",
      "patientName": "Shuvo Kamal",
      "treatmentLabel": {
        "en": "Stained Teeth Cleaning (Legacy Archive)",
        "bn": "দাঁতের দাগ পরিষ্কার (পূর্ববর্তী আর্কাইভ)"
      },
      "quote": {
        "en": "Legacy website testimonial record. Obtain direct patient permission and verify exact wording before publishing.",
        "bn": "পূর্ববর্তী ওয়েবসাইটের রেকর্ড। প্রকাশের আগে রোগীর সম্মতি ও সঠিক বক্তব্য যাচাই করুন।"
      },
      "sourceNote": "Legacy Wix site — requires written consent before publishing",
      "consentVerified": false,
      "status": "draft"
    },
    {
      "id": "t-samiur-ashfi",
      "patientName": "Samiur Ashfi",
      "treatmentLabel": {
        "en": "Pain Relief Care (Legacy Archive)",
        "bn": "ব্যথা উপশম চিকিৎসা (পূর্ববর্তী আর্কাইভ)"
      },
      "quote": {
        "en": "Legacy website testimonial record. Obtain direct patient permission and verify exact wording before publishing.",
        "bn": "পূর্ববর্তী ওয়েবসাইটের রেকর্ড। প্রকাশের আগে রোগীর সম্মতি ও সঠিক বক্তব্য যাচাই করুন।"
      },
      "sourceNote": "Legacy Wix site — requires written consent before publishing",
      "consentVerified": false,
      "status": "draft"
    },
    {
      "id": "t-aditi-islam",
      "patientName": "Aditi Islam",
      "treatmentLabel": {
        "en": "Tooth Replacement (Legacy Archive)",
        "bn": "দাঁত প্রতিস্থাপন (পূর্ববর্তী আর্কাইভ)"
      },
      "quote": {
        "en": "Legacy website testimonial record. Obtain direct patient permission and verify exact wording before publishing.",
        "bn": "পূর্ববর্তী ওয়েবসাইটের রেকর্ড। প্রকাশের আগে রোগীর সম্মতি ও সঠিক বক্তব্য যাচাই করুন।"
      },
      "sourceNote": "Legacy Wix site — requires written consent before publishing",
      "consentVerified": false,
      "status": "draft"
    }
  ],
  "gallery": [
    {
      "id": "clinic-photo-modern-treatment-room",
      "title": {
        "en": "Our treatment suites",
        "bn": "Treatment suites"
      },
      "caption": {
        "en": "A look across the dental treatment rooms at CrownDent.",
        "bn": "View of the CrownDent treatment area"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/modern-treatment-room.webp",
      "altText": {
        "en": "View of the CrownDent treatment area",
        "bn": "View of the CrownDent treatment area"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-clinic-suite",
      "title": {
        "en": "Inside the clinic",
        "bn": "Inside our clinic"
      },
      "caption": {
        "en": "A dental chair and equipment in one of our treatment rooms.",
        "bn": "CrownDent dental treatment suite"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/clinic-suite.webp",
      "altText": {
        "en": "CrownDent dental treatment suite",
        "bn": "CrownDent dental treatment suite"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-dental-chair",
      "title": {
        "en": "Dental treatment room",
        "bn": "Dental chair"
      },
      "caption": {
        "en": "The dental chair and equipment in a CrownDent treatment room.",
        "bn": "Dental chair in a CrownDent treatment room"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/dental-chair.webp",
      "altText": {
        "en": "Dental chair in a CrownDent treatment room",
        "bn": "Dental chair in a CrownDent treatment room"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-operatory",
      "title": {
        "en": "Treatment space",
        "bn": "Treatment room"
      },
      "caption": {
        "en": "A closer look at one of our clinical spaces.",
        "bn": "CrownDent dental treatment room"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/operatory.webp",
      "altText": {
        "en": "CrownDent dental treatment room",
        "bn": "CrownDent dental treatment room"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-consultation-room",
      "title": {
        "en": "Consultation area",
        "bn": "Consultation room"
      },
      "caption": {
        "en": "A private room for dental consultations and care.",
        "bn": "CrownDent consultation area"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/consultation-room.webp",
      "altText": {
        "en": "CrownDent consultation area",
        "bn": "CrownDent consultation area"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-waiting-area",
      "title": {
        "en": "Patient waiting area",
        "bn": "Waiting area"
      },
      "caption": {
        "en": "A place to sit before your appointment.",
        "bn": "CrownDent patient waiting room"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/waiting-area.webp",
      "altText": {
        "en": "CrownDent patient waiting room",
        "bn": "CrownDent patient waiting room"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-reception",
      "title": {
        "en": "Clinic reception",
        "bn": "Reception"
      },
      "caption": {
        "en": "The reception desk where patients are welcomed.",
        "bn": "CrownDent clinic reception"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/reception.webp",
      "altText": {
        "en": "CrownDent clinic reception",
        "bn": "CrownDent clinic reception"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-crowndent-sign",
      "title": {
        "en": "CrownDent entrance",
        "bn": "Welcome to CrownDent"
      },
      "caption": {
        "en": "The CrownDent Dental Care sign at the clinic.",
        "bn": "Illuminated CrownDent Dental Care sign"
      },
      "category": {
        "en": "Our Clinic",
        "bn": "Our Clinic"
      },
      "imageUrl": "/assets/clinic/gallery/crowndent-sign.webp",
      "altText": {
        "en": "Illuminated CrownDent Dental Care sign",
        "bn": "Illuminated CrownDent Dental Care sign"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-treatment-blue-scrubs",
      "title": {
        "en": "Dental care in progress",
        "bn": "Dental care in progress"
      },
      "caption": {
        "en": "Dentist caring for a patient in the clinic",
        "bn": "Dentist caring for a patient in the clinic"
      },
      "category": {
        "en": "Patient Care",
        "bn": "Patient Care"
      },
      "imageUrl": "/assets/clinic/gallery/treatment-blue-scrubs.webp",
      "altText": {
        "en": "Dentist caring for a patient in the clinic",
        "bn": "Dentist caring for a patient in the clinic"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-tareq-patient",
      "title": {
        "en": "Care at CrownDent",
        "bn": "Care at CrownDent"
      },
      "caption": {
        "en": "Patient visit with Dr. Tareq Alam",
        "bn": "Patient visit with Dr. Tareq Alam"
      },
      "category": {
        "en": "Patient Care",
        "bn": "Patient Care"
      },
      "imageUrl": "/assets/clinic/gallery/tareq-patient.webp",
      "altText": {
        "en": "Patient visit with Dr. Tareq Alam",
        "bn": "Patient visit with Dr. Tareq Alam"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-tareq-treatment",
      "title": {
        "en": "Treatment in progress",
        "bn": "Treatment in progress"
      },
      "caption": {
        "en": "Dr. Tareq Alam providing dental care",
        "bn": "Dr. Tareq Alam providing dental care"
      },
      "category": {
        "en": "Patient Care",
        "bn": "Patient Care"
      },
      "imageUrl": "/assets/clinic/gallery/tareq-treatment.webp",
      "altText": {
        "en": "Dr. Tareq Alam providing dental care",
        "bn": "Dr. Tareq Alam providing dental care"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-tareq-clinical-care",
      "title": {
        "en": "Focused dental care",
        "bn": "Focused dental care"
      },
      "caption": {
        "en": "Dr. Tareq Alam at work with a patient",
        "bn": "Dr. Tareq Alam at work with a patient"
      },
      "category": {
        "en": "Patient Care",
        "bn": "Patient Care"
      },
      "imageUrl": "/assets/clinic/gallery/tareq-clinical-care.webp",
      "altText": {
        "en": "Dr. Tareq Alam at work with a patient",
        "bn": "Dr. Tareq Alam at work with a patient"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-treatment-clinic",
      "title": {
        "en": "Care in our treatment suite",
        "bn": "Care in our treatment suite"
      },
      "caption": {
        "en": "Dental treatment underway at CrownDent",
        "bn": "Dental treatment underway at CrownDent"
      },
      "category": {
        "en": "Patient Care",
        "bn": "Patient Care"
      },
      "imageUrl": "/assets/clinic/gallery/treatment-clinic.webp",
      "altText": {
        "en": "Dental treatment underway at CrownDent",
        "bn": "Dental treatment underway at CrownDent"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-doctor-patient-care",
      "title": {
        "en": "Personal dental care",
        "bn": "Personal dental care"
      },
      "caption": {
        "en": "Dentist caring for a patient",
        "bn": "Dentist caring for a patient"
      },
      "category": {
        "en": "Patient Care",
        "bn": "Patient Care"
      },
      "imageUrl": "/assets/clinic/gallery/doctor-patient-care.webp",
      "altText": {
        "en": "Dentist caring for a patient",
        "bn": "Dentist caring for a patient"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-team-clinic",
      "title": {
        "en": "People behind CrownDent",
        "bn": "People behind CrownDent"
      },
      "caption": {
        "en": "CrownDent team group photo",
        "bn": "CrownDent team group photo"
      },
      "category": {
        "en": "Our Team",
        "bn": "Our Team"
      },
      "imageUrl": "/assets/clinic/gallery/team-clinic.webp",
      "altText": {
        "en": "CrownDent team group photo",
        "bn": "CrownDent team group photo"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-team-group",
      "title": {
        "en": "CrownDent team",
        "bn": "CrownDent team"
      },
      "caption": {
        "en": "Team and visitor at the CrownDent clinic",
        "bn": "Team and visitor at the CrownDent clinic"
      },
      "category": {
        "en": "Our Team",
        "bn": "Our Team"
      },
      "imageUrl": "/assets/clinic/gallery/team-group.webp",
      "altText": {
        "en": "Team and visitor at the CrownDent clinic",
        "bn": "Team and visitor at the CrownDent clinic"
      },
      "consentVerified": true,
      "status": "published"
    },
    {
      "id": "clinic-photo-dentists-together",
      "title": {
        "en": "Dental team",
        "bn": "Dental team"
      },
      "caption": {
        "en": "CrownDent dentists in a group photograph",
        "bn": "CrownDent dentists in a group photograph"
      },
      "category": {
        "en": "Our Team",
        "bn": "Our Team"
      },
      "imageUrl": "/assets/clinic/gallery/dentists-together.webp",
      "altText": {
        "en": "CrownDent dentists in a group photograph",
        "bn": "CrownDent dentists in a group photograph"
      },
      "consentVerified": true,
      "status": "published"
    }
  ],
  "blogPosts": [
    {
      "id": "b-routine-checkup",
      "slug": "why-routine-dental-checkups-matter",
      "title": {
        "en": "What Happens During a Routine Dental Checkup and Why It Matters",
        "bn": "নিয়মিত ডেন্টাল চেকআপে কী হয় এবং এটি কেন জরুরি"
      },
      "summary": {
        "en": "How periodic oral examinations help identify tooth decay and gum inflammation early before discomfort escalates.",
        "bn": "নিয়মিত দাঁতের পরীক্ষার মাধ্যমে কীভাবে ব্যথা বাড়ার আগেই দাঁতের ক্ষয় ও মাড়ির প্রদাহ শনাক্ত করা যায়।"
      },
      "content": {
        "en": [
          "Many dental concerns—including early enamel demineralization and mild gum inflammation—develop quietly without noticeable pain in the early stages.",
          "During a routine checkup at CrownDent Dental Care, the dentist discusses any sensitivity or habits you have noticed, inspects the teeth, gums and surrounding oral tissues, and explains whether preventive care or further imaging is helpful.",
          "Catching concerns early generally allows simpler, more conservative treatment planning and helps families maintain steady daily oral hygiene routines."
        ],
        "bn": [
          "দাঁতের প্রাথমিক ক্ষয় বা মাড়ির হালকা প্রদাহের মতো অনেক সমস্যাই শুরুতে কোনো তীব্র ব্যথা ছাড়াই নীরবে বাড়তে থাকে।",
          "নিয়মিত ডেন্টাল চেকআপের সময় চিকিৎসক আপনার দাঁত, মাড়ি এবং মুখের ভেতরের টিস্যু পরীক্ষা করেন এবং প্রয়োজনে এক্স-রে বা প্রতিরোধমূলক যত্নের পরামর্শ দেন।",
          "শুরুতেই সমস্যা শনাক্ত করা গেলে সহজ ও কম জটিল চিকিৎসার মাধ্যমে দাঁত সুস্থ রাখা সম্ভব হয়।"
        ]
      },
      "category": {
        "en": "Preventive Care",
        "bn": "প্রতিরোধমূলক যত্ন"
      },
      "publishedDate": "2026-11-15",
      "readMinutes": 3,
      "seoTitle": "Why Routine Dental Checkups Matter | CrownDent Mohammadpur",
      "metaDescription": "Learn what happens during a routine dental examination and how preventive care protects your oral health in Mohammadpur, Dhaka.",
      "status": "published"
    },
    {
      "id": "b-scaling-vs-whitening",
      "slug": "scaling-and-polishing-vs-teeth-whitening",
      "title": {
        "en": "Scaling and Polishing vs. Tooth Whitening: Understanding the Difference",
        "bn": "স্কেলিং ও পলিশিং বনাম দাঁত সাদা করা (হোয়াইটেনিং): পার্থক্য জানুন"
      },
      "summary": {
        "en": "Clarifying what professional dental cleaning achieves for gum health compared to cosmetic whitening.",
        "bn": "মাড়ির সুস্থতার জন্য পেশাদার স্কেলিং এবং প্রসাধনী হোয়াইটেনিংয়ের মধ্যে মূল পার্থক্য কী।"
      },
      "content": {
        "en": [
          "Patients often ask whether scaling and polishing will change the natural shade of their teeth. Understanding the clinical distinction helps set realistic expectations.",
          "Scaling removes plaque and hardened calculus (tartar) along the tooth surfaces and gumline, while polishing smooths the surface and may lift selected external stains from tea, coffee or diet.",
          "Scaling is a health-focused hygiene procedure rather than a bleaching or whitening treatment. Your dentist can advise on healthy daily brushing and whether any additional cosmetic consultation is appropriate."
        ],
        "bn": [
          "অনেকেই জানতে চান স্কেলিং ও পলিশিং করলে দাঁতের প্রাকৃতিক রঙ বদলে সাদা হয় কি না। সঠিক ধারণা থাকলে চিকিৎসা সম্পর্কে বাস্তবসম্মত প্রত্যাশা রাখা সহজ হয়।",
          "স্কেলিং দাঁত ও মাড়ির কিনারায় জমে থাকা প্লাক এবং শক্ত পাথর অপসারণ করে এবং পলিশিং চা বা কফির মতো বাহ্যিক দাগ কিছুটা কমাতে সাহায্য করে।",
          "স্কেলিং মূলত মাড়ি ও দাঁতের স্বাস্থ্য সুরক্ষার একটি পরিচ্ছন্নতা পদ্ধতি, এটি দাঁত ব্লিচিং বা হোয়াইটেনিং চিকিৎসা নয়।"
        ]
      },
      "category": {
        "en": "Dental Hygiene",
        "bn": "দাঁতের পরিচ্ছন্নতা"
      },
      "publishedDate": "2026-11-10",
      "readMinutes": 4,
      "seoTitle": "Scaling vs Whitening Explained | CrownDent Dental Care",
      "metaDescription": "Understand the difference between professional scaling and polishing and cosmetic tooth whitening with guidance from CrownDent Dental Care.",
      "status": "published"
    },
    {
      "id": "b-root-canal-guide",
      "slug": "understanding-root-canal-treatment-visits",
      "title": {
        "en": "Understanding Root Canal Treatment: Single-Visit vs. Multi-Visit Care",
        "bn": "রুট ক্যানেল চিকিৎসা: এক ভিজিট নাকি একাধিক ভিজিট?"
      },
      "summary": {
        "en": "How dentists evaluate tooth infection, root anatomy and restoration needs when planning endodontic care.",
        "bn": "দাঁতের সংক্রমণ ও শিকড়ের গঠন পরীক্ষা করে চিকিৎসকরা কীভাবে রুট ক্যানেলের ভিজিট সংখ্যা নির্ধারণ করেন।"
      },
      "content": {
        "en": [
          "When deep decay or trauma reaches the internal pulp tissue of a tooth, persistent pain or infection can develop. Root canal treatment cleans and seals the internal canal space.",
          "Whether treatment is completed in a single visit or multiple visits depends on clinical findings such as the tooth’s root anatomy, presence of active infection and comfort during the procedure.",
          "Following canal sealing, your dentist will discuss appropriate restorative protection—such as a filling or dental crown—based on how much natural tooth structure remains."
        ],
        "bn": [
          "গভীর ক্ষয় বা আঘাত যখন দাঁতের ভেতরের পাল্প পর্যন্ত পৌঁছে যায়, তখন তীব্র ব্যথা বা সংক্রমণ হতে পারে। রুট ক্যানেল চিকিৎসায় দাঁতের ভেতরের ক্যানেল পরিষ্কার করে সিল করা হয়।",
          "চিকিৎসা এক ভিজিটে হবে নাকি একাধিক ভিজিটে, তা দাঁতের শিকড়ের গঠন ও সংক্রমণের অবস্থার ওপর নির্ভর করে।",
          "রুট ক্যানেল সম্পন্ন হওয়ার পর দাঁতের অবশিষ্ট গঠন অনুযায়ী ফিলিং বা ডেন্টাল ক্রাউন দেওয়ার বিষয়ে চিকিৎসক পরামর্শ দেন।"
        ]
      },
      "category": {
        "en": "Endodontics",
        "bn": "রুট ক্যানেল"
      },
      "publishedDate": "2026-11-04",
      "readMinutes": 4,
      "seoTitle": "Single vs Multi-Visit Root Canal Guide | CrownDent Dhaka",
      "metaDescription": "Learn how dentists decide between single-visit and multi-visit root canal treatment and follow-up crown restoration.",
      "status": "published"
    }
  ],
  "faqs": [
    {
      "id": "faq-1",
      "question": {
        "en": "How can I book an appointment?",
        "bn": "আমি কীভাবে অ্যাপয়েন্টমেন্ট বুক করতে পারি?"
      },
      "answer": {
        "en": "Contact the clinic by phone at 01817-545869 to arrange a consultation, or submit your preferred treatment, date and time using our online appointment request form and wait for our clinic team to confirm by phone.",
        "bn": "সরাসরি ০১৮১৭-৫৪৫৮৬৯ নম্বরে কল করে অথবা আমাদের অনলাইন অ্যাপয়েন্টমেন্ট ফর্মে আপনার পছন্দের চিকিৎসা, তারিখ ও সময় জমা দিয়ে অনুরোধ পাঠাতে পারেন। ক্লিনিক টিম ফোন করে সময় নিশ্চিত করবে।"
      },
      "category": {
        "en": "Appointments",
        "bn": "অ্যাপয়েন্টমেন্ট"
      },
      "status": "published",
      "order": 1
    },
    {
      "id": "faq-2",
      "question": {
        "en": "Where is the clinic located?",
        "bn": "ক্লিনিকটি কোথায় অবস্থিত?"
      },
      "answer": {
        "en": "63/C Asad Avenue, Mohammadpur, Dhaka, Bangladesh. Please call us for directions before visiting.",
        "bn": "৬৩/সি আসাদ এভিনিউ, মোহাম্মদপুর, ঢাকা, বাংলাদেশ। আসার আগে দিকনির্দেশনার জন্য অনুগ্রহ করে কল করুন।"
      },
      "category": {
        "en": "Location & Hours",
        "bn": "অবস্থান ও সময়"
      },
      "status": "published",
      "order": 2
    },
    {
      "id": "faq-3",
      "question": {
        "en": "How much does treatment cost?",
        "bn": "চিকিৎসার খরচ কত হতে পারে?"
      },
      "answer": {
        "en": "Fees depend on the examination and recommended treatment. Please contact the clinic for current consultation fees and an estimate.",
        "bn": "চিকিৎসার খরচ দাঁত ও মাড়ির পরীক্ষা এবং প্রস্তাবিত চিকিৎসা পদ্ধতির ওপর নির্ভর করে। বর্তমান কনসালটেশন ফি ও আনুমানিক খরচের জন্য অনুগ্রহ করে ক্লিনিকে যোগাযোগ করুন।"
      },
      "category": {
        "en": "Fees & Policies",
        "bn": "ফি ও নীতিমালা"
      },
      "status": "published",
      "order": 3
    },
    {
      "id": "faq-4",
      "question": {
        "en": "Can I request a female dentist?",
        "bn": "আমি কি নারী দন্ত চিকিৎসকের পরামর্শ নিতে পারি?"
      },
      "answer": {
        "en": "Please contact the clinic to confirm availability and arrange a suitable appointment.",
        "bn": "নারী দন্ত চিকিৎসকের প্রাপ্যতা নিশ্চিত করতে এবং উপযুক্ত সময়ে অ্যাপয়েন্টমেন্ট নিতে অনুগ্রহ করে ক্লিনিকে যোগাযোগ করুন।"
      },
      "category": {
        "en": "Doctors & Care",
        "bn": "চিকিৎসক ও সেবা"
      },
      "status": "published",
      "order": 4
    },
    {
      "id": "faq-5",
      "question": {
        "en": "How many visits does root canal treatment require?",
        "bn": "রুট ক্যানেল চিকিৎসায় কয়টি ভিজিট লাগে?"
      },
      "answer": {
        "en": "The number of visits depends on the tooth and clinical findings. Your dentist can explain the recommended plan.",
        "bn": "ভিজিটের সংখ্যা দাঁতের ধরন ও সংক্রমণের অবস্থার ওপর নির্ভর করে। পরীক্ষার পর আপনার চিকিৎসক উপযুক্ত পরিকল্পনা বুঝিয়ে বলবেন।"
      },
      "category": {
        "en": "Treatments",
        "bn": "চিকিৎসা"
      },
      "status": "published",
      "order": 5
    },
    {
      "id": "faq-6",
      "question": {
        "en": "Is scaling the same as whitening?",
        "bn": "স্কেলিং এবং দাঁত সাদা করা (হোয়াইটেনিং) কি একই জিনিস?"
      },
      "answer": {
        "en": "No. Scaling removes deposits; polishing may remove some surface stains. Whitening is a different procedure.",
        "bn": "না। স্কেলিং দাঁতের জমে থাকা ময়লা ও পাথর অপসারণ করে এবং পলিশিং বাইরের কিছু দাগ দূর করতে পারে। হোয়াইটেনিং একটি সম্পূর্ণ আলাদা প্রসাধনী পদ্ধতি।"
      },
      "category": {
        "en": "Treatments",
        "bn": "চিকিৎসা"
      },
      "status": "published",
      "order": 6
    },
    {
      "id": "faq-7",
      "question": {
        "en": "What if I have severe tooth pain?",
        "bn": "দাঁতে তীব্র ব্যথা হলে কী করব?"
      },
      "answer": {
        "en": "Contact a dentist promptly. If you have difficulty breathing or swallowing, or rapidly spreading facial swelling, seek emergency medical care.",
        "bn": "দ্রুত একজন দন্ত চিকিৎসকের সাথে যোগাযোগ করুন। যদি শ্বাস নিতে বা গিলতে কষ্ট হয় অথবা মুখের ফোলা দ্রুত বাড়তে থাকে, তবে অবিলম্বে জরুরি চিকিৎসা সেবা নিন।"
      },
      "category": {
        "en": "Urgent Care",
        "bn": "জরুরি পরামর্শ"
      },
      "status": "published",
      "order": 7
    }
  ],
  "seoPages": [
    {
      "route": "/",
      "label": "Home",
      "seoTitle": "CrownDent Dental Care | Dental Clinic in Mohammadpur, Dhaka",
      "metaDescription": "Explore dental examinations, preventive care and restorative treatments at CrownDent Dental Care in Mohammadpur, Dhaka."
    },
    {
      "route": "/about",
      "label": "About Us",
      "seoTitle": "About CrownDent Dental Care | Mohammadpur, Dhaka",
      "metaDescription": "Learn about CrownDent Dental Care and its approach to patient education and dental treatment planning."
    },
    {
      "route": "/treatments",
      "label": "Dental Treatments",
      "seoTitle": "Dental Treatments in Mohammadpur | CrownDent Dental Care",
      "metaDescription": "Explore dental checkups, cleaning, fillings, root canal treatment, crowns and other dental services."
    },
    {
      "route": "/doctors",
      "label": "Our Doctors",
      "seoTitle": "Our Dentists in Mohammadpur | CrownDent Dental Care",
      "metaDescription": "Meet the dental team at CrownDent Dental Care and request a consultation."
    },
    {
      "route": "/book-appointment",
      "label": "Book Appointment",
      "seoTitle": "Book a Dental Appointment in Mohammadpur | CrownDent",
      "metaDescription": "Request a dental consultation at CrownDent Dental Care on Asad Avenue, Mohammadpur, Dhaka."
    },
    {
      "route": "/contact",
      "label": "Contact Us",
      "seoTitle": "Contact CrownDent Dental Care | Asad Avenue, Mohammadpur",
      "metaDescription": "Contact CrownDent Dental Care on Asad Avenue, Mohammadpur, Dhaka, to arrange a dental consultation."
    },
    {
      "route": "/gallery",
      "label": "Clinic Gallery",
      "seoTitle": "Clinic Gallery | CrownDent Dental Care Mohammadpur",
      "metaDescription": "View clinic space overview and facility slots at CrownDent Dental Care in Mohammadpur, Dhaka."
    },
    {
      "route": "/reviews",
      "label": "Patient Reviews",
      "seoTitle": "Patient Feedback | CrownDent Dental Care Mohammadpur",
      "metaDescription": "Approved patient feedback and verification standards at CrownDent Dental Care."
    },
    {
      "route": "/blog",
      "label": "Dental Health Blog",
      "seoTitle": "Dental Health Blog | CrownDent Dental Care Dhaka",
      "metaDescription": "Patient-friendly dental health articles on checkups, scaling, and root canal treatment."
    },
    {
      "route": "/faq",
      "label": "Frequently Asked Questions",
      "seoTitle": "Patient FAQs | CrownDent Dental Care Mohammadpur",
      "metaDescription": "Answers to common questions about appointments, fees, scaling, and root canal care at CrownDent."
    },
    {
      "route": "/privacy-policy",
      "label": "Privacy Policy",
      "seoTitle": "Privacy Policy | CrownDent Dental Care",
      "metaDescription": "Appointment request data handling and patient privacy notice for CrownDent Dental Care."
    }
  ],
  "blockedDates": [],
  "approvalChecklist": [
    {
      "id": "chk-hours",
      "area": "Operating Hours",
      "label": "Confirm exact Saturday–Thursday visiting hours (legacy listings conflict across 10AM–2PM/5–10PM, 4–11PM, 5–10PM, 6–10:30PM)",
      "status": "pending",
      "note": "Currently displaying \"Please call to confirm visiting hours.\" until enabled in Admin."
    },
    {
      "id": "chk-email",
      "area": "Contact & Email",
      "label": "Verify ownership of crowndentdental@gmail.com and confirm admin@crowndentdental.com inbox routing",
      "status": "pending",
      "note": "Appointment contact currently points to admin@crowndentdental.com."
    },
    {
      "id": "chk-whatsapp",
      "area": "WhatsApp",
      "label": "Confirm official clinic WhatsApp number before enabling public WhatsApp sticky button",
      "status": "pending",
      "note": "WhatsApp button remains hidden on mobile sticky bar until verified in Admin Settings."
    },
    {
      "id": "chk-fees",
      "area": "Fees & Discounts",
      "label": "Confirm current consultation fee (legacy BDT 300 / 15 min) and treatment fee schedule",
      "status": "pending",
      "note": "Consultation fee remains unpublished (draft) until confirmed."
    },
    {
      "id": "chk-doctors",
      "area": "Doctor Roster",
      "label": "Confirm active roster, BMDC registration numbers, designations, schedules, and portraits for Drs. Tareq, Ishrukh, Shahriar, Rishad, and verify Dr. Sajid",
      "status": "pending",
      "note": "Dr. Sajid remains unpublished in draft."
    },
    {
      "id": "chk-female-xray",
      "area": "Facilities",
      "label": "Confirm current female dentist schedule and on-site dental X-ray equipment availability",
      "status": "pending",
      "note": "Displayed with clear availability confirmation note."
    },
    {
      "id": "chk-draft-services",
      "area": "Treatment Scope",
      "label": "Review 6 draft services (Orthodontics, Implants, Wisdom Tooth Surgery, Tongue-Tie, Children’s, Cosmetic) and approve clinical descriptions",
      "status": "pending",
      "note": "All 6 remain unpublished drafts."
    },
    {
      "id": "chk-photos",
      "area": "Media & Logo",
      "label": "Upload official CrownDent logo, clinic interior photos, and consented doctor portraits",
      "status": "pending",
      "note": "No stock photos are misrepresented as clinic premises or staff."
    },
    {
      "id": "chk-testimonials",
      "area": "Testimonials",
      "label": "Obtain written consent and verify wording for legacy reviews (Shuvo Kamal, Samiur Ashfi, Aditi Islam)",
      "status": "pending",
      "note": "All 3 legacy reviews remain in draft pending consent."
    },
    {
      "id": "chk-privacy",
      "area": "Legal & Privacy",
      "label": "Review and approve clinic Privacy Policy covering data retention, staff access, and patient contact workflow",
      "status": "pending",
      "note": "Transparent draft policy active."
    }
  ],
  "adminPasscodeHash": null
};

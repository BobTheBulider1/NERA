/**
 * NERA Technical Solutions — Multi-Page Corporate Website Content & Config
 * ------------------------------------------------------------------------
 * Centralized CMS-ready data model for all 5 corporate pages:
 *   1. Home (index.html)
 *   2. About NERA (about.html)
 *   3. Solutions (solutions.html)
 *   4. Industries (industries.html)
 *   5. Contact & RFQ (contact.html)
 *
 * Launch locales: English ("en"), Arabic ("ar") with full RTL support.
 * Provisioned locale: Turkish ("tr") — add "tr" to `site.enabledLocales` to activate.
 */
window.NERA_CONTENT = {
  site: {
    brandName: "NERA Technical Solutions",
    domain: "https://example.com", // Replace with confirmed NERA domain before launch
    defaultLocale: "en",
    enabledLocales: ["en", "ar"],
    reservedLocales: ["tr"],
    analytics: {
      enabled: false,
      provider: null,
      measurementId: ""
    },
    form: {
      endpoint: "", // Optional backend/CMS endpoint; empty uses client validation + confirmation
      minSubmitSeconds: 2,
      maxFileSizeMb: 10,
      allowedExtensions: [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".png", ".jpg", ".jpeg"]
    },
    contact: {
      email: "info@nera-technical.com",
      phoneDisplay: "+000 00 000 0000",
      phoneHref: "", // e.g. "tel:+905000000000"
      whatsappHref: "" // e.g. "https://wa.me/905000000000"
    }
  },

  locales: {
    en: {
      code: "en",
      label: "EN",
      nativeName: "English",
      dir: "ltr",
      seo: {
        logoAlt: "NERA Technical Solutions Logo",
        pages: {
          home: {
            title: "NERA | New Era Technical Solutions",
            description:
              "NERA Technical Solutions supplies specialized equipment and technical solutions for healthcare, water treatment, alternative power, industrial applications, and analytical testing."
          },
          about: {
            title: "About NERA | NERA Technical Solutions",
            description:
              "Learn about NERA Technical Solutions — our mission, vision, B2B operating model, and specialized technical sourcing capabilities."
          },
          solutions: {
            title: "Solutions | NERA Technical Solutions",
            description:
              "Explore NERA's five core technical solution categories across medical equipment, medical instruments, water treatment, alternative power, and analytical testing."
          },
          industries: {
            title: "Industries Served | NERA Technical Solutions",
            description:
              "Discover how NERA Technical Solutions supports healthcare, manufacturing, water and utilities, energy and petroleum, and infrastructure sectors."
          },
          contact: {
            title: "Contact & RFQ | NERA Technical Solutions",
            description:
              "Contact NERA Technical Solutions for general business inquiries, partnerships, or submit a technical Request for Quotation (RFQ)."
          }
        }
      },
      common: {
        skipToContent: "Skip to main content",
        topBarTagline: "NERA Technical Solutions — A New Era of Technical Solutions",
        nav: {
          home: "Home",
          about: "About NERA",
          solutions: "Solutions",
          industries: "Industries",
          contact: "Contact",
          rfqCta: "Request a Quote",
          menuLabel: "Toggle navigation menu",
          langSwitchLabel: "Language selector"
        },
        breadcrumbHome: "Home",
        learnMore: "Learn More",
        viewAllSolutions: "View All Solutions",
        viewAllIndustries: "Explore All Industries",
        requestQuote: "Request a Quote",
        inquireNow: "Inquire About This Solution",
        contactUs: "Contact Us"
      },
      home: {
        badge: "Specialized B2B Technical Supply",
        headline: "New Era Technical Solutions",
        subheading:
          "Supplying specialized equipment, instrumentation, and engineered solutions across healthcare, water treatment, alternative power, industrial operations, and analytical testing.",
        primaryCta: "Explore Solutions",
        secondaryCta: "Request a Quote",
        panelEyebrow: "Core Business Lines",
        panelTitle: "Four Specialized Domains",
        panelNote: "NERA stands for New Era — structured technical sourcing for institutional and industrial buyers.",
        stripItems: [
          { tag: "01", title: "Institutional Supply", text: "Built for healthcare, utility, and industrial procurement teams." },
          { tag: "02", title: "Technical Alignment", text: "Equipment selection matched to real operational specifications." },
          { tag: "03", title: "Multi-Sector Scope", text: "Four integrated business lines under one accountable partner." },
          { tag: "04", title: "Direct Engagement", text: "Clear communication from initial technical inquiry to delivery." }
        ],
        aboutEyebrow: "About NERA",
        aboutTitle: "Established Technical Expertise Across Critical Sectors",
        aboutLead:
          "NERA Technical Solutions supplies specialized equipment and technical solutions for healthcare, water treatment, alternative power, industrial applications, and analytical testing. We welcome business inquiries and partnerships.",
        aboutBody:
          "We bridge operational requirements with reliable technical equipment, supporting institutional buyers, project operators, and industrial facilities with disciplined sourcing and transparent communication.",
        aboutCta: "Discover Who We Are",
        aboutPillars: [
          { title: "Specification-Driven", text: "Every inquiry starts with application context, technical parameters, and site requirements." },
          { title: "Cross-Industry Focus", text: "Serving healthcare facilities, industrial plants, utilities, laboratories, and energy operations." },
          { title: "Long-Term Partnerships", text: "Open to structured commercial relationships with institutional buyers and approved manufacturers." }
        ],
        solutionsEyebrow: "Business Lines",
        solutionsTitle: "Our Four Core Solution Areas",
        solutionsSubtitle:
          "Structured equipment and solution categories tailored for technical reliability and operational continuity.",
        industriesEyebrow: "Sectors We Serve",
        industriesTitle: "Supporting Critical Industries",
        industriesSubtitle:
          "Targeted technical supply aligned to the operational demands of five foundational sectors.",
        whyEyebrow: "Value Proposition",
        whyTitle: "Why Organizations Work with NERA",
        whySubtitle:
          "A disciplined B2B approach built around technical accuracy, responsiveness, and dependable supply.",
        whyItems: [
          {
            num: "01",
            title: "Focused Technical Portfolio",
            text: "Concentrated expertise across four well-defined equipment domains rather than unfocused general trading."
          },
          {
            num: "02",
            title: "Application-First Sourcing",
            text: "Recommendations aligned with operational conditions, compatibility needs, and site infrastructure."
          },
          {
            num: "03",
            title: "Structured Commercial Process",
            text: "Clear quotations, organized technical documentation, and transparent response timelines for B2B buyers."
          },
          {
            num: "04",
            title: "Partnership Readiness",
            text: "Built to collaborate closely with procurement teams, engineering consultants, and technology providers."
          }
        ],
        ctaEyebrow: "Start a Conversation",
        ctaTitle: "Have a Technical Requirement or Partnership Inquiry?",
        ctaBody:
          "Share your project application, required equipment category, or commercial inquiry with our team for a prompt, structured response.",
        ctaPrimary: "Submit an RFQ",
        ctaSecondary: "Contact Our Team"
      },
      about: {
        eyebrow: "About NERA Technical Solutions",
        title: "A New Era of Technical Supply & Engineering Focus",
        subtitle:
          "NERA — meaning New Era — delivers specialized equipment and technical solutions designed for organizations that rely on operational precision.",
        whoEyebrow: "Who We Are",
        whoTitle: "Built for Institutional & Industrial Reliability",
        whoParagraphs: [
          "NERA Technical Solutions supplies specialized equipment and technical solutions for healthcare, water treatment, alternative power, industrial applications, and analytical testing. We welcome business inquiries and partnerships.",
          "Our work centers on understanding practical operating environments — from clinical spaces and testing laboratories to industrial utilities and backup power systems — so every supplied solution fits its real technical purpose.",
          "We work directly with B2B buyers, institutional procurement units, and project teams to simplify sourcing across complex equipment categories."
        ],
        profileTitle: "Corporate Overview",
        profileRows: [
          { label: "Company Name", value: "NERA Technical Solutions" },
          { label: "Name Meaning", value: "NERA — New Era" },
          { label: "Business Model", value: "B2B Specialized Equipment & Technical Solutions" },
          { label: "Core Solution Lines", value: "4 Technical Categories" },
          { label: "Primary Sectors", value: "Healthcare, Industry, Water, Energy & Infrastructure" }
        ],
        mvEyebrow: "Direction & Purpose",
        mvTitle: "Mission & Vision",
        mission: {
          badge: "Mission",
          title: "Delivering Dependable Technical Solutions",
          text: "To supply organizations with reliable, fit-for-purpose specialized equipment and technical solutions through disciplined sourcing, clear technical alignment, and responsive B2B service."
        },
        vision: {
          badge: "Vision",
          title: "A Trusted Multi-Sector Technical Partner",
          text: "To be recognized as a dependable partner for healthcare, water, power, industrial, and laboratory institutions seeking modern technical solutions and long-term operational value."
        },
        expertiseEyebrow: "How We Work",
        expertiseTitle: "Structured B2B Engagement Process",
        expertiseSubtitle:
          "Every inquiry follows a clear, accountable workflow from technical scoping through delivery coordination.",
        steps: [
          {
            num: "01",
            title: "Requirement Assessment",
            text: "Reviewing operational context, application needs, site constraints, and technical specifications."
          },
          {
            num: "02",
            title: "Solution & Equipment Matching",
            text: "Identifying suitable equipment configurations across our four specialized technical domains."
          },
          {
            num: "03",
            title: "Commercial Proposal & Alignment",
            text: "Providing clear commercial terms, technical documentation, and delivery schedules."
          },
          {
            num: "04",
            title: "Delivery & Ongoing Coordination",
            text: "Coordinating fulfillment and maintaining an open channel for future operational needs."
          }
        ]
      },
      solutions: {
        eyebrow: "Solution Portfolio",
        title: "Specialized Technical Solutions",
        subtitle:
          "Four core business lines organized to support healthcare institutions, industrial plants, utilities, energy operators, and testing laboratories.",
        filterAll: "All Solutions (4)",
        scopeHeading: "Key Focus Areas",
        sectorsHeading: "Typical Applications",
        detailEyebrow: "Solution Details",
        backToSolutions: "Back to All Solutions",
        viewDetails: "View Solution Details",
        overviewHeading: "Technical Overview",
        supportHeading: "Procurement & Technical Alignment",
        supportPoints: [
          "Specification review matched to your operational and site requirements",
          "Structured B2B commercial quotation with clear technical documentation",
          "Direct coordination from inquiry through fulfillment and ongoing supply"
        ],
        sidebarTitle: "Request a Quotation",
        sidebarNote: "Share your technical parameters, application, and delivery location to receive a tailored response.",
        otherSolutionsTitle: "Explore Other Solutions",
        items: [
          {
            id: "medical-equipment",
            icon: "medical-equipment",
            shortTitle: "Medical Equipment & Instruments",
            title: "Medical Equipment, Instruments & Tools",
            summary:
              "Clinical, diagnostic, and hospital equipment alongside precision surgical instruments and essential medical tools.",
            description:
              "We supply specialized medical systems, hand-held clinical instruments, and procedural tools designed for hospitals, clinics, and diagnostic centers requiring dependable clinical performance.",
            scope: [
              "Diagnostic, patient monitoring, and hospital department systems",
              "Precision surgical and procedural instruments",
              "Examination tools, clinical accessories, and laboratory support systems",
              "Technical specification matching for institutional healthcare procurement"
            ],
            sectors: ["Healthcare", "Development & Infrastructure"]
          },
          {
            id: "water-treatment",
            icon: "water-treatment",
            shortTitle: "Water Treatment",
            title: "Water Treatment - Industrial & Other Applications",
            summary:
              "Process water, filtration, and purification systems designed for industrial facilities, utilities, and commercial use.",
            description:
              "Engineered water treatment solutions addressing feed-water preparation, industrial process quality, filtration, and utility-scale purification requirements.",
            scope: [
              "Industrial filtration and reverse osmosis systems",
              "Process water conditioning and dosing equipment",
              "Commercial and utility water purification units",
              "System components, membranes, and monitoring instrumentation"
            ],
            sectors: ["Water & Utilities", "Manufacturing & Industry", "Development & Infrastructure"]
          },
          {
            id: "alternative-power",
            icon: "alternative-power",
            shortTitle: "Alternative Power",
            title: "Alternative Power Solutions",
            summary:
              "Reliable renewable, hybrid, and backup power equipment engineered for continuous operation and energy resilience.",
            description:
              "Technical power solutions helping facilities maintain stable energy availability, optimize energy usage, and support critical loads across commercial and industrial sites.",
            scope: [
              "Solar and hybrid power system equipment",
              "Energy storage, inverters, and power conditioning units",
              "Backup and continuity power solutions for critical facilities",
              "Off-grid and remote-site power configurations"
            ],
            sectors: ["Energy & Petroleum", "Development & Infrastructure", "Healthcare", "Manufacturing & Industry"]
          },
          {
            id: "analytical-testing",
            icon: "analytical-testing",
            shortTitle: "Analytical & Testing",
            title: "Analytical & Testing Equipment - Petroleum & Inorganic Materials",
            summary:
              "Laboratory and field instrumentation for accurate petroleum analysis, inorganic testing, and quality verification.",
            description:
              "Precision analytical instruments supporting quality control laboratories, petroleum testing operations, and inorganic materials characterization.",
            scope: [
              "Petroleum, fuel, and lubricant testing instrumentation",
              "Inorganic materials and chemical analysis equipment",
              "Sample preparation and laboratory measurement devices",
              "Quality control and verification instruments for industrial labs"
            ],
            sectors: ["Energy & Petroleum", "Manufacturing & Industry", "Water & Utilities"]
          }
        ]
      },
      industries: {
        eyebrow: "Industries Served",
        title: "Technical Supply Aligned to Sector Demands",
        subtitle:
          "NERA serves five core sectors where equipment reliability, specification accuracy, and dependable B2B coordination are essential.",
        relatedLabel: "Relevant Solutions",
        ctaLabel: "Discuss a Sector Requirement",
        items: [
          {
            id: "healthcare",
            icon: "healthcare",
            title: "Healthcare",
            summary:
              "Supporting hospitals, clinics, and diagnostic institutions with dependable medical equipment, clinical instruments, and continuous power resilience.",
            challenges: [
              "Consistent clinical availability and operational uptime",
              "Alignment with institutional procurement specifications",
              "Reliable power backup and facility water quality"
            ],
            solutions: ["medical-equipment", "alternative-power"]
          },
          {
            id: "manufacturing",
            icon: "manufacturing",
            title: "Manufacturing & Industry",
            summary:
              "Equipping industrial facilities with process water treatment, energy continuity systems, and analytical quality testing instruments.",
            challenges: [
              "Stable process water quality for production lines",
              "In-house testing for raw materials and output verification",
              "Uninterrupted power for sensitive industrial equipment"
            ],
            solutions: ["water-treatment", "analytical-testing", "alternative-power"]
          },
          {
            id: "water-utilities",
            icon: "water-utilities",
            title: "Water & Utilities",
            summary:
              "Delivering industrial filtration, treatment components, and water-quality analytical tools for municipal, commercial, and facility water operations.",
            challenges: [
              "Consistent treatment output across varied feed-water profiles",
              "Accurate monitoring and laboratory testing of water parameters",
              "Durable equipment built for continuous utility duty"
            ],
            solutions: ["water-treatment", "analytical-testing"]
          },
          {
            id: "energy-petroleum",
            icon: "energy-petroleum",
            title: "Energy & Petroleum",
            summary:
              "Providing specialized analytical testing instrumentation for petroleum products alongside alternative and remote-site power equipment.",
            challenges: [
              "Precision fuel, oil, and inorganic laboratory analysis",
              "Reliable power systems for remote or hybrid field sites",
              "Strict technical conformance in demanding environments"
            ],
            solutions: ["analytical-testing", "alternative-power", "water-treatment"]
          },
          {
            id: "development-infrastructure",
            icon: "development-infrastructure",
            title: "Development & Infrastructure",
            summary:
              "Supporting institutional developments and facility projects with integrated water, alternative power, and healthcare equipment packages.",
            challenges: [
              "Coordinating multi-category equipment across project phases",
              "Clear documentation for contractors and institutional buyers",
              "Scalable systems built for long-term facility operation"
            ],
            solutions: ["water-treatment", "alternative-power", "medical-equipment"]
          }
        ]
      },
      contact: {
        eyebrow: "Contact & Business Inquiries",
        title: "Connect with NERA Technical Solutions",
        subtitle:
          "Send a general business inquiry or submit a structured Request for Quotation (RFQ) with your technical requirements.",
        tabs: {
          inquiry: "General Business Inquiry",
          rfq: "Request for Quotation (RFQ)"
        },
        channelsTitle: "Direct Channels",
        emailLabel: "Business Email",
        phoneLabel: "Phone / WhatsApp",
        phonePending: "To be confirmed shortly",
        whatsappAction: "WhatsApp",
        processTitle: "What Happens Next",
        processItems: [
          "Your inquiry or RFQ is reviewed by our technical coordination team.",
          "If additional specification details are needed, we follow up directly by email.",
          "We provide a structured commercial or technical response."
        ],
        form: {
          name: "Full Name",
          namePlaceholder: "Your full name",
          organization: "Organization / Company",
          organizationPlaceholder: "Company or institution name",
          email: "Business Email",
          emailPlaceholder: "name@company.com",
          phone: "Phone Number (Optional)",
          phonePlaceholder: "+000 00 000 0000",
          inquiryType: "Inquiry Topic",
          inquiryTypeDefault: "Select a topic",
          inquiryGeneral: "General Business Inquiry",
          inquiryPartnership: "Manufacturer / Technology Partnership",
          industry: "Industry / Sector",
          industryDefault: "Select your industry",
          solution: "Requested Equipment / Solution",
          solutionDefault: "Select a solution category",
          application: "Application / Project Use",
          applicationPlaceholder: "e.g., Hospital department, industrial plant water line, QA lab",
          location: "Project / Delivery Location",
          locationPlaceholder: "City, Country",
          attachment: "Specification Attachment (Optional)",
          attachmentHelp: "Accepted: PDF, DOC/DOCX, XLS/XLSX, PNG, JPG — max 10 MB.",
          message: "Message / Technical Details",
          messagePlaceholder: "Share a concise summary of your inquiry, required quantities, or technical specifications.",
          consent:
            "I agree that NERA Technical Solutions may use these details solely to respond to my inquiry or RFQ. Please avoid submitting sensitive personal data.",
          submitInquiry: "Send Business Inquiry",
          submitRfq: "Submit RFQ Request",
          submitting: "Submitting..."
        },
        validation: {
          nameRequired: "Please enter your full name.",
          organizationRequired: "Please enter your organization or company name.",
          emailRequired: "Please enter a valid business email address.",
          inquiryTypeRequired: "Please select an inquiry topic.",
          industryRequired: "Please select an industry.",
          solutionRequired: "Please select a solution category.",
          applicationRequired: "Please briefly describe the application.",
          locationRequired: "Please specify the project or delivery location.",
          messageRequired: "Please enter your message or technical summary.",
          fileInvalidType: "Unsupported file type. Allowed: PDF, Word, Excel, PNG, JPG.",
          fileTooLarge: "File exceeds the 10 MB limit. Please attach a smaller document.",
          consentRequired: "Please confirm the privacy consent before submitting.",
          spamDetected: "Submission could not be verified. Please wait a moment and try again."
        },
        confirmation: {
          title: "Submission Received",
          bodyInquiry:
            "Thank you for contacting NERA Technical Solutions. Your business inquiry has been recorded and our team will respond via email.",
          bodyRfq:
            "Thank you for your Request for Quotation. Your technical scope summary has been recorded and our team will review and respond via email.",
          mailtoHint: "Open Pre-Filled Email",
          reset: "Submit Another Request"
        }
      },
      footer: {
        tagline:
          "Specialized equipment and technical solutions across healthcare, water treatment, alternative power, industrial applications, and analytical testing.",
        companyHeading: "Company",
        solutionsHeading: "Solutions",
        contactHeading: "Contact & Language",
        copyright: "© 2026 NERA Technical Solutions. All rights reserved.",
        privacyLink: "Privacy Notice",
        privacyTitle: "Privacy & Inquiry Data Notice",
        privacyBody: [
          "NERA Technical Solutions collects only the business contact and technical inquiry details you voluntarily submit (such as name, organization, email, topic/RFQ scope, and message).",
          "This information is used solely to review and respond to your commercial inquiry, quotation request, or partnership proposal and is not sold or disclosed to unrelated third parties.",
          "Please avoid submitting sensitive personal, medical, or confidential financial data through web forms. To request removal of prior correspondence, contact us directly via email."
        ],
        closeLabel: "Close"
      }
    },

    ar: {
      code: "ar",
      label: "العربية",
      nativeName: "العربية",
      dir: "rtl",
      seo: {
        logoAlt: "شعار نيرا للحلول التقنية",
        pages: {
          home: {
            title: "نيرا للحلول التقنية | عصر جديد للحلول التقنية",
            description:
              "توفّر نيرا للحلول التقنية المعدات المتخصصة والحلول التقنية للرعاية الصحية ومعالجة المياه والطاقة البديلة والتطبيقات الصناعية ومعدات التحليل والاختبار."
          },
          about: {
            title: "عن نيرا | نيرا للحلول التقنية",
            description:
              "تعرّف على نيرا للحلول التقنية — رسالتنا ورؤيتنا ونموذج عملنا في التوريد التقني المتخصص لقطاع الأعمال."
          },
          solutions: {
            title: "الحلول | نيرا للحلول التقنية",
            description:
              "استكشف مجالات الحلول الخمسة لدى نيرا: المعدات الطبية، الأدوات الطبية، معالجة المياه، الطاقة البديلة، ومعدات التحليل والاختبار."
          },
          industries: {
            title: "القطاعات | نيرا للحلول التقنية",
            description:
              "اكتشف كيف تدعم نيرا للحلول التقنية قطاعات الرعاية الصحية والتصنيع والمياه والمرافق والطاقة والبترول والبنية التحتية."
          },
          contact: {
            title: "تواصل معنا وطلب عرض سعر | نيرا للحلول التقنية",
            description:
              "تواصل مع نيرا للحلول التقنية لاستفسارات الأعمال والشراكات أو قدّم طلب عرض سعر فني (RFQ)."
          }
        }
      },
      common: {
        skipToContent: "الانتقال إلى المحتوى الرئيسي",
        topBarTagline: "نيرا للحلول التقنية — عصر جديد للحلول التقنية",
        nav: {
          home: "الرئيسية",
          about: "عن نيرا",
          solutions: "الحلول",
          industries: "القطاعات",
          contact: "تواصل معنا",
          rfqCta: "اطلب عرض سعر",
          menuLabel: "فتح أو إغلاق قائمة التنقل",
          langSwitchLabel: "اختيار اللغة"
        },
        breadcrumbHome: "الرئيسية",
        learnMore: "اعرف المزيد",
        viewAllSolutions: "عرض جميع الحلول",
        viewAllIndustries: "استكشف جميع القطاعات",
        requestQuote: "اطلب عرض سعر",
        inquireNow: "استفسر عن هذا الحل",
        contactUs: "تواصل معنا"
      },
      home: {
        badge: "توريد وحلول تقنية متخصصة للأعمال",
        headline: "عصر جديد للحلول التقنية",
        subheading:
          "نوفّر المعدات المتخصصة وأجهزة القياس والحلول الهندسية لقطاعات الرعاية الصحية ومعالجة المياه والطاقة البديلة والعمليات الصناعية والتحليل والاختبار.",
        primaryCta: "استكشف الحلول",
        secondaryCta: "اطلب عرض سعر",
        panelEyebrow: "مجالات العمل الأساسية",
        panelTitle: "أربعة مجالات تقنية متخصصة",
        panelNote: "تعني NERA «عصر جديد» — توريد تقني منظّم للمؤسسات والمنشآت الصناعية.",
        stripItems: [
          { tag: "01", title: "توريد مؤسسي", text: "مصمّم لتلبية احتياجات فرق المشتريات الطبية والصناعية والمرافق." },
          { tag: "02", title: "مواءمة فنية دقيقة", text: "اختيار المعدات بما يتوافق مع المواصفات التشغيلية الفعلية." },
          { tag: "03", title: "نطاق متعدد القطاعات", text: "أربعة خطوط أعمال متكاملة عبر شريك واحد موثوق." },
          { tag: "04", title: "تواصل مباشر", text: "متابعة واضحة ومنظمة من الاستفسار الفني وحتى التوريد." }
        ],
        aboutEyebrow: "عن نيرا",
        aboutTitle: "خبرة تقنية راسخة لخدمة القطاعات الحيوية",
        aboutLead:
          "توفّر نيرا للحلول التقنية المعدات المتخصصة والحلول التقنية للرعاية الصحية ومعالجة المياه والطاقة البديلة والتطبيقات الصناعية ومعدات التحليل والاختبار. نرحب باستفسارات الأعمال والشراكات.",
        aboutBody:
          "نربط المتطلبات التشغيلية الفعلية بالمعدات التقنية الموثوقة، وندعم الجهات المؤسسية والمنشآت الصناعية والمختبرات بتوريد منضبط وتواصل واضح وشفاف.",
        aboutCta: "تعرّف على من نحن",
        aboutPillars: [
          { title: "توريد مبني على المواصفات", text: "يبدأ كل طلب بفهم بيئة التطبيق والمعايير الفنية ومتطلبات الموقع." },
          { title: "تغطية لقطاعات متعددة", text: "نخدم المنشآت الصحية والمصانع والمرافق والمختبرات وقطاع الطاقة." },
          { title: "شراكات طويلة الأمد", text: "نرحب بالعلاقات التجارية المستدامة مع المؤسسات والشركات المصنّعة." }
        ],
        solutionsEyebrow: "مجالات العمل",
        solutionsTitle: "مجالات الحلول الأربعة لدينا",
        solutionsSubtitle:
          "فئات معدات وحلول تقنية منظمة لضمان الموثوقية التشغيلية واستمرارية الأداء.",
        industriesEyebrow: "القطاعات التي نخدمها",
        industriesTitle: "دعم القطاعات الحيوية والبنية التشغيلية",
        industriesSubtitle:
          "توريد تقني موجّه يواكب المتطلبات العملية لخمسة قطاعات أساسية.",
        whyEyebrow: "القيمة المضافة",
        whyTitle: "لماذا تتعامل المؤسسات مع نيرا",
        whySubtitle:
          "نهج أعمال منضبط يرتكز على الدقة الفنية وسرعة الاستجابة وموثوقية التوريد.",
        whyItems: [
          {
            num: "01",
            title: "محفظة تقنية مركّزة",
            text: "تخصص واضح في أربعة مجالات تقنية محددة بدلاً من التوريد العام غير المتخصص."
          },
          {
            num: "02",
            title: "اختيار يبدأ من التطبيق",
            text: "توصيات تتوافق مع ظروف التشغيل الفعلية ومتطلبات التكامل والبنية التحتية."
          },
          {
            num: "03",
            title: "إجراءات تجارية منظمة",
            text: "عروض أسعار واضحة ووثائق فنية مرتبة وجداول زمنية شفافة لفرق المشتريات."
          },
          {
            num: "04",
            title: "جاهزية للشراكات",
            text: "تعاون مباشر مع إدارات المشتريات والاستشاريين الهندسيين ومزوّدي التكنولوجيا."
          }
        ],
        ctaEyebrow: "ابدأ التواصل",
        ctaTitle: "هل لديك متطلب فني أو رغبة في الشراكة؟",
        ctaBody:
          "شاركنا تفاصيل التطبيق أو فئة المعدات المطلوبة أو استفسارك التجاري ليقوم فريقنا بالرد بشكل منظّم وسريع.",
        ctaPrimary: "قدّم طلب عرض سعر",
        ctaSecondary: "تواصل مع فريقنا"
      },
      about: {
        eyebrow: "عن نيرا للحلول التقنية",
        title: "عصر جديد في التوريد التقني والتركيز الهندسي",
        subtitle:
          "نيرا — وتعني «عصر جديد» — تقدّم معدات متخصصة وحلولاً تقنية للمؤسسات التي تعتمد على الدقة والموثوقية التشغيلية.",
        whoEyebrow: "من نحن",
        whoTitle: "موثوقية مصممة لقطاع المؤسسات والصناعة",
        whoParagraphs: [
          "توفّر نيرا للحلول التقنية المعدات المتخصصة والحلول التقنية للرعاية الصحية ومعالجة المياه والطاقة البديلة والتطبيقات الصناعية ومعدات التحليل والاختبار. نرحب باستفسارات الأعمال والشراكات.",
          "يرتكز عملنا على فهم بيئات التشغيل الفعلية — من الأقسام السريرية ومختبرات التحليل إلى مرافق معالجة المياه وأنظمة الطاقة الاحتياطية — لضمان ملاءمة كل حل لمتطلباته العملية.",
          "نتعاون مباشرة مع إدارات المشتريات والجهات المؤسسية وفرق المشاريع لتبسيط عمليات التوريد في الفئات التقنية المتخصصة."
        ],
        profileTitle: "نبذة مؤسسية",
        profileRows: [
          { label: "اسم الشركة", value: "نيرا للحلول التقنية (NERA Technical Solutions)" },
          { label: "معنى الاسم", value: "NERA — عصر جديد (New Era)" },
          { label: "نموذج العمل", value: "توريد معدات متخصصة وحلول تقنية للأعمال (B2B)" },
          { label: "مجالات الحلول", value: "4 فئات تقنية رئيسية" },
          { label: "القطاعات الأساسية", value: "الرعاية الصحية، الصناعة، المياه، الطاقة والبنية التحتية" }
        ],
        mvEyebrow: "التوجه والهدف",
        mvTitle: "الرسالة والرؤية",
        mission: {
          badge: "الرسالة",
          title: "تقديم حلول تقنية موثوقة",
          text: "تزويد المؤسسات بمعدات متخصصة وحلول تقنية موثوقة ومناسبة للتطبيق عبر توريد منضبط ومواءمة فنية دقيقة وخدمة أعمال سريعة الاستجابة."
        },
        vision: {
          badge: "الرؤية",
          title: "شريك تقني موثوق متعدد القطاعات",
          text: "أن نكون شريكاً يعتمد عليه في قطاعات الرعاية الصحية والمياه والطاقة والصناعة والمختبرات للحلول التقنية الحديثة والقيمة التشغيلية المستدامة."
        },
        expertiseEyebrow: "منهجية العمل",
        expertiseTitle: "مسار عمل منظّم لطلبات الأعمال",
        expertiseSubtitle:
          "يتبع كل استفسار مساراً واضحاً ومسؤولاً بدءاً من دراسة المتطلبات وحتى تنسيق التوريد.",
        steps: [
          {
            num: "01",
            title: "تقييم المتطلبات",
            text: "مراجعة سياق التشغيل ومتطلبات التطبيق وقيود الموقع والمواصفات الفنية."
          },
          {
            num: "02",
            title: "مواءمة الحلول والمعدات",
            text: "تحديد تكوينات المعدات المناسبة ضمن مجالاتنا التقنية الأربعة المتخصصة."
          },
          {
            num: "03",
            title: "العرض التجاري والمواءمة",
            text: "تقديم شروط تجارية واضحة ووثائق فنية وجداول تسليم محددة."
          },
          {
            num: "04",
            title: "التوريد والتنسيق المستمر",
            text: "متابعة التنفيذ والحفاظ على قناة تواصل مباشرة للاحتياجات التشغيلية المستقبلية."
          }
        ]
      },
      solutions: {
        eyebrow: "محفظة الحلول",
        title: "الحلول التقنية المتخصصة",
        subtitle:
          "أربعة مجالات عمل أساسية لخدمة المنشآت الصحية والمصانع والمرافق وقطاع الطاقة ومختبرات التحليل والاختبار.",
        filterAll: "جميع الحلول (4)",
        scopeHeading: "نطاق التركيز الرئيسي",
        sectorsHeading: "القطاعات المرتبطة",
        detailEyebrow: "تفاصيل الحل التقني",
        backToSolutions: "العودة إلى جميع الحلول",
        viewDetails: "عرض تفاصيل الحل",
        overviewHeading: "نظرة فنية شاملة",
        supportHeading: "المواءمة الفنية وإجراءات التوريد",
        supportPoints: [
          "مراجعة المواصفات الفنية بما يتوافق مع متطلبات التشغيل والموقع",
          "عرض تجاري منظم للأعمال مع توثيق فني واضح ومرتب",
          "تنسيق مباشر منذ الاستفسار الأول وحتى التسليم والمتابعة المستمرة"
        ],
        sidebarTitle: "اطلب عرض سعر لهذا الحل",
        sidebarNote: "شاركنا المعايير الفنية والتطبيق وموقع التسليم للحصول على رد مخصص وسريع.",
        otherSolutionsTitle: "استكشف حلولاً أخرى",
        items: [
          {
            id: "medical-equipment",
            icon: "medical-equipment",
            shortTitle: "المعدات والأدوات الطبية",
            title: "المعدات والأدوات والمستلزمات الطبية",
            summary:
              "أنظمة ومعدات سريرية وتشخيصية متخصصة إلى جانب الأدوات الجراحية الدقيقة والمستلزمات الطبية الأساسية.",
            description:
              "نوفّر الأنظمة الطبية المتخصصة والأدوات السريرية والجراحية الدقيقة للمستشفيات والعيادات ومراكز التشخيص التي تتطلب أداءً سريرياً موثوقاً وتوثيقاً فنياً منظماً.",
            scope: [
              "أنظمة التشخيص ومراقبة المرضى وأقسام المستشفيات",
              "الأدوات الجراحية والإجرائية الدقيقة",
              "أدوات الفحص والمستلزمات السريرية والأنظمة المخبرية المساندة",
              "مواءمة المواصفات الفنية لمشتريات القطاع الصحي المؤسسي"
            ],
            sectors: ["الرعاية الصحية", "التطوير والبنية التحتية"]
          },
          {
            id: "water-treatment",
            icon: "water-treatment",
            shortTitle: "معالجة المياه",
            title: "معالجة المياه — التطبيقات الصناعية والأخرى",
            summary:
              "أنظمة تنقية وترشيح ومعالجة المياه للمنشآت الصناعية والمرافق والتطبيقات التشغيلية المتنوعة.",
            description:
              "حلول معالجة مياه مصممة لتحضير مياه العمليات الصناعية والترشيح والتنقية لمرافق الإنتاج والمنشآت التجارية والمرافق.",
            scope: [
              "أنظمة الترشيح الصناعي والتناضح العكسي",
              "معدات معالجة وتهيئة مياه العمليات والجرعات الكيميائية",
              "وحدات تنقية المياه للمنشآت التجارية والمرافق",
              "مكونات الأنظمة والأغشية وأجهزة مراقبة الجودة"
            ],
            sectors: ["المياه والمرافق", "التصنيع والصناعة", "التطوير والبنية التحتية"]
          },
          {
            id: "alternative-power",
            icon: "alternative-power",
            shortTitle: "الطاقة البديلة",
            title: "حلول الطاقة البديلة",
            summary:
              "معدات طاقة متجددة وهجينة واحتياطية موثوقة لضمان استمرارية التشغيل وكفاءة الطاقة.",
            description:
              "حلول طاقة تقنية تساعد المنشآت على استقرار إمدادات الكهرباء وتحسين كفاءة الاستهلاك وحماية الأحمال الحرجة في المواقع الصناعية والتجارية.",
            scope: [
              "معدات أنظمة الطاقة الشمسية والهجينة",
              "وحدات تخزين الطاقة والمحوّلات وتنظيم القدرة",
              "حلول الطاقة الاحتياطية واستمرارية التشغيل للمرافق الحيوية",
              "تكوينات الطاقة للمواقع البعيدة وخارج الشبكة"
            ],
            sectors: ["الطاقة والبترول", "التطوير والبنية التحتية", "الرعاية الصحية", "التصنيع والصناعة"]
          },
          {
            id: "analytical-testing",
            icon: "analytical-testing",
            shortTitle: "التحليل والاختبار",
            title: "معدات التحليل والاختبار — البترول والمواد غير العضوية",
            summary:
              "أجهزة تحليل واختبار مخبرية وميدانية دقيقة لمنتجات البترول والمواد غير العضوية وضبط الجودة.",
            description:
              "أجهزة تحليل دقيقة تدعم مختبرات ضبط الجودة وعمليات اختبار المنتجات البترولية وتحليل المواد غير العضوية بكفاءة عالية.",
            scope: [
              "أجهزة اختبار البترول والوقود وزيوت التشحيم",
              "معدات تحليل المواد غير العضوية والاختبارات الكيميائية",
              "أجهزة تحضير العينات والقياس المخبري الدقيق",
              "أدوات ضبط الجودة والتحقق للمختبرات الصناعية"
            ],
            sectors: ["الطاقة والبترول", "التصنيع والصناعة", "المياه والمرافق"]
          }
        ]
      },
      industries: {
        eyebrow: "القطاعات التي نخدمها",
        title: "توريد تقني يواكب متطلبات كل قطاع",
        subtitle:
          "تخدم نيرا خمسة قطاعات رئيسية تتطلب موثوقية المعدات ودقة المواصفات والتنسيق المؤسسي المسؤول.",
        relatedLabel: "الحلول المرتبطة",
        ctaLabel: "ناقش متطلبات قطاعك",
        items: [
          {
            id: "healthcare",
            icon: "healthcare",
            title: "الرعاية الصحية",
            summary:
              "دعم المستشفيات والعيادات ومراكز التشخيص بالمعدات الطبية والأدوات السريرية وحلول استمرارية الطاقة.",
            challenges: [
              "جاهزية سريرية مستمرة واستقرار تشغيلي",
              "التوافق مع مواصفات المشتريات المؤسسية",
              "استمرارية الطاقة وجودة المياه داخل المنشأة"
            ],
            solutions: ["medical-equipment", "alternative-power"]
          },
          {
            id: "manufacturing",
            icon: "manufacturing",
            title: "التصنيع والصناعة",
            summary:
              "تجهيز المصانع بأنظمة معالجة مياه العمليات وحلول الطاقة البديلة وأجهزة التحليل والاختبار لضبط الجودة.",
            challenges: [
              "ثبات جودة المياه المستخدمة في خطوط الإنتاج",
              "إجراء اختبارات دقيقة للمواد الخام والمنتجات",
              "تأمين طاقة مستقرة للمعدات الصناعية الحساسة"
            ],
            solutions: ["water-treatment", "analytical-testing", "alternative-power"]
          },
          {
            id: "water-utilities",
            icon: "water-utilities",
            title: "المياه والمرافق",
            summary:
              "توريد أنظمة الترشيح والمعالجة الصناعية وأجهزة التحليل المخبري لعمليات المياه والمرافق.",
            challenges: [
              "ثبات كفاءة المعالجة مع اختلاف خصائص المياه",
              "دقة القياس والتحليل المخبري لمعايير جودة المياه",
              "اعتمادية المعدات للعمل المستمر في المرافق"
            ],
            solutions: ["water-treatment", "analytical-testing"]
          },
          {
            id: "energy-petroleum",
            icon: "energy-petroleum",
            title: "الطاقة والبترول",
            summary:
              "توفير أجهزة التحليل والاختبار المتخصصة للمنتجات البترولية إلى جانب حلول الطاقة البديلة للمواقع الميدانية.",
            challenges: [
              "دقة تحاليل الوقود والزيوت والمواد غير العضوية",
              "أنظمة طاقة موثوقة للمواقع البعيدة والهجينة",
              "التزام صارم بالمواصفات الفنية في بيئات العمل الصعبة"
            ],
            solutions: ["analytical-testing", "alternative-power", "water-treatment"]
          },
          {
            id: "development-infrastructure",
            icon: "development-infrastructure",
            title: "التطوير والبنية التحتية",
            summary:
              "دعم مشاريع المرافق والإنشاءات المؤسسية بحزم متكاملة تشمل معالجة المياه والطاقة البديلة والتجهيزات الطبية.",
            challenges: [
              "تنسيق توريد فئات متعددة عبر مراحل المشروع",
              "توثيق فني واضح للمقاولين والجهات المالكة",
              "أنظمة قابلة للتوسع ومصممة للتشغيل طويل الأمد"
            ],
            solutions: ["water-treatment", "alternative-power", "medical-equipment"]
          }
        ]
      },
      contact: {
        eyebrow: "التواصل وطلبات عروض الأسعار",
        title: "تواصل مع نيرا للحلول التقنية",
        subtitle:
          "أرسل استفسار أعمال عام أو قدّم طلب عرض سعر فني منظّم (RFQ) مع تفاصيل تطبيقك ومتطلباتك.",
        tabs: {
          inquiry: "استفسار أعمال عام",
          rfq: "طلب عرض سعر فني (RFQ)"
        },
        channelsTitle: "قنوات التواصل المباشر",
        emailLabel: "البريد الإلكتروني للأعمال",
        phoneLabel: "الهاتف / واتساب",
        phonePending: "سيتم الإعلان عنه قريباً",
        whatsappAction: "واتساب",
        processTitle: "الخطوات التالية",
        processItems: [
          "يراجع فريق التنسيق الفني استفسارك أو طلب عرض السعر.",
          "في حال الحاجة لتفاصيل فنية إضافية نتواصل معك مباشرة عبر البريد الإلكتروني.",
          "نقدّم رداً تجارياً أو فنياً منظماً وواضحاً."
        ],
        form: {
          name: "الاسم الكامل",
          namePlaceholder: "الاسم الكامل",
          organization: "الشركة أو المؤسسة",
          organizationPlaceholder: "اسم الشركة أو الجهة",
          email: "البريد الإلكتروني للعمل",
          emailPlaceholder: "name@company.com",
          phone: "رقم الهاتف (اختياري)",
          phonePlaceholder: "+000 00 000 0000",
          inquiryType: "موضوع الاستفسار",
          inquiryTypeDefault: "اختر موضوع الاستفسار",
          inquiryGeneral: "استفسار أعمال عام",
          inquiryPartnership: "شراكة مع مصنّعين أو مزوّدي تقنية",
          industry: "القطاع",
          industryDefault: "اختر القطاع",
          solution: "المعدات / الحل المطلوب",
          solutionDefault: "اختر مجال الحل",
          application: "التطبيق أو الاستخدام",
          applicationPlaceholder: "مثال: قسم مستشفى، خط معالجة مياه صناعي، مختبر ضبط جودة",
          location: "موقع المشروع أو التسليم",
          locationPlaceholder: "المدينة، الدولة",
          attachment: "ملف المواصفات (اختياري)",
          attachmentHelp: "الملفات المدعومة: PDF, DOC/DOCX, XLS/XLSX, PNG, JPG — بحد أقصى 10 ميجابايت.",
          message: "الرسالة / التفاصيل الفنية",
          messagePlaceholder: "اذكر ملخصاً واضحاً لاستفسارك أو الكميات المطلوبة أو المواصفات الفنية.",
          consent:
            "أوافق على استخدام نيرا للحلول التقنية لهذه البيانات فقط للرد على استفساري أو طلب عرض السعر. يُرجى تجنب إرسال بيانات شخصية حساسة.",
          submitInquiry: "إرسال استفسار الأعمال",
          submitRfq: "إرسال طلب عرض السعر",
          submitting: "جارٍ الإرسال..."
        },
        validation: {
          nameRequired: "يُرجى إدخال الاسم الكامل.",
          organizationRequired: "يُرجى إدخال اسم الشركة أو المؤسسة.",
          emailRequired: "يُرجى إدخال بريد إلكتروني صحيح للعمل.",
          inquiryTypeRequired: "يُرجى اختيار موضوع الاستفسار.",
          industryRequired: "يُرجى اختيار القطاع.",
          solutionRequired: "يُرجى اختيار مجال الحل المطلوب.",
          applicationRequired: "يُرجى وصف التطبيق أو الاستخدام بإيجاز.",
          locationRequired: "يُرجى تحديد موقع المشروع أو التسليم.",
          messageRequired: "يُرجى كتابة الرسالة أو الملخص الفني.",
          fileInvalidType: "نوع الملف غير مدعوم. الأنواع المسموحة: PDF, Word, Excel, PNG, JPG.",
          fileTooLarge: "حجم الملف يتجاوز الحد المسموح (10 ميجابايت).",
          consentRequired: "يُرجى تأكيد الموافقة على إشعار الخصوصية قبل الإرسال.",
          spamDetected: "تعذّر التحقق من الإرسال. يُرجى الانتظار لحظة والمحاولة مجدداً."
        },
        confirmation: {
          title: "تم استلام طلبك بنجاح",
          bodyInquiry:
            "شكراً لتواصلك مع نيرا للحلول التقنية. تم تسجيل استفسارك وسيتواصل معك فريقنا عبر البريد الإلكتروني.",
          bodyRfq:
            "شكراً لتقديم طلب عرض السعر. تم تسجيل ملخص متطلباتك الفنية وسيتواصل معك فريقنا بعد المراجعة عبر البريد الإلكتروني.",
          mailtoHint: "فتح رسالة بريد جاهزة",
          reset: "إرسال طلب آخر"
        }
      },
      footer: {
        tagline:
          "معدات متخصصة وحلول تقنية لقطاعات الرعاية الصحية ومعالجة المياه والطاقة البديلة والتطبيقات الصناعية ومعدات التحليل والاختبار.",
        companyHeading: "الشركة",
        solutionsHeading: "الحلول",
        contactHeading: "التواصل واللغة",
        copyright: "© 2026 نيرا للحلول التقنية (NERA Technical Solutions). جميع الحقوق محفوظة.",
        privacyLink: "إشعار الخصوصية",
        privacyTitle: "إشعار الخصوصية وبيانات الاستفسارات",
        privacyBody: [
          "تجمع نيرا للحلول التقنية فقط بيانات التواصل المهنية وتفاصيل الاستفسار التي تقدّمها طوعاً (الاسم، المؤسسة، البريد الإلكتروني، موضوع الاستفسار أو نطاق عرض السعر، والرسالة).",
          "تُستخدم هذه المعلومات حصراً لمراجعة استفسارك التجاري أو طلب عرض السعر أو مقترح الشراكة والرد عليه، ولا تُباع أو تُشارك مع أطراف خارجية غير ذات صلة.",
          "يُرجى عدم إدراج بيانات شخصية حساسة أو طبية أو مالية سرية عبر النماذج. لطلب حذف مراسلة سابقة، تواصل معنا مباشرة عبر البريد الإلكتروني."
        ],
        closeLabel: "إغلاق"
      }
    }
  }
};

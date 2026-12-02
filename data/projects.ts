
export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  category: "Full Stack" | "Frontend" | "Mobile" | "Backend";
  links: {
    live?: string;
    github?: string;
  };
  features: string[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    other?: string[];
  };
  roles: string[];
  images: {
    main: string;
    gallery: string[];
  };
}

const allProjects: Project[] = [
  {
    id: "ninja-park",
    title: "Ninja Inflatable Park – Booking & Management Platform",
    shortDescription: "Production booking and management platform for Bengaluru's Ninja Inflatable Park — session & party bookings, digital waivers, Razorpay payments, QR tickets, availability management, a custom CMS, and admin workflows, deployed on Azure.",
    category: "Full Stack",
    links: {
      live: "https://www.ninjainflatablepark.com/",
    },
    tags: ["Django", "DRF", "Next.js", "PostgreSQL", "Azure", "Razorpay"],
    fullDescription: `Ninja Inflatable Park is a large indoor adventure park in Bengaluru. This production-grade, full-stack platform is the operational backbone of the business — unifying the public booking website with the internal tools staff use every day.

The platform digitises the entire customer journey — from session booking and waiver signing to payment, ticketing, and on-site check-in — replacing manual paperwork with a streamlined workflow that cuts queue times and administrative overhead.

---

**🎟️ Customer-Facing Platform**
• **Session Booking Engine:** Capacity-aware time-slot allocation with automated pricing based on guest counts, ages, and peak hours.
• **Party Booking Flow:** Dedicated party/package reservations with deposits, headcounts, and add-ons.
• **Digital Waiver System:** Legally compliant waivers with group signing, age validation, and a kiosk mode for on-site tablets.
• **Payments & Ticketing:** Razorpay checkout with server-side webhook verification, followed by QR-coded tickets and PDF confirmations.

**⚙️ Admin Operations Portal**
• **Live Operations Dashboard:** Real-time visibility into bookings, revenue, and facility capacity with charts and analytics.
• **Check-in & Waiver Verification:** Staff can check guests in, verify waivers, and manage refunds instantly.
• **Availability & Booking Blocks:** Block slots for private events or maintenance without touching the database.
• **Custom CMS:** Non-technical managers update pricing, attractions, safety guidelines, banners, and FAQs without developer involvement.

---

**🔧 Engineering Highlights**
• **Monorepo Architecture:** Turborepo workspace with a Next.js frontend, Django backend, and shared UI/type packages (TypeScript + Zod schemas).
• **API Layer:** Django REST Framework with JWT authentication (Simple JWT), role-based permissions, and OpenAPI/Swagger documentation.
• **Pluggable Payment Gateway:** A gateway factory abstraction with Razorpay as the production provider, making it straightforward to add more providers.
• **Cloud Deployment:** Hosted on Microsoft Azure with PostgreSQL in production, sized for peak-season and weekend traffic.`,
    features: [
      "Capacity-Aware Session Booking Engine with Dynamic Pricing",
      "Party & Package Booking Flow with Deposits",
      "Digital Waiver System with Group Signing & Kiosk Mode",
      "Razorpay Payments with Webhook Verification",
      "QR-Coded Tickets & PDF Booking Confirmations",
      "Real-time Admin Dashboard for Operations & Revenue",
      "Custom CMS for Pricing, Attractions & Marketing Content",
      "Role-Based Access Control (Admin, Manager, Staff, Customer)",
      "Booking Blocks & Availability Management",
      "OpenAPI/Swagger-Documented REST API"
    ],
    techStack: {
      frontend: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "Recharts"],
      backend: ["Python", "Django", "Django REST Framework", "Simple JWT"],
      database: ["PostgreSQL"],
      other: ["Microsoft Azure", "Razorpay", "Turborepo", "ReportLab (PDF)", "OpenAPI / Swagger"]
    },
    roles: ["Full Stack Developer", "Backend Architect", "Payment Integration", "Deployment Engineer"],
    images: {
      main: "/images/gallery/Screenshot 2026-02-05 193653.png",
      gallery: [
        "/images/gallery/Screenshot 2026-02-05 193736.png",
        "/images/gallery/Screenshot 2026-02-05 193753.png",
        "/images/gallery/Screenshot 2026-02-05 193818.png",
        "/images/gallery/Screenshot 2026-02-05 193903.png",
        "/images/gallery/Screenshot 2026-02-05 193915.png",
        "/images/gallery/Screenshot 2026-02-05 194015.png",
        "/images/gallery/Screenshot 2026-02-05 194035.png",
        "/images/gallery/Screenshot 2026-02-06 031734.png",
        "/images/gallery/Screenshot 2026-02-06 031744.png",
        "/images/gallery/Screenshot 2026-02-06 031819.png",
        "/images/gallery/Screenshot 2026-02-06 031838.png"
      ]
    }
  },
  {
    id: "spin-pin",
    title: "SpinPin – Entertainment Venue Platform",
    shortDescription: "Full-stack booking & management platform for SpinPin Leicester — the city's ultimate entertainment venue for roller skating, ten-pin bowling & arcade games. Features a 6-step booking wizard, party reservation flow, digital waivers, SumUp payments, admin CMS, and Azure deployment.",
    category: "Full Stack",
    links: {
      live: "https://www.spinpin.uk/",
    },
    tags: ["Next.js", "Django", "Azure", "SumUp", "TypeScript"],
    fullDescription: `SpinPin is Leicester's ultimate entertainment venue — roller skating, ten-pin bowling, and arcade games under one roof in Leicester City Centre. The platform is a production-grade, full-stack web application managing every touchpoint of the customer journey, from first visit to in-venue check-in, across two distinct surfaces: a public-facing booking website and an internal admin management portal.

The system replaced a fragmented, manual booking process with a seamless, conversion-optimised digital experience capable of handling peak-season traffic, birthday parties, group bookings, and full GDPR/waiver compliance.

---

**🌐 Surface 1: Public Website & Booking Platform**

**Homepage & Marketing:**
A vibrant, venue-branded homepage hero ("Welcome to Spin Pin") with three immediate CTAs — Book Tickets Now, Sign Waiver, and View Attractions — alongside a live location pin linking to Google Maps directions. A PWA install banner ("Install SpinPin App — Book faster & get exclusive offers!") surfaces on mobile, driving app engagement. The nav covers all key commercial pages: Home, Attractions, Parties, Pricing, Guidelines, Contact.

**Attractions Page:**
A dedicated 3-activity showcase (Roller Skating, Ten-Pin Bowling, Arcade) with a live, day-by-day opening hours bar displaying real-time open/closed status — including smart Leicester City Council bank holiday detection. Hours: Mon CLOSED · Tue–Fri 12:00–22:00 · Sat 12:00–23:00 · Sun 12:00–22:00. Each activity links directly into the booking flow.

**6-Step Session Booking Wizard:**
The core booking engine walks customers through a structured, linear flow:
• **Step 1 – Activity Selection:** Choose between Roller Skating (Leicester's First Skating Rink, 90-min sessions, skate hire £2.95, from £9.95/person) and Ten-Pin Bowling (per-game pricing, automatic scoring, food & drinks at lane, from £9.95/person).
• **Step 2 – Date & Time:** A smart calendar rendering available/unavailable dates based on real-time capacity, operating hours, and closure logic (bank holidays, private hires).
• **Step 3 – Guests:** Guest count selection with per-head pricing calculation and group discount application.
• **Step 4 – Details:** Customer contact information collection (name, email, phone).
• **Step 5 – Waiver:** Inline digital waiver signing — GDPR-compliant, legally binding, with audit trail storage per booking.
• **Step 6 – Summary & Payment:** Full booking summary with SumUp payment processing, VAT-inclusive pricing, and instant confirmation email via Azure Communication Services.

**5-Step Party Booking Flow:**
A dedicated party reservation wizard for birthday and group party packages:
• **Step 1 – Details:** Party information (name, email, phone, birthday child's name & age, party date).
• **Step 2 – Sign In:** Account authentication for returning customers.
• **Step 3 – Participants:** Guest headcount for the party group.
• **Step 4 – Payment:** Deposit payment (50% upfront — e.g. Base Package £250.00, deposit £125.00 due now, balance on the day). Includes: 60-minute skating, dedicated party room for 1 hour.
• **Step 5 – Confirm:** Booking confirmation with automated email receipt.

**My Account Portal:**
Registered users access a personal account dashboard to view booking history, manage upcoming reservations, and track waiver status.

---

**⚙️ Surface 2: Admin Management Portal**
A comprehensive, production-grade internal command centre — "Spin Pin Admin — Management Portal" — with 18+ dedicated module pages organised across 7 functional groups, accessed by role-authenticated admin users.

**📊 Overview Group:**
• **Dashboard:** Real-time venue operations snapshot — live booking counts, today's session capacity, revenue figures, and recent activity feed.
• **Website Content (CMS Dashboard):** A full content management system managing 7 live SEO-active pages (Home: "Spin Pin – Leicester's Premier Entertainment Venue", About, Attractions, Pricing, Party Packages, Contact, Safety Guidelines — all with ACTIVE status indicators and their URL slugs). Also manages 4 Content Collections: Banners (homepage hero sliders), Logos (site branding), FAQs (Q&A page content), and Social Links (social media profiles) — all editable by non-technical staff without developer involvement.
• **Contact Messages:** Inbox for all customer enquiries submitted via the public contact form, with read/unread tracking.

**📅 Booking Management Group (8 sub-modules):**
• **All Bookings:** A unified view of every booking across all activity types, searchable and filterable by date, status, activity, and customer.
• **Calendar:** A full visual calendar interface showing session capacity utilisation, party reservations, and booking blocks across all time slots.
• **Session Bookings — 🛼 Skating Bookings:** Filtered view of all roller skating session bookings with check-in management, capacity status, and booking details.
• **Session Bookings — 🎳 Bowling Bookings:** Dedicated bowling lane booking management with lane assignment and group size tracking.
• **Manual Session Booking:** Staff-side booking creation tool — allowing admin users to book sessions on behalf of walk-in customers or phone enquiries without going through the public flow.
• **Session Booking History:** Full historical audit log of all past session bookings with status, payment, and waiver completion records.
• **Party Bookings:** Management of all party reservations with deposit status, headcount, package selection, and upcoming party calendar view.
• **Manual Party Booking:** Admin-initiated party reservation creation for phone or in-person enquiries.
• **Party Booking History:** Complete historical record of all past party bookings with financial reconciliation data.

**💳 Payments:** Full payment transaction ledger — all SumUp transactions with status (PENDING, CONFIRMED, REFUNDED), amounts, booking references, and webhook confirmation timestamps. Revenue summary with period filtering.

**📨 Invitation Templates:** Manage reusable email invitation templates for party packages — customisable with dynamic fields (child's name, date, venue details) for automated guest invitation sending.

**🚫 Booking Blocks:** Admin tool to block out time slots from public booking availability — for private hires, maintenance windows, or capacity holds — preventing overbooking without touching the database directly.

**👥 Customers:** Full customer registry with booking history, waiver status, account details, and contact information per user.

**📋 Waivers & Entries Group:**
• **Waiver Submissions:** Database of all digitally signed waivers with timestamp, booking reference, IP address, and signer details — audit-ready for venue compliance and legal review.
• **Free Entry Submissions:** Management of complimentary entry vouchers and free pass submissions, with redemption tracking.

**🎟️ Promotions Group:**
• **Vouchers:** Create, manage, and track discount vouchers and promotional codes — with usage limits, expiry dates, and redemption analytics.

**📣 Marketing Group:**
• **Campaigns:** Build and send targeted email marketing campaigns to customer segments — promoting new sessions, seasonal offers, and party packages.
• **Templates:** Reusable email template library for marketing campaigns and transactional messages, built with dynamic content blocks.

**⚙️ System Group:**
• **Settings:** Global platform configuration — venue details, operating hours, payment gateway keys, email service configuration, and feature flags.
• **Admin Users:** User management for the admin portal itself — create, edit, and deactivate admin accounts with role assignment (Admin, Manager, Staff).

**Multi-Venue Architecture:** The admin sidebar also surfaces external venue links (Go Kids Go, Go Kids Play, Spin Pin) — indicating the platform is architected to support multi-venue operations under a unified admin system.

---

**📱 Surface 3: Mobile Application**
A dedicated SpinPin mobile app surfaced via a PWA install prompt ("Install SpinPin App — Book faster & get exclusive offers!") on the public website. The app delivers the full booking experience optimised for mobile — activity selection, calendar booking, party reservations, digital waiver signing, and account management — all from a native app-like interface without requiring App Store distribution.

---

**🔧 Engineering Highlights:**
• **Smart Calendar Engine:** Custom-built calendar logic integrating Leicester City Council bank holiday data (2025–2027) to accurately mark closures, preventing invalid bookings automatically.
• **SumUp Webhook Pipeline:** Real-time payment status synchronisation via SumUp webhooks — booking status transitions from PENDING → CONFIRMED only on successful payment confirmation, preventing ghost bookings.
• **Azure Infrastructure:** Full production deployment on Azure App Service with Blob Storage for media assets, GitHub Actions CI/CD pipeline, and environment-variable-driven configuration for zero-downtime updates.
• **GDPR-Compliant Waiver System:** Digital waivers stored with timestamp, IP, and booking reference — legally compliant with UK consumer law requirements for physical activity venues.
• **PWA-Ready Frontend:** Progressive Web App manifest enabling mobile install prompts, pushing repeat engagement without requiring App Store distribution.
• **SSR + SEO:** Next.js 14 server-side rendering for all public pages with structured metadata, Open Graph, and sitemap generation — driving organic search visibility in Leicester entertainment searches.`,
    features: [
      "6-Step Session Booking Wizard (Activity → Date → Guests → Details → Waiver → Payment)",
      "5-Step Party Booking Flow with 50% Deposit & Balance-on-Day Logic",
      "Smart Calendar with Bank Holiday & Booking Block Detection",
      "SumUp Payment Gateway with Real-Time Webhook Synchronisation",
      "GDPR-Compliant Digital Waiver System with Full Audit Trail",
      "Live Opening Hours Bar with Day-by-Day Open/Closed Status",
      "18+ Admin Portal Pages Across 7 Module Groups",
      "CMS Dashboard: 7 Live Pages + 4 Content Collections (Banners, Logos, FAQs, Social Links)",
      "Booking Management: Skating, Bowling, Parties, Manual Bookings, Calendar, Blocks",
      "Payment Ledger with SumUp Transaction Status Tracking",
      "Waiver Submissions & Free Entry Management",
      "Email Marketing: Campaigns, Templates & Invitation Builder",
      "Voucher & Promotions Management System",
      "Customer Registry with Booking History & Waiver Status",
      "Admin User Management with Role-Based Access (Admin, Manager, Staff)",
      "Multi-Venue Architecture (Go Kids Go, Go Kids Play, Spin Pin)",
      "PWA Mobile App with Full Booking & Waiver Capability",
      "Azure Communication Services Email Automation",
      "SSR-Powered SEO with Structured Metadata & Open Graph",
      "GitHub Actions CI/CD on Azure App Service"
    ],
    techStack: {
      frontend: ["Next.js 14", "TypeScript", "Tailwind CSS"],
      backend: ["Django", "Django REST Framework", "Python"],
      database: ["PostgreSQL", "Azure Blob Storage"],
      other: ["Azure App Service", "SumUp API", "Azure Communication Services", "GitHub Actions CI/CD", "PWA"]
    },
    roles: ["Full Stack Developer", "System Architect", "Payment Integration Specialist", "Deployment Engineer"],
    images: {
      main: "/images/gallery/spinpin-main.png",
      gallery: [
        "/images/gallery/spinpin-attractions.png",
        "/images/gallery/spinpin-booking-activity.png",
        "/images/gallery/spinpin-booking-calendar.png",
        "/images/gallery/spinpin-party.png",
        "/images/gallery/spinpin-admin.png"
      ]
    }
  },
  {
    id: "junkyard",
    title: "JYNM – Junkyards Near Me",
    shortDescription: "The #1 Junkyard & Auto Salvage Network in the U.S. — a multi-portal, full-stack SaaS platform with a public marketplace, vendor portal, superuser admin dashboard, and mobile app — connecting buyers with 6,567+ verified salvage yards across all 50 states.",
    category: "Full Stack",
    links: {},
    tags: ["Django", "DRF", "React/Vite", "PostgreSQL", "Web Scraping", "Marketplace"],
    fullDescription: `JYNM (Junkyards Near Me) is the #1 Junkyard & Auto Salvage Network in the United States — a production-grade, multi-portal SaaS platform engineered across four distinct surfaces: a public-facing marketplace, a vendor management portal, a superuser admin command centre, and a cross-platform mobile application.

At its core, JYNM is a three-sided marketplace — connecting buyers (vehicle owners & mechanics), vendors (salvage yards & junkyards), and platform operators — all communicating through a shared Django REST API layer. With 6,567+ active verified vendors spanning all 50 states, 91 live ads, and a real-time lead pipeline, the platform operates at genuine commercial scale.

---

**🌐 Surface 1: Public Marketplace (Main Website)**
The consumer-facing platform is engineered for speed, SEO, and conversion in the highly competitive auto salvage search market.
• **Smart Vehicle Part Search:** A multi-step wizard (Make → Model → Year → Part) with city/ZIP proximity matching, instantly surfacing the nearest verified yards stocking the required part.
• **Junkyard Directory:** A fully filterable, geographically searchable directory of 6,500+ verified salvage yards with ratings, star reviews, part counts (10,000+), discount badges (Up to 80% Off), and Featured/Top Rated tier badging.
• **Browse by State:** Dedicated state-level landing pages for all 50 US states — a deliberate SEO architecture generating high-intent organic traffic from local salvage yard searches.
• **Request Part Flow:** A persistent floating "Request Part" CTA enabling any visitor to submit a structured part request (Make, Model, Year, Part Number) directly into the lead pipeline without leaving the current page.
• **Free Instant Quote:** A conversion-optimised entry flow for high-intent buyers, capturing leads and routing them to matched vendors automatically.
• **The Junkyard Journal (Blog):** A content platform delivering expert salvage guides, part-pulling tips, and industry news — architected for SEO authority with structured article taxonomy and editor-curated "Editor's Picks".
• **Sponsored Partner Integrations:** First-party ad slots surfacing sponsored partner listings (e.g. Quality Auto Parts) with priority placement and direct call CTAs.

---

**🏢 Surface 2: Vendor Portal**
A dedicated self-service portal for the 6,500+ registered salvage yards and auto parts vendors on the platform.
• **Vendor Onboarding & Profile Management:** Full registration, profile setup, business verification, and media upload — enabling vendors to establish a rich, searchable presence on the marketplace.
• **Inventory Management:** Vendors can list and manage their parts inventory, set pricing tiers, and mark availability in real time.
• **Lead Inbox:** A structured lead management interface where vendors receive, review, and respond to buyer part requests matched to their inventory and location.
• **Ad & Featured Placement Management:** Self-service tools for vendors to purchase and manage featured listings, boosted visibility, and sponsored ad slots across the marketplace.
• **Performance Analytics:** Vendor-level dashboards showing lead volume, response rates, profile views, and listing performance — giving vendors actionable data to optimise their presence.

---

**⚙️ Surface 3: Superuser Admin Dashboard**
A comprehensive internal command centre for platform operators, managing all business logic, content, and vendor relationships.
• **Live KPI Monitoring:** Real-time metrics across Total Leads (16), New Leads, Active Vendors (6,567), Total Vendors, Unread Messages (2), and Total Ads (91) — all with "Live data" badges confirming API-driven freshness.
• **Lead Trend Analytics:** A 7-day rolling Leads Trend chart visualising daily submission volume, enabling operators to identify conversion spikes and optimise marketing spend.
• **Leads by Type Breakdown:** A donut chart segmenting leads by submission category (e.g. Quality Auto Parts), enabling channel attribution and ROI analysis.
• **Vendor Management:** Full CRUD control over vendor accounts, verification status, featured tier assignments, and account suspension — with a trusted vendor leaderboard showing top-performing yards.
• **Full Sidebar Navigation:** Dedicated modules for Vendors, Leads, Vendor Leads, Ads, Website Pages, Knowledge Center, Users, and Yard Submissions — each a fully functional management interface.
• **Full-Featured CMS Dashboard:** A dedicated "Website Content" manager giving the Content Manager role control over 8 live site pages (Home, About, Contact, Browse States, Vendors, FAQ, How It Works, Add A Yard) — all with real-time ACTIVE status indicators. Includes a "Seed Defaults" utility to instantly reset page content to baseline configuration without developer involvement.
• **Knowledge Center:** Internal documentation and operator guides embedded directly into the admin UI.

---

**📱 Surface 4: Mobile Application**
A cross-platform mobile app extending the marketplace to on-the-go buyers and field mechanics.
• **Mobile-Optimised Search:** The full vehicle part search experience optimised for thumb navigation, with location detection for instant "near me" results.
• **Yard Listings on Mobile:** Scrollable, card-based yard listings with tap-to-call, directions, and direct part request submission.
• **Real-Time Lead Tracking:** Buyers can track the status of their submitted part requests and receive push notifications when vendors respond.

---

**🔧 Engineering Highlights:**
• **Multi-Portal, Single API:** All four surfaces consume a unified Django REST Framework API with role-scoped endpoints — a single source of truth for all business logic and data.
• **Role-Based Access Control:** Four distinct user roles (Buyer, Vendor, Admin, Superuser) with granular permission sets enforced at both the API and UI layers.
• **Geographic Data Architecture:** US state and ZIP-code data integrated into the search engine, enabling sub-50ms proximity lookups across 6,500+ yard locations.
• **Real-Time Data Pipeline:** Admin KPI cards marked "Live data" are powered by API polling / WebSocket connections, ensuring operators always see current platform health.
• **SEO Architecture:** State landing pages, structured article metadata, and Open Graph integration built into the frontend routing — generating significant organic traffic without paid acquisition.`,
    features: [
      "Multi-Portal Platform: Marketplace + Vendor Portal + Admin Dashboard + Mobile App",
      "6,567+ Verified Vendor Directory Across All 50 US States",
      "Multi-Step Vehicle Part Search (Make, Model, Year, Part + ZIP Proximity)",
      "Vendor Self-Service Portal: Onboarding, Inventory, Lead Inbox & Ad Management",
      "Superuser Admin Dashboard with Live KPI Metrics & Lead Trend Analytics",
      "Role-Based Access Control: Buyer, Vendor, Admin, Superuser",
      "State-Level SEO Landing Pages for Organic Traffic",
      "The Junkyard Journal — Content Platform with Editorial Curation",
      "Sponsored Partner & Featured Ad Placement System",
      "Real-Time Lead Pipeline with Notification & Attribution Tracking",
      "Persistent 'Request Part' & 'Free Instant Quote' Lead Capture CTAs",
      "Unified Django REST API Serving All Four Platform Surfaces"
    ],
    techStack: {
      frontend: ["React.js (Vite)", "JavaScript", "CSS3", "Responsive Design"],
      backend: ["Django", "Django REST Framework", "Python"],
      database: ["PostgreSQL", "JSON Data Pipelines"],
      other: ["React Native (Mobile)", "Web Scraping", "Nginx", "Hostinger", "JWT Auth", "REST APIs"]
    },
    roles: ["Full Stack Developer", "System Architect", "API Engineer", "Mobile Developer", "Deployment Engineer"],
    images: {
      main: "/images/gallery/junkyard-main.png",
      gallery: [
      "/images/gallery/junkyard-mobile.png",
        "/images/gallery/junkyard-vendors.png",
        "/images/gallery/junkyard-admin.png",
        "/images/gallery/junkyard-cms.png",
        "/images/gallery/junkyard-blog.png"
      ]
    }
  },
  {
    id: "stravion",
    title: "Stravion Construction Group",
    shortDescription: "Premium corporate website for a UK luxury construction company — residential, commercial & structural builds — featuring a service showcase, project portfolio, and high-converting lead generation.",
    category: "Frontend",
    links: {
      live: "https://stravion.co.uk/"
    },
    tags: ["Next.js", "TypeScript", "Luxury", "Corporate", "SEO"],
    fullDescription: `Stravion Construction Group is a premium construction and project management company delivering high-quality, turnkey solutions across the United Kingdom — Midlands-based, UK-wide delivery. The brief was to build a digital presence as refined as the builds themselves, projecting trust, craftsmanship, and 15+ years of excellence to high-value residential and commercial clients.

**Design Philosophy:**
Built around a cinematic dark aesthetic with a gold-and-white typographic system, the site positions Stravion as a luxury authority in the UK construction market. Every section is intentional — from the dramatic hero ("Building Excellence. Delivering Confidence.") to the editorial project video gallery.

**Core Platform Features:**
• **Homepage Hero:** Full-screen cinematic section with dual CTAs ("View Projects" / "Get a Quote"), immediately establishing brand authority and driving conversion.
• **About Section:** "Built For High-End Living & Commercial Excellence" — communicates the company's 15+ year track record with imagery of completed luxury interiors and commercial fit-outs.
• **Our Process:** A structured 5-step transparency framework (Consultation → Planning → Design → Construction → Delivery) that builds client confidence and differentiates the brand from competitors.
• **Project Videos Gallery:** A rich media showcase featuring categorised project videos (High-End Domestic, Commercial) — including luxury bathroom & wet rooms and commercial shopfront fit-outs — demonstrating real-world delivery quality.
• **Lead Generation:** WhatsApp integration and a direct quote request flow, enabling high-intent prospects to connect instantly with the team.
• **SEO & Performance:** Optimised metadata, Open Graph tags, and fast-loading static delivery for strong organic search visibility in competitive local construction queries.`,
    features: [
      "Cinematic Hero with Dual-CTA Conversion Design",
      "5-Step Process Transparency Framework",
      "Rich Project Video Gallery (Domestic & Commercial)",
      "WhatsApp & Direct Quote Lead Generation",
      "Luxury Brand Identity: Gold / Black / White System",
      "About Section with 15+ Years Credibility Signals",
      "SEO-Optimised with Structured Metadata & Open Graph",
      "Fully Responsive Mobile-First Layout"
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "CSS3"],
      other: ["Vercel", "SEO Optimization", "Open Graph", "WhatsApp API"]
    },
    roles: ["Frontend Developer", "UI/UX Designer"],
    images: {
      main: "/images/gallery/stravion-main.png",
      gallery: [
        "/images/gallery/stravion-about.png",
        "/images/gallery/stravion-projects.png",
        "/images/gallery/stravion-process.png"
      ]
    }
  },
  {
    id: "360lms",
    title: "360LMS – Enterprise Education OS",
    shortDescription: "A multi-tenant, enterprise-grade Learning Management System built as a full Education Operating System with teacher studios, live class scheduling, AI-ready architecture, and white-label SaaS capabilities.",
    category: "Full Stack",
    links: {},
    tags: ["Next.js", "Django", "PostgreSQL", "Multi-Tenant", "SaaS"],
    fullDescription: `360LMS is an ambitious, production-ready Education Operating System designed to replace traditional LMS platforms with a modern, multi-tenant SaaS architecture. Inspired by elite platforms like Canvas and Google Classroom, it provides institutions with a fully integrated digital campus.

**Platform Vision:**
The system is architected to serve three distinct user roles — Administrators, Teachers, and Students — each with dedicated, purpose-built interfaces that reflect their unique workflows and responsibilities.

**Core Modules:**
• **Teacher Studio:** A full-featured course creation environment with drag-and-drop content organization, lesson sequencing, multimedia attachments, and live class scheduling via integrated video conferencing hooks.
• **Student Dashboard:** A personalized learning hub showing enrolled courses, upcoming live sessions, assignment deadlines, progress tracking, and grade history — all updated in real-time.
• **Assessment Manager:** A comprehensive assessment engine supporting multiple question types (MCQ, essay, file upload), automated grading for objective questions, and detailed analytics per assessment.
• **Live Class Management:** Scheduling and hosting of live sessions with calendar integration, real-time enrollment confirmation, and post-session recording management.
• **Multi-Tenant Architecture:** White-label support allowing institutions to operate independent, branded instances of the platform from a single codebase deployment.
• **Admin Super-Panel:** System-wide analytics, user management, course auditing, and subscription billing controls for platform operators.

The platform is built with a linear, Notion-inspired UI philosophy — every interaction is intentional, fast, and frictionless.`,
    features: [
      "Multi-Tenant White-Label SaaS Architecture",
      "Teacher Studio with Drag-and-Drop Course Builder",
      "Live Class Scheduling & Video Conferencing Integration",
      "AI-Ready Assessment Engine with Auto-Grading",
      "Student Progress Tracking & Grade Analytics",
      "Role-Based Access: Admin, Teacher, Student",
      "Real-Time Notifications & Enrollment System",
      "Admin Super-Panel with Platform-Wide Analytics"
    ],
    techStack: {
      frontend: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"],
      backend: ["Django", "Django REST Framework", "Python"],
      database: ["PostgreSQL", "Redis"],
      other: ["JWT Auth", "WebSockets", "AWS S3", "Vercel"]
    },
    roles: ["Full Stack Developer", "System Architect", "UI/UX Engineer"],
    images: {
      main: "/images/gallery/360lms-main.png",
      gallery: [
        "/images/gallery/360lms-teacher.png",
        "/images/gallery/360lms-student.png",
        "/images/gallery/360lms-admin.png"
      ]
    }
  },
  {
    id: "the-metakey",
    title: "The Metakey Platform",
    shortDescription: "Backend systems for NFT/Web3 platforms — OpenSea integrations, game APIs, structured data ingestion pipelines, and Dockerized Django/Node.js services.",
    category: "Backend",
    links: {
      live: "https://www.themetakey.com/",
    },
    tags: ["Django", "Node.js", "Python", "OpenSea API", "Docker", "NFT"],
    fullDescription: `The Metakey is a pioneering digital asset and interactive platform company operating at the intersection of NFTs, blockchain gaming, and the metadata ecosystem. This project involved deep backend engineering to support high-fidelity digital assets and cross-platform functional integrations.

My role focused on architecting and maintaining the high-performance backend infrastructure that powers live platforms. This involved ensuring data integrity between on-chain blockchain interactions and internal databases, a critical requirement for accurate asset ownership and transaction history.

**Core Technical Achievements:**
• **Blockchain Data Pipeline:** Engineered services to ingest, normalize, and validate massive datasets of NFT transactions from OpenSea and other sources, handling edge cases like re-orgs and metadata updates.
• **Marketplace Integration:** Built robust APIs to synchronize floor prices, ownership data, and collection statistics in near real-time, enabling users to make informed decisions.
• **Game-Ready API Services:** Developed low-latency endpoints consumed by interactive environments (Roblox, Unity), allowing players to utilize their digital assets within game worlds.
• **Scalable Architecture:** Optimized SQL schemas and queries to handle millions of asset records with sub-second retrieval times, ensuring a smooth user experience even under heavy load.

This work directly contributed to the reliability of The Metakey's ecosystem, bridging the gap between static blockchain data and dynamic, interactive user experiences.`,
    features: [
      "Real-time NFT Marketplace Integrations (OpenSea API)",
      "High-Volume Blockchain Data Ingestion & Normalization",
      "Low-Latency Game APIs for Roblox & Unity Integrations",
      "Complex SQL Data Modeling for Digital Assets",
      "Automated Web Scraping & Data Extraction Pipelines",
      "Enterprise-Grade RESTful API Security & Validation"
    ],
    techStack: {
      backend: ["Django", "Python", "Node.js", "REST APIs"],
      database: ["SQL", "PostgreSQL"],
      other: ["Docker", "AWS", "Bitquery", "OpenSea API", "Web Scraping"]
    },
    roles: ["Backend Developer", "API Engineer"],
    images: {
      main: "/images/gallery/Screenshot 2026-02-06 031418.png",
      gallery: [
        "/images/gallery/Screenshot 2026-02-06 031506.png",
        "/images/gallery/Screenshot 2026-02-06 031520.png",
        "/images/gallery/Screenshot 2026-02-06 031602.png"
      ]
    }
  },
  {
    id: "bsm-platform",
    title: "Business Management System",
    shortDescription: "BSM Platform is a full-scale customer experience and service management system designed to help organizations handle customer support operations, system monitoring, service quality tracking, and SLA performance from a single unified interface. Centralizes scattered support tools into one clean, scalable application with role-based ticket lifecycle management.",
    category: "Full Stack",
    links: {
      live: "https://deployed-project-e7a7.vercel.app/",
    },
    tags: ["Next.js", "Django", "Enterprise", "SLA", "Support"],
    fullDescription: `The Business Service Management (BSM) Platform is an enterprise-grade customer experience system designed to unify support operations, service monitoring, and performance tracking. It serves as a central nerve center for support teams, replacing disjointed tools with a cohesive, API-driven workflow.

**Solving Business Problems:**
Organizations often struggle with visibility into support tickets and real-time service health. BSM addresses this by integrating ticket lifecycle management directly with SLA (Service Level Agreement) performance tracking. This ensures that no customer request slips through the cracks and that support teams are held accountable to response time targets.

**Technical Implementation:**
• **Customer Portal:** A dedicated Next.js frontend where clients can submit tickets, view real-time status updates, and rate their service experience.
• **Admin Command Center:** A comprehensive dashboard for support agents to manage incidents, view prioritized ticket queues, and analyze performance metrics.
• **SLA Engine:** A background logic layer that automatically calculates compliance rates, flagging tickets that are at risk of breaching service agreements.
• **System Health Monitoring:** Integrated status pages that display real-time operational health of various services, building trust with transparency.

The platform architecture emphasizes scalability and data integrity, using a Django REST Framework backend to enforce strict role-based access control and business logic validation.`,
    features: [
      "Unified Customer Support Portal & Admin Command Center",
      "Automated SLA Performance Tracking & Compliance Reporting",
      "Full Ticket Lifecycle Management (Open, In Progress, Resolved)",
      "Real-time Service Health & Status Monitoring System",
      "Integrated Customer Satisfaction (CSAT) Rating Module",
      "Role-Based Access Control (Customer, Support Agent, Admin)",
      "Incident Management & Root Cause Logging"
    ],
    techStack: {
      frontend: ["React", "Next.js"],
      backend: ["Node.js", "Django", "REST Framework"],
      database: ["PostgreSQL"],
      other: ["AWS", "Vercel", "Postman"]
    },
    roles: ["Full Stack Developer", "System Architect"],
    images: {
      main: "/images/gallery/Screenshot 2026-02-05 200645.png",
      gallery: [
        "/images/gallery/Screenshot 2026-02-05 200710.png",
        "/images/gallery/Screenshot 2026-02-05 200731.png",
        "/images/gallery/Screenshot 2026-02-05 200752.png",
        "/images/gallery/Screenshot 2026-02-05 200807.png",
        "/images/gallery/Screenshot 2026-02-05 200816.png",
        "/images/gallery/Screenshot 2026-02-05 200854.png",
        "/images/gallery/Screenshot 2026-02-05 200913.png",
        "/images/gallery/Screenshot 2026-02-05 200921.png",
        "/images/gallery/Screenshot 2026-02-05 200941.png",
        "/images/gallery/Screenshot 2026-02-05 201006.png",
        "/images/gallery/Screenshot 2026-02-05 201041.png",
        "/images/gallery/Screenshot 2026-02-05 201051.png",
        "/images/gallery/Screenshot 2026-02-05 201144.png",
        "/images/gallery/Screenshot 2026-02-05 201156.png",
        "/images/gallery/Screenshot 2026-02-05 201218.png",
        "/images/gallery/Screenshot 2026-02-05 201435.png"
      ]
    }
  },
  {
    id: "mbs-logistics",
    title: "Logistics & Billing Platform",
    shortDescription: "Billing and operations system for a logistics contractor — GST invoicing, lorry receipts, fleet records, and Excel-style revenue reporting.",
    category: "Full Stack",
    links: {
      live: "https://mbslogisticsind.github.io/logistics/MySQL/home%20and%20login/Home.html"
    },
    tags: ["HTML/CSS", "MySQL", "Billing", "Logistics", "GST"],
    fullDescription: `MBS Logistics is a specialized web-based solution developed to modernize the operations of a transport and logistics contractor. The project focuses on digitizing the traditional paper-heavy workflows of billing, vehicle management, and financial reporting into a streamlined, error-free digital system.

**Operational Transformation:**
Prior to this system, operations relied on manual bill writing and fragmented record-keeping. MBS Logistics introduces a structured data environment where every Lorry Receipt (LR) and invoice is digitally generated, stored, and tracked. This eliminates calculation errors in freight and GST, ensuring financial accuracy.

**Key Functional Modules:**
• **Smart Billing Engine:** An intuitive form-based interface that auto-calculates taxes (GST), freight charges, and grand totals, generating professional invoices instantly.
• **Fleet Management:** A digital registry for vehicle records, tracking insurance expiry, ownership details, and maintenance schedules.
• **Financial Intelligence:** Automated generation of daily and monthly revenue reports, giving business owners instant insight into cash flow and profitability.
• **Customer Database:** A reusable repository of client details to speed up repeat billing and maintain accurate contact history.

The system is designed with a "backend-ready" data structure, using MySQL schemas that allow for easy migration to a full cloud-based SaaS architecture in the future.`,
    features: [
      "Automated Invoice Generation with Accurate GST Calculation",
      "Digital Fleet & Vehicle Record Management System",
      "Centralized Customer Database for Rapid Billing",
      "Financial Analytics: Daily & Monthly Revenue Reports",
      "Readiness for E-Way Bill System Integration",
      "Integrated Workflow Utilities (Calculator, Notepad)",
      "Digitized Lorry Receipt (LR) Management"
    ],
    techStack: {
      frontend: ["HTML5", "CSS3", "JavaScript"],
      database: ["MySQL (Designed Schema)"],
      other: ["GitHub Pages", "Component Architecture"]
    },
    roles: ["Full Stack Developer", "UI/UX Designer"],
    images: {
      main: "/images/gallery/mbs.jpeg",
      gallery: [
        "/images/gallery/WhatsApp Image 2026-02-05 at 8.51.41 PM.jpeg"
      ]
    }
  },
  {
    id: "physio-care",
    title: "Healthcare Service Application",
    shortDescription: "A mobile-first healthcare platform designed to deliver professional physiotherapy services directly to patients' homes.",
    category: "Mobile",
    links: {},
    tags: ["React Native", "Expo", "Supabase", "TypeScript", "Healthcare"],
    fullDescription: `PhysioCare is a transformative mobile-first healthcare platform that redefines how physiotherapy services are delivered. By connecting patients with certified physiotherapists for home visits, it bridges the gap between clinical care and patient convenience. The application is built to handle the sensitive and complex workflows of medical appointment scheduling and record-keeping.

**Patient-Centric Architecture:**
The app provides patients with a clean, accessible interface to browse specialists, book home sessions, and track their recovery progress. It abstracts the complexity of coordination, allowing users to focus on their health.

**Professional Tools for Doctors:**
For practitioners, PhysioCare serves as a mobile office. Doctors can view their daily schedule, navigate to patient locations, log session notes, and generate professional medical reports directly from their device.

**Technical Excellence:**
Built with **React Native and Expo**, the app delivers a native-grade experience on both iOS and Android. The backend, powered by **Supabase (PostgreSQL)**, ensures HIPAA-compliant data security, real-time synchronization of appointment status, and robust role-based access control. The system is future-proofed with an architecture ready to support AI-driven diagnostic chat assistance.`,
    features: [
      "Secure Role-Based Ecosystem (Patient, Doctor, Admin)",
      "Seamless Home Appointment Booking & Scheduling",
      "Digital Medical Reports & Treatment History Tracking",
      "Doctor's Dashboard for Session & Patient Management",
      "Real-time Notification & Reminder System",
      "Admin Panel for System-Wide Analytics & Oversight",
      "Scalable Architecture Ready for AI Integration"
    ],
    techStack: {
      frontend: ["React Native", "Expo", "TypeScript"],
      backend: ["Supabase", "PostgreSQL"],
      other: ["TanStack Query", "React Native Paper", "Expo Router"]
    },
    roles: ["Mobile Developer", "System Architect"],
    images: {
      main: "/images/gallery/physiocare-main.png",
      gallery: [
        "/images/gallery/Screenshot 2026-02-05 201435.png"
      ]
    }
  },
  {
    id: "blink-wash",
    title: "On-Demand Service Application",
    shortDescription: "Cross-platform mobile application for on-demand car wash and vehicle service booking.",
    category: "Mobile",
    links: {},
    tags: ["Flutter", "Supabase", "Mobile", "PostgreSQL"],
    fullDescription: `On-Demand Service Application (formerly Blink-Wash) is a sophisticated cross-platform mobile solution designed to streamline the vehicle service industry. It functions as an Uber-like marketplace for car wash and detailing services, connecting vehicle owners with high-quality local service providers.

**Seamless User Experience:**
The application solves the friction of traditional booking by allowing users to create profiles for multiple vehicles, select specific service packages, and schedule appointments with just a few taps. The intuitive UI ensures that even complex bookings are handled effortlessly.

**Robust Infrastructure:**
At its core, the app utilizes **Flutter** to maintain a single, high-fidelity codebase that deploys natively to both iOS and Android. The backend services are managed by **Supabase**, providing enterprise-grade authentication, real-time database subscriptions for booking status updates, and secure user data storage.

**Scalable Data Design:**
The system's data model is architected for growth, supporting complex relationships between users, multiple vehicles, provider listings, and service history. This structure is ready to scale for payment gateway integration and GPS-based provider tracking.`,
    features: [
      "Cross-Platform Native Experience (iOS & Android via Flutter)",
      "Secure User Authentication & Profile Management",
      "Multi-Vehicle Registry & Management System",
      "Service Provider Marketplace with Detailed Listings",
      "Real-Time Booking Status Tracking & Updates",
      "Scalable Backend Architecture on Supabase",
      "Optimized for Future Payment & GPS Integration"
    ],
    techStack: {
      frontend: ["Flutter", "Dart"],
      backend: ["Supabase", "PostgreSQL"],
      other: ["Android", "iOS", "JSON Serialization"]
    },
    roles: ["Mobile Developer", "Full Stack Developer"],
    images: {
      main: "/images/gallery/on-demand-service.png",
      gallery: []
    }
  },
  {
    id: "flexi-pdf",
    title: "FlexiPDF – Document Automation",
    shortDescription: "Web application and backend utilities for automated PDF generation and document/file processing — convert, merge, split, compress, and secure PDFs in the browser.",
    category: "Full Stack",
    links: {
      live: "https://flexipdf-9frt.onrender.com/"
    },
    tags: ["PDF Tools", "Web App", "Utility", "File Processing"],
    fullDescription: `FlexiPDF is a powerful, all-in-one web-based utility platform that brings desktop-grade PDF manipulation tools directly to the browser. Designed for professionals and students, it eliminates the need for expensive software by offering a comprehensive suite of tools for converting, editing, and securing documents.

**Feature-Rich Ecosystem:**
The platform is not just a converter; it's a complete workspace. Users can perform complex operations such as merging multiple files, splitting documents, rotating specific pages, and even editing text/annotations directly within the PDF. Security features like password protection, unlocking, and redaction ensure that sensitive documents are handled safely.

**Hybrid Processing Architecture:**
FlexiPDF leverages a smart hybrid architecture. Lightweight operations are handled client-side for instant feedback, while heavy-duty processing (like complex format conversions) is offloaded to a Node.js server pipeline. This ensures optimal performance without bogging down the user's device.

**Security First:**
Recognizing the sensitivity of uploaded documents, the system is built with a "zero-retention" policy. Files are processed in robust temporary storage and are strictly deleted immediately after the user downloads their result, ensuring absolute data privacy.`,
    features: [
      "Universal PDF Conversion Suite (Word, Excel, JPG, HTML)",
      "Advanced Document Organization (Merge, Split, Rotate, Reorder)",
      "Full-Featured Browser Editor with Annotation Capabilities",
      "Enterprise-Grade Security (Password Protect, Unlock, Redact)",
      "Smart Compression & Optimization Engine",
      "Hybrid Client-Side / Server-Side Processing Pipeline",
      "Zero-Retention Privacy Policy for User Data"
    ],
    techStack: {
      frontend: ["React", "Component Architecture"],
      backend: ["Node.js", "Server-side PDF Processing"],
      other: ["File Handling Pipelines", "Render", "Security Protocols"]
    },
    roles: ["Full Stack Developer"],
    images: {
      main: "/images/gallery/Screenshot 2026-02-05 213011.png",
      gallery: [
        "/images/gallery/Screenshot 2026-02-05 212959.png",
        "/images/gallery/Screenshot 2026-02-05 213034.png",
        "/images/gallery/Screenshot 2026-02-05 213046.png",
        "/images/gallery/Screenshot 2026-02-05 213058.png",
        "/images/gallery/Screenshot 2026-02-05 213137.png",
        "/images/gallery/Screenshot 2026-02-05 213034 - Copy.png",
        "/images/gallery/Screenshot 2026-02-05 213046 - Copy.png",
        "/images/gallery/Screenshot 2026-02-05 213058 - Copy.png"
      ]
    }
  },
  {
    id: "crumblee-web",
    title: "Crumblee Web Application",
    shortDescription: "Modern Next.js web application for food discovery — searchable, filterable listings with a fast, mobile-first UI.",
    category: "Full Stack",
    links: {
      live: "https://crumblee-web-rc8f.vercel.app/"
    },
    tags: ["Next.js", "React", "Web App", "Search", "Discovery"],
    fullDescription: `Crumblee is a modern, discovery-focused web application designed to help users find the best dining experiences based on their specific preferences and location. It serves as a digital culinary guide, organizing restaurant data into an accessible, searchable, and visually engaging format.

**Search & Discovery Engine:**
At the heart of Crumblee is a sophisticated search and filtering system. Users can explore restaurants by cuisine, location, rating, and price range. The application enables a validated search workflow, ensuring that users are presented with relevant, high-quality results rather than generic listings.

**Modern Technical Foundation:**
Built using **Next.js**, Crumblee prioritizes performance and SEO. The application utilizes server-side rendering (SSR) to deliver lightning-fast page loads, crucial for retaining users on mobile devices. Data is served via RESTful API integrations, allowing the platform to consume structured restaurant datasets dynamically.

The responsive UI ensures a consistent, high-quality experience whether the user is browsing on a desktop or searching for a quick bite on their phone.`,
    features: [
      "Location-Based Intelligent Restaurant Search",
      "Advanced Multi-Parameter Filtering System",
      "Dynamic Consumption of Structured Restaurant Data",
      "High-Performance Server-Side Rendering (SSR)",
      "Responsive, Mobile-First UI Design",
      "RESTful API Integration Architecture"
    ],
    techStack: {
      frontend: ["Next.js", "React", "TypeScript"],
      backend: ["REST APIs"],
      other: ["Vercel"]
    },
    roles: ["Full Stack Developer"],
    images: {
      main: "/images/gallery/Screenshot 2026-02-05 203534.png",
      gallery: []
    }
  },
  {
    id: "ma-electricals",
    title: "MA Electricals Website",
    shortDescription: "Professional business website for electrical services company with service showcase and contact system.",
    category: "Frontend",
    links: {
      live: "https://saksaud7.github.io/maelectricals/"
    },
    tags: ["HTML", "CSS", "JavaScript", "Business Website"],
    fullDescription: `MA Electricals is a professional digital presence for an established electrical services provider, designed to convert site visitors into business leads. The website serves as a comprehensive digital portfolio, showcasing the company's expertise, project history, and service capabilities to potential residential and commercial clients.

**Business-Focused Design:**
The site structure is engineered for trust and clarity. It features dedicated service pages detailing capabilities, a portfolio section highlighting past successful projects, and clear calls-to-action (CTAs) that guide users toward the contact system.

**Performance & Accessibility:**
Developed with clean, semantic HTML5, modern CSS3, and JavaScript, the site is optimized for speed and search engine visibility (SEO). It ensures a flawless experience across all devices, acknowledging that many customers search for emergency electrical services via mobile. The implementation of a functional contact form system streamlines the inquiry process, directly connecting customers with the service team.`,
    features: [
      "Professional Corporate Identity & Design",
      "Comprehensive Service Showcase & Portfolio",
      "Lead-Generating Contact Form System",
      "Fully Responsive Mobile-First Layout",
      "SEO-Optimized Semantic Structure",
      "High-Performance Static Asset Delivery"
    ],
    techStack: {
      frontend: ["HTML5", "CSS3", "JavaScript"],
      other: ["GitHub Pages"]
    },
    roles: ["Frontend Developer", "UI/UX Designer"],
    images: {
      main: "/images/gallery/ma-electricals-main.png",
      gallery: []
    }
  }
];

// Display order (mirrors the resume's Key Projects). The first 3 appear on the home page.
// Projects not listed here keep their relative order and appear at the end.
const DISPLAY_ORDER = [
  "ninja-park",
  "spin-pin",
  "360lms",
  "junkyard",
  "the-metakey",
  "bsm-platform",
  "flexi-pdf",
  "stravion",
  "mbs-logistics",
  "crumblee-web",
  "physio-care",
  "blink-wash",
  "ma-electricals",
];

const rank = (id: string) => {
  const i = DISPLAY_ORDER.indexOf(id);
  return i === -1 ? DISPLAY_ORDER.length : i;
};

export const projects: Project[] = [...allProjects].sort((a, b) => rank(a.id) - rank(b.id));

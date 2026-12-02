export interface Project {
  id: string;
  name: string;
  tagline: string;
  /** Page title, kept under ~38 chars so it stays under 60 with the " | name" suffix */
  seoTitle: string;
  /** Also the meta description: keep it 110-160 chars */
  description: string;
  techStack: string[];
  highlights: string[];
  type: "healthcare" | "iot" | "enterprise";
  /** Headline number shown big on the card */
  metric?: { value: string; label: string };
  /** Architecture as a left-to-right flow; `twoWay` makes the arrow into this step two-way */
  flow: { label: string; note?: string; twoWay?: boolean }[];
  /** What the flow can't show */
  flowNote?: string;
  /** Problems worth a paragraph on the case-study page */
  challenges?: { title: string; body: string; /** Optional link to a longer write-up */ href?: string }[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const projects: Project[] = [
  {
    id: "qbit-cms",
    name: "Qbit CMS",
    tagline: "IoT device management platform for ~20,000 smart street lights",
    seoTitle: "Qbit CMS: IoT Platform for 20k Lights",
    description:
      "A backend-heavy IoT platform for real-time monitoring and remote control of ~20,000 IoT-enabled smart street-lighting devices.",
    techStack: ["TypeScript", "NestJS", "MongoDB", "MQTT", "Next.js"],
    highlights: [
      "Architected backend services for real-time monitoring and remote control of ~20,000 devices",
      "Engineered MQTT telemetry ingestion processing ~50 million messages per day, with validation and deduplication of delayed or duplicate data",
      "Built two-way device control APIs with command execution tracking and acknowledgment handling",
      "Implemented server-side alarm evaluation for power failures, communication loss, and threshold breaches",
      "Optimized MongoDB schemas and indexes, cutting global dashboard API response from ~20s to under 2s",
    ],
    type: "iot",
    metric: { value: "50M", label: "MQTT messages / day" },
    flow: [
      { label: "~20,000 street lights" },
      { label: "MQTT", twoWay: true },
      { label: "NestJS ingest", note: "validate · dedupe · alarms" },
      { label: "MongoDB" },
      { label: "Next.js dashboard" },
    ],
    flowNote:
      "Commands go back down the same path to the devices and are tracked until each device acknowledges them.",
    challenges: [
      {
        title: "Telemetry that arrives late or twice",
        body: "At ~50 million messages a day, some readings show up late and some show up more than once. The ingest layer validates every payload and deduplicates delayed or repeated messages before they are stored, so the dashboard and the alarms count each reading once.",
      },
      {
        title: "Knowing a command actually ran",
        body: "Switching a street light from a dashboard is only useful if the operator knows it happened. Every command is tracked from the moment it is sent until the device acknowledges it, so its status is visible instead of assumed.",
      },
      {
        title: "Alarms evaluated on the server",
        body: "Power failures, communication loss and threshold breaches are evaluated server-side as telemetry comes in, with one set of rules applied to every device.",
      },
      {
        title: "A dashboard that took 20 seconds",
        body: "Global dashboard queries, filtered across the whole fleet, took around 20 seconds. The filter attributes moved onto the device documents, indexes were rebuilt around the filter combinations people actually use, and the API started sending less with projection, pagination and parallel counts. Fully filtered results now come back in under 2 seconds.",
        href: "/writing/mongodb-dashboard-20s-to-2s",
      },
    ],
  },
  {
    id: "zenabook",
    name: "Zenabook",
    tagline: "AI-powered multi-tenant accounting SaaS platform",
    seoTitle: "Zenabook: AI Accounting SaaS",
    description:
      "A multi-tenant SaaS accounting platform where accounting firms onboard clients and run their books through staff workflows, assisted by an AI service.",
    techStack: ["Python", "FastAPI", "LangGraph", "RabbitMQ", "React", "PostgreSQL"],
    highlights: [
      "Building FastAPI services backed by PostgreSQL for client onboarding, staff management, and accounting operations",
      "Collaborating on a LangGraph AI service that auto-categorizes transactions, extracts invoice and receipt data, and drafts ledger entries",
      "Using RabbitMQ for asynchronous, event-driven communication between the backend and AI services",
    ],
    type: "enterprise",
    flow: [
      { label: "React app" },
      { label: "FastAPI services", note: "on PostgreSQL" },
      { label: "RabbitMQ", twoWay: true },
      { label: "LangGraph AI service", note: "categorize · extract · draft", twoWay: true },
    ],
  },
  {
    id: "neutron",
    name: "Neutron",
    tagline: "Healthcare coordination platform for insurance and diagnostics",
    seoTitle: "Neutron: Healthcare Coordination",
    description:
      "A healthcare intermediary platform connecting insurers, corporates, and diagnostic service providers across five role-based portals.",
    techStack: ["TypeScript", "React", "Express.js", "MongoDB"],
    highlights: [
      "Built backend workflows connecting insurers, corporates, and diagnostic providers across 5 role-based portals",
      "Implemented end-to-end appointment lifecycle management handling ~1,000 appointments per day",
      "Developed secure server-side document pipelines handling ~1,000 medical documents per day",
      "Handled ID-proof attachment, image processing, face-match snapshots, PDF stamping, and document merging",
    ],
    type: "healthcare",
    metric: { value: "1,000", label: "appointments / day" },
    flow: [
      { label: "5 role-based portals", note: "insurers · corporates · providers" },
      { label: "Express API", note: "appointment lifecycle" },
      { label: "Document pipeline", note: "ID proof · face match · PDF" },
      { label: "MongoDB" },
    ],
  },
  {
    id: "oopchar",
    name: "Oopchar",
    tagline: "Multi-tenant healthcare platform for clinics and hospitals",
    seoTitle: "Oopchar: Multi-Tenant Healthcare",
    description:
      "A multi-tenant healthcare platform for patients, clinics, hospitals, laboratories and staff, built as seven backend services behind an API gateway.",
    techStack: ["TypeScript", "Node.js", "Express.js", "MongoDB", "PostgreSQL"],
    highlights: [
      "Sole backend developer: designed a microservices architecture of 7 backend services behind a centralized API Gateway",
      "Enforced tenant- and clinic-level data isolation",
      "Built dynamic appointment scheduling with safeguards against overbooking and concurrent booking conflicts",
      "Used PostgreSQL transactions to guarantee consistency across appointments, clinical interactions, invoicing, and billing",
    ],
    type: "healthcare",
    metric: { value: "7", label: "backend services" },
    flow: [
      { label: "Patients, clinics, labs, staff" },
      { label: "API Gateway" },
      { label: "7 backend services", note: "tenant + clinic isolation" },
      { label: "PostgreSQL + MongoDB", note: "transactions" },
    ],
    flowNote:
      "One of the seven is a WebSocket chat service; the gateway handles authentication and rate limiting, and proxies socket connections through to it.",
    challenges: [
      {
        title: "Tenants that never see each other",
        body: "Hospitals, clinics and labs share one platform, so data is isolated at both the tenant and the clinic level. A clinic reaches its own patients and records, and nothing else.",
      },
      {
        title: "Seven services, one front door",
        body: "As the sole backend developer, I split the platform into seven services by domain, behind one API Gateway. The gateway handles authentication and rate limiting once for everyone and proxies socket connections to the one service that holds them open: real-time chat. Services talk to each other over REST.",
        href: "/writing/oopchar-seven-services",
      },
      {
        title: "No double bookings",
        body: "Two people can try to book the same slot at the same moment. Scheduling is built with safeguards against overbooking and concurrent booking conflicts, so only one of those requests can win.",
      },
      {
        title: "Records and money that agree",
        body: "An appointment touches clinical interactions, invoicing and billing. PostgreSQL transactions keep those writes together: they all succeed, or none of them do.",
      },
    ],
  },
  {
    id: "xcare",
    name: "Xcare",
    tagline: "Live healthcare product used by 10–15 clinics",
    seoTitle: "Xcare: Healthcare Platform for Clinics",
    description:
      "A live healthcare product with backend services and a cross-platform Electron desktop app, used by 10–15 clinics serving roughly 5,000 patients each.",
    techStack: [
      "TypeScript",
      "Node.js",
      "Electron",
      "React",
      "Twilio",
      "Google Calendar API",
    ],
    highlights: [
      "Implemented a secure desktop auto-update mechanism using backend-controlled GitHub releases",
      "Built two-way clinic-to-patient messaging with Twilio Conversations (desktop chat to patient SMS)",
      "Implemented usage-based SMS billing per clinic",
      "Integrated Google Calendar via OAuth with bi-directional sync to auto-block appointment slots",
    ],
    type: "healthcare",
    metric: { value: "10–15", label: "clinics live" },
    flow: [
      { label: "Patient SMS" },
      { label: "Twilio Conversations", twoWay: true },
      { label: "Node.js backend", twoWay: true },
      { label: "Electron desktop app", note: "in each clinic", twoWay: true },
    ],
    flowNote:
      "Google Calendar syncs both ways with the backend over OAuth, and the desktop app updates itself from backend-controlled GitHub releases.",
    challenges: [
      {
        title: "Updating software that lives in clinics",
        body: "A desktop app installed in 10–15 clinics has to stay current without anyone reinstalling it. The app auto-updates from GitHub releases, and the backend controls which release each install receives.",
      },
      {
        title: "Chat on one side, SMS on the other",
        body: "Clinic staff chat from the desktop app while patients simply get and reply to text messages. Twilio Conversations bridges the two, and SMS usage is billed per clinic.",
      },
      {
        title: "Calendars that stay in sync",
        body: "Google Calendar is connected over OAuth with two-way sync, so an event in a doctor's external calendar automatically blocks the matching appointment slots.",
      },
    ],
  },
  {
    id: "dmms",
    name: "DMMS",
    tagline: "Full-stack asset management system with lifecycle tracking",
    seoTitle: "DMMS: Asset Management System",
    description:
      "A full-stack asset management system that tracks assets, maintenance schedules, warranties and lifecycle events, with role-based access per site.",
    techStack: ["TypeScript", "Next.js", "MongoDB"],
    highlights: [
      "Designed and built asset tracking across maintenance schedules, warranties, and lifecycle events",
      "Built role-based access control and multi-site data segregation",
      "Implemented custom approval workflows for sensitive asset actions",
    ],
    type: "enterprise",
    flow: [
      { label: "Next.js app" },
      { label: "RBAC + approvals", note: "sensitive asset actions" },
      { label: "MongoDB", note: "segregated per site" },
    ],
  },
];

export const experience = [
  {
    role: "Software Developer",
    org: "Netpair Infotech",
    place: "Ahmedabad, Gujarat",
    period: "Dec 2022 – Present",
    points: [
      "Build and maintain production web apps in TypeScript, NestJS, Next.js and React across multiple client domains.",
      "Design REST APIs over MongoDB and PostgreSQL, and run services on AWS EC2, S3 and RDS.",
      "Cut response times on key queries from ~4–5 s to under 500 ms by tuning backend services and database queries.",
    ],
  },
];

export const education = {
  degree: "B.E. in Computer Science Engineering",
  org: "Government Engineering College, Modasa",
  period: "2018 – 2022",
};

// Rendered in array order.
export const skillGroups: SkillGroup[] = [
  {
    label: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "RabbitMQ",
      "MQTT",
      "LangGraph",
    ],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Electron", "Tailwind CSS"],
  },
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "DynamoDB", "MySQL", "Redis"],
  },
  {
    label: "Cloud & DevOps",
    // Text in parentheses renders as a muted second line.
    items: [
      "AWS (EC2, S3, RDS, Lambda, SQS, SES, CloudWatch)",
      "GCP",
      "Docker",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    label: "Integrations",
    items: [
      "Razorpay",
      "PhonePe",
      "Stripe",
      "Twilio",
      "Google Maps",
      "Google Calendar",
    ],
  },
];

export const siteConfig = {
  name: "Vishvajeetsinh Zala",
  title: "Full-Stack Software Engineer",
  tagline:
    "Building reliable, end-to-end systems for healthcare, IoT, and enterprise applications",
  intro:
    "I build the backends behind healthcare and IoT products: telemetry pipelines, multi-tenant data isolation, and booking systems that don't double-book.",
  proof: [
    { value: "~20,000", label: "IoT devices managed" },
    { value: "~50M", label: "MQTT messages a day" },
    { value: "20s → 2s", label: "dashboard API response" },
  ],
  location: "Ahmedabad, India",
  email: "vishvz2495@gmail.com",
  linkedin: "https://linkedin.com/in/vishvz",
  github: "https://github.com/vishvz",
  resumePath: "/Vishvajeet_Zala.pdf",
  openToWork: true,
};

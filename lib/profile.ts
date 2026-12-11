// Who Kesh is, in one place: the rail, the home page and /story all read this file.
// Keep it factual. Dates and numbers come from the resume and the old "path" timeline.

export const identity = {
    name: "Keshav Jindal",
    short: "Kesh",
    role: "Full stack and AI systems engineer",
    place: "Long Beach, CA",
    timeZone: "America/Los_Angeles",
    email: "keshav.jmgl@gmail.com",
    resume: "/keshav-jindal-resume.pdf",
    github: "https://github.com/bananatruck",
    linkedin: "https://www.linkedin.com/in/keshavjindal04/",
    statement:
        "I'm Kesh, a full stack and AI systems engineer in Long Beach. Most of what I build checks whether software, or an AI agent, did what it says it did.",
    availability: "Open to new opportunities. Graduating from CSULB in May 2027.",
};

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
    { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "C", "C++", "Java", "Rust", "Go", "SQL"] },
    { label: "Frontend", items: ["React", "Next.js", "React Native", "Tailwind CSS", "HTML and CSS"] },
    { label: "Backend and data", items: ["FastAPI", "Flask", "REST", "WebSockets", "OAuth2 and JWT", "PostgreSQL", "Redis", "MongoDB"] },
    { label: "AI and agents", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "LangGraph", "LLM tool use"] },
    { label: "Cloud and delivery", items: ["AWS (EC2, S3, Lambda, ECS, DynamoDB, RDS)", "Docker", "GitHub Actions", "Terraform"] },
    { label: "Systems", items: ["Arch Linux", "Podman", "Prometheus", "Grafana", "Git"] },
];

export type Entry = {
    when: string;
    title: string;
    org: string;
    body: string;
    link?: { href: string; label: string };
};

export const story = {
    lead: "I started by opening things I wasn't supposed to touch: rooting Android phones, flashing custom ROMs, and playing Pokemon hacks on a phone because there was no console in the house.",
    paragraphs: [
        "My first program was a snake game in C++ in 2012. A year later I was rooting Android devices to install custom skins, and by 2016 I was modding apps and helping indie developers I had never met.",
        "That habit of opening the box is still how I work. I run Arch Linux, I read how a system is put together before I trust it, and most of my projects exist to check whether software, or an AI agent, did what it claims.",
        "I started my computer science degree at Cal State Long Beach in 2023 and went to my first hackathon in 2024. Since then I have mostly built with other people: leading ACM and the BeachHacks engineering team, teaching labs as a TA, and researching how to hold autonomous research agents to their own results.",
        "Away from the editor it is manga, film, music and games. This site borrows its ink from the manga shelf and hides a Game Boy Advance behind a Garchomp.",
    ],
};

export const experience: Entry[] = [
    {
        when: "Jun 2026 to now",
        title: "Research Assistant, autonomous research agents",
        org: "California State University, Long Beach",
        body: "Building execution-grounded pipelines so research agents can only report numbers they measured. Lead researcher on G.A.T.E.S., a validity layer that traces every reported metric to a hashed run. Paper pending peer review.",
        link: { href: "/research", label: "Read the research" },
    },
    {
        when: "Jan to Aug 2026",
        title: "Teaching Assistant",
        org: "California State University, Long Beach",
        body: "Supported 60+ students with debugging web apps and dynamic systems in weekly labs. Maintained dataniz.com, the course site: 10+ frontend and documentation updates, and a design overhaul across 5+ core pages.",
    },
    {
        when: "2025 to 2026",
        title: "Research Assistant, sensor data models",
        org: "California State University, Long Beach",
        body: "Built models on time-series sensor data for seizure prediction and ran GPU-accelerated analysis on 100+ GB of sensor and experimental data. Co-authored papers and presented the findings.",
    },
    {
        when: "May to Aug 2025",
        title: "Software Developer",
        org: "JM Global Logistics",
        body: "Shipped and maintained the company's customer-facing website, and led its SEO and information architecture work.",
        link: { href: "/projects/jm-global-logistics", label: "See the project" },
    },
];

export const leadership: Entry[] = [
    {
        when: "",
        title: "President",
        org: "ACM at CSULB",
        body: "President of the Association for Computing Machinery chapter at Cal State Long Beach.",
    },
    {
        when: "2024 to 2026",
        title: "Software Development Lead and Hackathon Director",
        org: "BeachHacks, ACM at CSULB",
        body: "Led a team of 10 engineers building the hackathon's platform, used by over 1,000 people. Ran a 100-ticket tracker, reviewed code and design work, and set up the CI/CD that let the team ship 3 days ahead of schedule.",
    },
    {
        when: "Now",
        title: "Lead",
        org: "Project Starbound, CSULB",
        body: "Leading a student engineering organization at Cal State Long Beach.",
    },
    {
        when: "2026",
        title: "Lead researcher",
        org: "Autonomous research agent verification, CSULB",
        body: "Coordinating a program of research proposals on verifying what autonomous research agents report, and running them to completion.",
        link: { href: "/research", label: "Read the research" },
    },
];

export const awards: { when: string; title: string; href?: string }[] = [
    { when: "2026", title: "Winner, SpacetimeDB sponsor track, Cal Hacks 13.0", href: "/projects/luyten" },
    { when: "CSULB", title: "Dean's List" },
    { when: "CSULB", title: "University Honors Program" },
];

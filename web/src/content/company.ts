// About, process detail and careers copy.

export const principles = [
  {
    num: "01",
    title: "Blueprint first",
    body: "We don't write code until we understand the problem. A clear plan is cheaper than a clever rewrite.",
  },
  {
    num: "02",
    title: "Show, don't report",
    body: "Working software at the end of every sprint. You judge progress by what you can click, not by a status update.",
  },
  {
    num: "03",
    title: "Built to hand over",
    body: "You own everything from day one. We document as we go, so anyone — including your own team — can take over.",
  },
  {
    num: "04",
    title: "Honest by default",
    body: "If something will cost more, take longer or simply isn't a good idea, you hear it from us first and early.",
  },
  {
    num: "05",
    title: "Local context, global standard",
    body: "We build for the networks, devices and payment rails our users actually have — to the standard of the best teams anywhere.",
  },
  {
    num: "06",
    title: "Small senior teams",
    body: "The people you meet in the pitch are the people who build your product. No hand-offs to a bench of juniors.",
  },
];

// PLACEHOLDER: replace with the real team, photos and roles.
export const team = [
  { name: "Team Member", role: "Founder & Principal Engineer", initials: "BR" },
  { name: "Team Member", role: "Head of Product Design", initials: "BD" },
  { name: "Team Member", role: "Lead Mobile Engineer", initials: "BM" },
  { name: "Team Member", role: "Cloud & DevOps Lead", initials: "BC" },
];

export const rituals = [
  {
    title: "Kick-off workshop",
    when: "Day 1",
    body: "Goals, users, constraints and how we'll measure success — agreed in writing.",
  },
  {
    title: "Weekly demo",
    when: "Every week",
    body: "30 minutes, live software, real decisions. Recorded for anyone who can't attend.",
  },
  {
    title: "Shared channel",
    when: "Always on",
    body: "Slack or WhatsApp with the whole team — no account-manager middleman.",
  },
  {
    title: "Sprint review",
    when: "Every 2 weeks",
    body: "What shipped, what's next, what's at risk. Priorities are yours to set.",
  },
  {
    title: "Monthly report",
    when: "Monthly",
    body: "Budget, timeline and risks on one page, so leadership is never in the dark.",
  },
];

export const processDetail = [
  {
    num: "01",
    title: "Discover",
    when: "Week 1–2",
    goal: "Agree what we're building, for whom, and what success looks like.",
    activities: [
      "Stakeholder workshops",
      "User interviews",
      "Review of existing systems and data",
      "Technical risk assessment",
    ],
    outputs: ["Product brief", "Prioritised scope", "Architecture outline", "Fixed estimate & timeline"],
  },
  {
    num: "02",
    title: "Design",
    when: "Week 2–5",
    goal: "Make the product real enough to test before it's expensive to change.",
    activities: ["User flows", "Wireframes to high-fidelity UI", "Clickable prototype", "Usability testing"],
    outputs: ["Tested prototype", "Production-ready designs", "Design system"],
  },
  {
    num: "03",
    title: "Build",
    when: "Week 5–14",
    goal: "Ship working software in small, safe steps.",
    activities: ["Two-week sprints", "Code review on every change", "Automated testing", "Weekly live demos"],
    outputs: ["Working software every sprint", "Staging environment", "Test coverage reports"],
  },
  {
    num: "04",
    title: "Launch & grow",
    when: "Launch → ongoing",
    goal: "Go live calmly, then keep improving with real data.",
    activities: ["Launch checklist & load testing", "Monitoring and alerting", "Analytics review", "Roadmap planning"],
    outputs: ["Production launch", "Full code & documentation", "SLA-backed support plan"],
  },
];

export const careers = {
  perks: [
    { title: "Real products", body: "Work that ships to real users, not slide decks." },
    { title: "Senior mentorship", body: "Code review and pairing with engineers who've been doing this for years." },
    { title: "Learning budget", body: "Courses, books and conference tickets, paid for." },
    { title: "Hybrid in Enugu", body: "A studio to work from, with the flexibility to work remotely." },
  ],
  // TODO(content): add real open roles. An empty list shows the "no open roles" state.
  roles: [] as { title: string; type: string; location: string; href: string }[],
};

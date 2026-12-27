// Every word on the home page lives here. Facts come from the CV data in portfolio.ts.

import { PROFILE } from "./portfolio";

export const MITHAQ_DEMO = "https://mithaq.nsmlabs.tech/login?demo=1";
export const SITEMARGIN_DEMO = "https://sitemargin.nsmlabs.tech/login?demo=1";

export const CLINIC_DEMO = "https://clinic.nsmlabs.tech/?demo=1";

export const NAV = [
  { label: "Results", id: "results" },
  { label: "Work", id: "work" },
  { label: "Try it", id: "try" },
  { label: "Services", id: "services" },
  { label: "Story", id: "story" },
];

export const PLACES = [
  { name: "Diyar United Company", logo: "/logos/diyar-wide.svg", role: "AI engineer" },
  { name: "Techfoot", logo: "/logos/techfoot-mark.svg", role: "Backend and AI", word: "Techfoot" },
  { name: "Veloq", logo: "/logos/veloq.png", role: "Agentic AI", word: "Veloq" },
  { name: "Namal University", logo: "/logos/namal.png", role: "Research assistant", word: "Namal" },
  { name: "IEEE Access", logo: "/logos/ieee-wide.svg", role: "Peer reviewer" },
];

export const RESULTS: { number: string; text: string; source: string; href?: string }[] = [
  { number: "22+", text: "agents running in production, for companies in the Gulf and Australia.", source: "Diyar United and Veloq" },
  { number: "5 min", text: "for a compliance review that used to take three hours, with the page to prove it.", source: "Procurement platform, Veloq" },
  { number: "70%", text: "less manual review, because fixed rules check what the model says.", source: "NEBRAS AI 2.0, Diyar United" },
  { number: "1,000", text: "documents read every day, in Arabic and English, at over 90% accuracy.", source: "NEBRAS AI 2.0, Diyar United" },
  { number: "100%", text: "Job Success on Upwork, with the Top Rated Plus badge.", source: "My Upwork profile", href: PROFILE.upwork },
  { number: "4.8", text: "stars on Fiverr, with 36 orders completed.", source: "My Fiverr profile", href: PROFILE.fiverr },
];

export interface Job {
  picture: string;
  title: string;
  who: string;
  text: string;
  href: string;
}

export const JOBS: Job[] = [
  { picture: "sitemargin", title: "Cost control for builders", who: "SiteMargin", text: "Budgets, forecasts and a copilot that asks before it changes a number.", href: "/work/sitemargin" },
  { picture: "mithaq", title: "Contracts that show proof", who: "Mithaq", text: "It scores every clause, and each finding opens the exact spot in the PDF.", href: "/work/mithaq" },
  { picture: "kora", title: "A whole phone team", who: "Kora", text: "Voice agents on the company’s own phone lines, in Arabic and English.", href: "/work/kora" },
  { picture: "clinic", title: "A clinic that picks up", who: "Kora Clinic", text: "It answers patients day and night, books a real slot, and leaves the medical advice to doctors.", href: CLINIC_DEMO },
  { picture: "nebras", title: "Twelve agents, two clouds", who: "NEBRAS AI 2.0, Diyar United", text: "One codebase. One setting moves it from Google Cloud to Azure.", href: "/work/nebras-ai" },
  { picture: "voice", title: "HR and IT by phone", who: "Diyar United", text: "It checks who is calling, finds the answer and does the task on the line.", href: "/work/nebras-ai" },
  { picture: "procurement", title: "Bids, checked", who: "Veloq, Melbourne", text: "Ten agents compare bids with the rules and show the page behind each call.", href: "/work/veloq-procurement" },
  { picture: "spree", title: "Bills that fix themselves", who: "Spree AI, Techfoot", text: "It finds the bill, reverses the late fee and posts the invoice, if you’re allowed to.", href: "/work/spree-ai" },
  { picture: "genetic", title: "Learning from rare things", who: "Scientific Reports, 2025", text: "Evolution makes the missing examples. Up to 12% more accurate than the usual fixes.", href: "/research" },
  { picture: "hand", title: "Hands in 3D", who: "Scientific Reports, 2025", text: "A network that rebuilds a moving hand from a depth camera.", href: "/research" },
];

export interface DeskJob {
  name: string;
  who: string;
  message: string;
  steps: string[];
  ask: string;
  choices: { say: string; reply: string; after: string }[];
  letter: string;
}

// Made-up examples. The page says so too.
export const DESK: DeskJob[] = [
  {
    name: "Contracts", who: "Legal", letter: "a legal team",
    message: "The supplier sent the contract back. Anything we should worry about?",
    steps: ["Read all 38 pages", "Compared each clause with your playbook", "Found it: page 14 removes the liability cap"],
    ask: "The cap is gone. Put it back as a tracked change, or accept it?",
    choices: [
      { say: "Put it back", reply: "Done. The Word file has the cap back in as a tracked change, with a note on page 14.", after: "Contract ready to send." },
      { say: "Accept it", reply: "Noted. I logged that you accepted it, with the page and the date.", after: "Decision on record." },
    ],
  },
  {
    name: "Building site", who: "Project manager", letter: "a construction company",
    message: "Are we still on budget for the second tower?",
    steps: ["Pulled this month’s costs", "Compared them with the plan", "Found it: concrete is running 9% over"],
    ask: "Update the forecast now, or ask the site team first?",
    choices: [
      { say: "Update it", reply: "Forecast updated. The old number is saved next to it, so you can go back.", after: "Forecast is live." },
      { say: "Ask first", reply: "Asked the site team about concrete. The forecast stays as it is until they answer.", after: "Nothing changed yet." },
    ],
  },
  {
    name: "Phone line", who: "Caller", letter: "a support line",
    message: "مرحبا, I’m locked out of my account and my shift starts in ten minutes.",
    steps: ["Answered in the caller’s language", "Checked who is calling", "Found the locked account"],
    ask: "The caller is verified. Unlock it, or send it to a person?",
    choices: [
      { say: "Unlock it", reply: "You’re in. I also sent you a link to set a new password.", after: "Call closed in two minutes." },
      { say: "Send to a person", reply: "Connecting you now. They can already see what happened, so you won’t repeat yourself.", after: "Handed over with notes." },
    ],
  },
  {
    name: "Billing", who: "Customer", letter: "a billing team",
    message: "Why is there a late fee? I paid on Friday.",
    steps: ["Opened the account", "Found the payment", "It arrived Friday, the fee was added Saturday"],
    ask: "The customer is right. Reverse the fee?",
    choices: [
      { say: "Reverse it", reply: "Sorry about that. The fee is gone and a corrected bill is on its way.", after: "Bill corrected." },
      { say: "Look closer", reply: "Thanks for telling us. A colleague is checking this and will write today.", after: "Marked for a person." },
    ],
  },
  {
    name: "HR", who: "Employee", letter: "an HR team",
    message: "Can I carry my leave days into next year?",
    steps: ["Found the leave policy", "Checked your balance: 8 days left", "The policy allows five"],
    ask: "Three days would be lost. Offer to pay them out?",
    choices: [
      { say: "Offer it", reply: "You can carry five days. We can pay out the other three. Shall I start that?", after: "Offer sent." },
      { say: "Just the rule", reply: "You can carry five days. The other three have to be used by December 31.", after: "Answered with the policy page." },
    ],
  },
  {
    name: "Buying", who: "Procurement", letter: "a procurement team",
    message: "Six offers for the new servers. Which ones follow our rules?",
    steps: ["Read all six offers", "Checked each one against the tender", "Two are missing a certificate"],
    ask: "Ask those two for it, or go on with four?",
    choices: [
      { say: "Ask them", reply: "Both suppliers have until Thursday. The other four are ranked and waiting.", after: "Six still in the race." },
      { say: "Go with four", reply: "Four offers ranked. Each score links to the page it came from.", after: "Shortlist ready." },
    ],
  },
];

// One real client review (Upwork, July 2026), then how I build.
export const RULES = [
  { text: "“Sarib did a very good job.”", name: "Olive J.", where: "Client on Upwork, five stars, for a document search prototype" },
  { text: "If an agent can’t show me the page, it doesn’t get to give the answer.", name: "Proof first", where: "Mithaq links every finding to its place in the PDF" },
  { text: "The model can suggest. A person presses the button.", name: "People decide", where: "SiteMargin asks before every change" },
  { text: "Nobody should have to rebuild their software because they changed clouds.", name: "No lock-in", where: "One setting moves NEBRAS AI between Google Cloud and Azure" },
];

export const SERVICES = [
  {
    title: "Agents", want: "build an AI agent",
    text: "Agents that finish a whole job. They read, look things up, do the work, and stop to ask when the decision is yours.",
    proof: [["Diyar United", "12 agents in production, for clients like Kuwait Oil Company."], ["Veloq", "10+ agents for procurement, on Google Cloud."]],
  },
  {
    title: "Voice", want: "put a voice agent on our phones",
    text: "Real phone calls in Arabic and English, on the phone system you already have. Your lines, your rules, your data.",
    proof: [["Kora", "Voice agents for Cisco, Avaya and 3CX lines."], ["Diyar United", "HR and IT calls, running on the client’s own servers."]],
  },
  {
    title: "Papers", want: "make sense of our documents",
    text: "Contracts, scans and forms, turned into answers you can check. Every answer points at the line it came from.",
    proof: [["Mithaq", "Contract review with tracked changes in Word."], ["Diyar United", "1,000 documents a day, in two languages."]],
  },
];

export const STORY = [
  { year: "2021", text: "Computer science at Namal University in Mianwali, Pakistan." },
  { year: "2024", text: "Research assistant in deep learning and computer vision, still a student." },
  { year: "2025", text: "Agents at Veloq. Graduated. Two papers in Scientific Reports. Second place at PSIFI, LUMS. Then billing software at Techfoot." },
  { year: "2026", text: "AI engineer at Diyar United. Twelve agents, two clouds and a phone that answers itself." },
  { year: "Next", text: "Maybe yours. Tell me about the job that eats your day." },
];

export const RESEARCH = [
  { title: "How do you teach a machine about something rare?", text: "You breed more examples. We used a genetic algorithm and beat the usual methods by 8 to 12%.", real: "Optimizing Imbalanced Learning with Genetic Algorithm", where: "Scientific Reports, 2025", href: "https://www.nature.com/articles/s41598-025-09424-x", mark: "Paper" },
  { title: "Can a camera feel the shape of your hand?", text: "Close to it. Watching how each point moves helps rebuild the hand in 3D.", real: "Scene Flow Based Deep Network for Hand Reconstruction Using Depth Images", where: "Scientific Reports, 2025", href: "https://www.nature.com/articles/s41598-025-16821-9", mark: "Paper" },
  { title: "Who checks the papers before you read them?", text: "Sometimes me. I review work on AI, machine learning and computer vision.", real: "Invited peer reviewer", where: "IEEE Access", href: "/research", mark: "Reviewer" },
  { title: "What happens with fifty teams and one deadline?", text: "We came second, at one of Pakistan’s best-known university AI contests.", real: "PSIFI XVI AI Nexus", where: "LUMS, Lahore, 2025", href: "/research", mark: "2nd place" },
];

export const DEMOS = [
  { title: "Run a front desk with Kora Clinic.", text: "A sample clinic with calls, bookings and reminders, in English and Arabic.", href: CLINIC_DEMO },
  { title: "Give a contract to Mithaq.", text: "It finds the risky clause and shows you where it is.", href: MITHAQ_DEMO },
  { title: "Run a building site in SiteMargin.", text: "Sample projects, real maths, and a copilot to argue with.", href: SITEMARGIN_DEMO },
];

export const ANSWERS: [string, string][] = [
  ["Are you a real AI?", "No. I’m a drawing with six answers. The real ones can do a lot more."],
  ["Do you speak Arabic?", "My agents do. They read it, and they answer the phone in it."],
  ["Can I see something live?", "Yes. Kora Clinic, Mithaq and SiteMargin all have a demo you can open right now."],
  ["Will it make things up?", "That’s the part I work on most. Answers come with a source, and fixed rules check them."],
  ["Which cloud do you use?", "Google Cloud or Azure. Or your own servers, if the data can’t leave the building."],
  ["Where is Sarib?", "Islamabad, Pakistan. Working with teams in Kuwait and Australia."],
];

export const WANTS = ["build an AI agent", "put a voice agent on our phones", "make sense of our documents", "look at the AI we already have", "join our team"];

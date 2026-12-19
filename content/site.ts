// All editable text lives here. Layout lives in /components and /app.

export const site = {
  name: "Learnook",
  url: "https://krishnakaranwal21.github.io/iOS-Homeschooling-Website", // GitHub Pages address
  appStoreUrl: "https://apps.apple.com/app/idXXXXXXXXXX", // TODO: set the real App Store link
  appStoreId: "XXXXXXXXXX", // TODO
  supportEmail: "support@learnook.example", // TODO
  title: "Learnook: homeschool planning for NIOS families",
  description:
    "Learnook plans each week around how your child really learns, follows the NIOS syllabus, and connects you with homeschool families nearby. Free on iPhone.",
};

export const nav = {
  links: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Gather", href: "/#gather" },
    { label: "Community", href: "/#community" },
    { label: "Privacy", href: "/#privacy" },
    { label: "Pricing", href: "/#pricing" },
  ],
  cta: "Download",
};

export const hero = {
  title: "Homeschooling, planned for your child.",
  lead: "Learnook plans each week around how your child really learns, follows the NIOS syllabus, and connects you with families nearby.",
  primary: "Download on the App Store",
  secondary: "See how it works",
  trust: "Free to use · Made for NIOS · Your child's learning stays on your phone",
  chips: ["Why this plan: Friday is lighter", "Maya finished 15 of 20 tasks", "NIOS · Level B"],
};

export const planning = {
  id: "how-it-works",
  title: "A week that fits your child",
  lead: "No more starting every Sunday from a blank page.",
  cards: [
    {
      icon: "sparkles",
      title: "Plans around real learning",
      body: "Learnook watches which subjects get done and how long tasks really take, and plans the coming days to fit.",
    },
    {
      icon: "book",
      title: "Follows the NIOS syllabus",
      body: "Every chapter and topic for Level A, B and C, Secondary and Senior Secondary, linked to the official NIOS material, with past question papers.",
    },
    {
      icon: "calendar",
      title: "Ready for the exam",
      body: "Set the exam date; revision gets added near the end, and you're told early if the syllabus won't fit in time.",
    },
  ],
  feedback: {
    title: "Tell it how it went. It listens.",
    why: "Why this plan",
    whyBody: "Friday is lighter because Maya had two long science tasks on Thursday.",
    question: "How did it go?",
    time: ["Quicker", "About right", "Took longer"],
    feel: ["Easy", "Okay", "Hard"],
    note: "Two quick taps after each task. That's all the planner needs.",
  },
};

export const family = {
  title: "Made for real family days",
  lead: "Children get ill. Relatives visit. Festivals happen. The plan bends so you don't have to.",
  points: [
    "One tap for a day off, for a sick day or a holiday.",
    "The whole week shifts, so nothing is lost.",
    "A weekly summary for parents: what went well, and what needs attention.",
    "Gentle habit alerts, like “Maya keeps skipping English”, with a suggestion.",
  ],
};

export const gather = {
  id: "gather",
  title: "Learn together, nearby",
  lead: "Gatherings are small meet-ups hosted by homeschool families in your area.",
  events: [
    { title: "Mini Science Fair", tone: "lilac", icon: "flask", date: "SUN, 27 DEC • 10:00 AM IST", place: "In person · Potheri", host: "Hosted by Meera Iyer", going: "3 going" },
    { title: "Clay & create", tone: "pink", icon: "palette", date: "SAT, 2 JAN • 4:00 PM IST", place: "In person · Guduvanchery", host: "Hosted by Arjun Rao", going: "5 going" },
    { title: "Nature explorers", tone: "mint", icon: "trees", date: "SUN, 10 JAN • 7:30 AM IST", place: "In person · Nandambakkam", host: "Hosted by Fatima Khan", going: "4 going" },
  ],
  points: [
    "Book a place in a couple of taps.",
    "Ask the host a question before you go.",
    "See which families you know are going.",
    "Share photos afterwards.",
  ],
  notification: { title: "Families you know are going", body: "Meera and 2 others will be at Mini Science Fair." },
};

export const community = {
  id: "community",
  title: "Find your people",
  lead: "Homeschooling is easier with other parents nearby who get it.",
  parent: {
    initial: "M",
    name: "Meera Iyer",
    area: "Potheri",
    bio: "Homeschooling two children. Love science walks and board games.",
    chips: ["Space", "Creative play", "Board games"],
    view: "View profile",
    connect: "Connect",
  },
  chat: {
    in: "Are you coming to the science fair on Sunday?",
    out: "Yes! Arya has been building a volcano all week.",
    voice: "0:09",
    photoCaption: "Our volcano",
  },
  points: [
    "Connect with a short note.",
    "Chat one-to-one or in groups.",
    "Share photos and voice messages.",
    "Report and block anything, any time.",
  ],
};

export const widgets = {
  title: "Your day, on your Home Screen",
  lead: "Tick tasks and see what's next without opening the app.",
};

export const privacy = {
  id: "privacy",
  title: "Your child's learning stays with you",
  lead: "Learnook is built for children's data, so we collect as little as we can.",
  points: [
    { icon: "smartphone", title: "Stays on your phone", body: "Learning data stays on your phone. Nothing about your child's learning goes to the cloud unless you turn on Cloud backup." },
    { icon: "eyeoff", title: "No names, no ads, no tracking", body: "Your child's name never goes to any model, and nothing is used for ads. No tracking." },
    { icon: "pin", title: "Only your area is shown", body: "Other parents only see your area, never where you are. You choose whether your profile is shown." },
    { icon: "flag", title: "Report and block, one tap away", body: "The Learnook team reviews every report." },
    { icon: "trash", title: "Delete any time", body: "Delete your account from Settings. Your server data goes with it." },
  ],
  link: "Read our privacy policy",
};

export const pricing = {
  id: "pricing",
  title: "Free to start. Backup if you want it.",
  placeholderNote: "Prices are placeholders until final.",
  free: {
    name: "Learnook",
    price: "Free",
    body: "Planning, syllabus, Gather, Community, Chats and widgets.",
    cta: "Download",
  },
  cloud: {
    name: "Cloud backup",
    price: "₹49 a month",
    alt: "or ₹399 a year",
    badge: "Save 30%",
    trial: "First month free",
    body: "Keep a safe copy of your children's learning and restore it on a new phone.",
    small: "Paid through your Apple ID. Cancel any time in Settings → Apple ID → Subscriptions.",
  },
};

export const faq = {
  title: "Questions parents ask",
  items: [
    { q: "Is Learnook only for NIOS?", a: "Yes. It is built around the NIOS syllabus and exam calendar, so planning, revision and past papers all match what your child will be tested on." },
    { q: "Which levels does it cover?", a: "Open Basic Education Levels A, B and C, plus Secondary and Senior Secondary." },
    { q: "Does it work offline?", a: "Your plan, tasks and syllabus work without internet. Gather, Community and Chats need a connection." },
    { q: "Is my child's data safe?", a: "Learning data stays on your phone. We never send your child's name to any model, never show ads and never track you. Read the privacy policy for the details." },
    { q: "Do I need Cloud backup?", a: "No. Everything works without it. Cloud backup is only for keeping a safe copy and moving to a new phone." },
    { q: "How do gatherings work, and are they safe?", a: "Hosts are parents. You see the area, not an exact address, until a host confirms your place. Every event can be reported, and the Learnook team reviews every report. Please bring your child only to events you feel comfortable with." },
    { q: "Can two parents use it?", a: "Yes. Share the plan with another parent, grandparent or tutor so everyone sees the same week." },
    { q: "How do I delete my account?", a: "Open Settings in the app and choose Delete account. If you no longer have the app, use the request form on the delete account page." },
  ],
};

export const finalCta = {
  title: "Start your first week tonight.",
  lead: "Free on iPhone. No sign-up needed to look around.",
};

export const footer = {
  blurb: "Homeschool planning for NIOS families.",
  links: [
    { label: "Privacy policy", href: "/privacy/" },
    { label: "Terms", href: "/terms/" },
    { label: "Support", href: "/support/" },
    { label: "Child safety", href: "/terms/#child-safety" },
    { label: "Delete my account", href: "/delete-account/" },
    { label: "Press", href: "/support/#press" },
  ],
  made: "Made in India.",
  copyright: `© ${new Date().getFullYear()} Learnook. All rights reserved.`,
  trademark: "Apple, the Apple logo and App Store are trademarks of Apple Inc. NIOS is a separate organisation; Learnook is not run by or endorsed by NIOS.",
};

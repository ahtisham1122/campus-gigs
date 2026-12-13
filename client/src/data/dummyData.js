// data/dummyData.js
// Hardcoded sample data for Module 1. Replaced with real API data in Module 2+.

export const categories = [
  {
    name: "Design",
    icon: "🎨",
    description: "Posters, logos, slide decks, social media graphics and UI mockups.",
  },
  {
    name: "Tutoring",
    icon: "📚",
    description: "One-on-one help with exams, assignments and tricky concepts.",
  },
  {
    name: "Coding",
    icon: "💻",
    description: "Bug fixes, websites, scripts and help with programming projects.",
  },
];

export const dummyGigs = [
  {
    _id: "1",
    title: "Design a poster for our Tech Fest",
    description:
      "Our computing society is hosting a two-day tech fest in Mirpur. We need an A3 poster with the dates, venue, sponsor logos and a registration QR code. Please share two drafts before the final version.",
    category: "Design",
    budget: 800,
    deadline: "2026-12-20",
    skills: ["Figma", "Poster Design", "Typography"],
    status: "Open",
    postedBy: { _id: "u1", name: "Ayesha Khan", university: "MUST Mirpur" },
    proposalCount: 4,
  },
  {
    _id: "2",
    title: "Calculus II tutor for exam prep",
    description:
      "Looking for someone to help me with integration techniques and series before my final exam. Two 1-hour online sessions would be ideal.",
    category: "Tutoring",
    budget: 600,
    deadline: "2026-12-15",
    skills: ["Calculus", "Mathematics"],
    status: "Open",
    postedBy: { _id: "u2", name: "Zain Ahmed", university: "NUST" },
    proposalCount: 2,
  },
  {
    _id: "3",
    title: "Fix bugs in my React to-do app",
    description:
      "My React to-do app is not saving tasks to localStorage correctly and the delete button removes the wrong item. Need someone to fix and explain the bugs.",
    category: "Coding",
    budget: 500,
    deadline: "2026-12-12",
    skills: ["React", "JavaScript"],
    status: "In Progress",
    postedBy: { _id: "u3", name: "Hamza Ali", university: "FAST-NUCES" },
    proposalCount: 6,
  },
  {
    _id: "4",
    title: "Logo for a student startup",
    description:
      "We're starting a lunch delivery service for students in Lahore and need a logo and colour palette for our menu and WhatsApp orders.",
    category: "Design",
    budget: 1200,
    deadline: "2026-12-28",
    skills: ["Illustrator", "Branding", "Logo Design"],
    status: "Open",
    postedBy: { _id: "u4", name: "Maryam Siddiqui", university: "LUMS" },
    proposalCount: 3,
  },
  {
    _id: "5",
    title: "Python script to clean survey data",
    description:
      "I have 2,000 survey responses on student commutes in Islamabad and Rawalpindi. I need a Python script to remove duplicates, standardise dates and summarise the results.",
    category: "Coding",
    budget: 700,
    deadline: "2026-12-18",
    skills: ["Python", "Pandas", "Data Cleaning"],
    status: "Completed",
    postedBy: { _id: "u5", name: "Hira Malik", university: "COMSATS" },
    proposalCount: 5,
  },
  {
    _id: "6",
    title: "Proofread my 15-page project report",
    description:
      "Need someone with strong English skills to proofread my final-year project report for grammar, clarity and consistent formatting.",
    category: "Other",
    budget: 400,
    deadline: "2026-12-10",
    skills: ["Proofreading", "English", "Writing"],
    status: "Open",
    postedBy: { _id: "u6", name: "Bilal Shah", university: "UET Lahore" },
    proposalCount: 1,
  },
];

export const dummyUser = {
  _id: "u1",
  name: "Ayesha Khan",
  email: "ayesha.khan@example.test",
  university: "MUST Mirpur",
  bio: "I'm a final-year student in Mirpur. I design event posters for student societies and can help classmates get started with Figma.",
  skills: ["Figma", "Poster Design", "Branding", "Illustrator", "Canva", "UI Design"],
  avgRating: 4.7,
  ratingCount: 18,
  completedGigs: 21,
  memberSince: "2025-08-01",
};

export const myGigs = [
  { _id: "1", title: "Design a poster for our Tech Fest", budget: 800, proposals: 4, status: "Open" },
  { _id: "7", title: "Edit a 3-minute club promo video", budget: 1000, proposals: 2, status: "In Progress" },
  { _id: "8", title: "Help with a statistics assignment", budget: 300, proposals: 3, status: "Completed" },
];

export const myProposals = [
  { _id: "p1", gigId: "4", gigTitle: "Logo for a student startup", bidAmount: 1100, deliveryDays: 5, status: "Pending" },
  { _id: "p2", gigId: "3", gigTitle: "Fix bugs in my React to-do app", bidAmount: 500, deliveryDays: 2, status: "Accepted" },
  { _id: "p3", gigId: "6", gigTitle: "Proofread my 15-page project report", bidAmount: 350, deliveryDays: 3, status: "Rejected" },
];

export { formatDate, formatCurrency as formatBudget } from "../utils/format.js";

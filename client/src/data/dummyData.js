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
      "Our coding club is hosting a two-day tech fest and we need an eye-catching A3 poster. It should include the event name, dates, venue, sponsor logos and a QR code for registration. Modern, bold style preferred. Please share 2 concept drafts before the final version.",
    category: "Design",
    budget: 800,
    deadline: "2026-12-20",
    skills: ["Figma", "Poster Design", "Typography"],
    status: "Open",
    postedBy: { _id: "u1", name: "Riya Sharma", university: "Delhi University" },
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
    postedBy: { _id: "u2", name: "Arjun Mehta", university: "IIT Bombay" },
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
    postedBy: { _id: "u3", name: "Sneha Iyer", university: "VIT Vellore" },
    proposalCount: 6,
  },
  {
    _id: "4",
    title: "Logo for a student startup",
    description:
      "We're launching a campus food-delivery startup and need a simple, memorable logo with a matching colour palette.",
    category: "Design",
    budget: 1200,
    deadline: "2026-12-28",
    skills: ["Illustrator", "Branding", "Logo Design"],
    status: "Open",
    postedBy: { _id: "u4", name: "Kabir Singh", university: "BITS Pilani" },
    proposalCount: 3,
  },
  {
    _id: "5",
    title: "Python script to clean survey data",
    description:
      "I have a CSV of 2,000 survey responses for my research project. Need a Python script to remove duplicates, fix date formats and output summary stats.",
    category: "Coding",
    budget: 700,
    deadline: "2026-12-18",
    skills: ["Python", "Pandas", "Data Cleaning"],
    status: "Completed",
    postedBy: { _id: "u5", name: "Ananya Rao", university: "Christ University" },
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
    postedBy: { _id: "u6", name: "Dev Patel", university: "NIT Trichy" },
    proposalCount: 1,
  },
];

export const dummyUser = {
  _id: "u1",
  name: "Riya Sharma",
  email: "riya@du.ac.in",
  university: "Delhi University",
  bio: "Final-year B.Des student who loves clean, bold visual design. I've designed posters and branding for 10+ college clubs and events. Also happy to help with Figma basics!",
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

// Small helper used by several pages to show dates nicely
export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// Shows a number as Indian Rupees, e.g. 1200 -> "₹1,200"
export const formatBudget = (amount) => `₹${amount.toLocaleString("en-IN")}`;

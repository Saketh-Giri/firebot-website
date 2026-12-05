export interface Faq {
  question: string;
  answer: string[];
}

export const joinIntro =
  "Explore design, code, marketing, or events at Fremont High. New members start in FTC, and no prior robotics experience is needed.";

export const recruitment = {
  formOpen: false,
  status:
    "The 2026–27 interest form has closed. Contact the team for updates about the next tryout cycle.",
};

export const subteamTags = [
  "Mechanical Design",
  "Manufacturing",
  "Software",
  "Electrical",
  "Business",
  "Marketing",
  "Events",
];

export const faqs: Faq[] = [
  {
    question:
      "Do students need experience or knowledge in robotics to try out?",
    answer: [
      "No. Tryouts look at curiosity, dedication, and alignment with our core values more than prior robotics knowledge.",
    ],
  },
  {
    question: "What are students trying out for?",
    answer: [
      "FTC — technical work, non-technical work, or both. You can still move between subteams during the season.",
    ],
  },
  {
    question: "How do you get into FRC?",
    answer: [
      "Through FTC. After members have gained experience there, mentors invite students who are ready onto Firebots.",
    ],
  },
  {
    question: "When is information sent out about tryouts?",
    answer: [
      "Usually in August and September. Anyone who has filled out the interest form gets the email first.",
    ],
  },
  {
    question: "How do tryouts work?",
    answer: [
      "When registration opens, fill out the interest form to receive details about fall tryouts.",
    ],
  },
];

export const recruitmentFlyer =
  "/images/join-the-team/01-2022-2023-recruitment-flyer.jpg";

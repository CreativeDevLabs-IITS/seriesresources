// Shared content for the Quiz and Answer Key pages, grounded in the report's
// own chapters (Origins, How It Works, Web 1.0/2.0/3.0, The Web Today) so
// both pages stay in sync from a single source.

export const QUIZ_QUESTIONS = [
  {
    prompt: "What does “WWW” stand for?",
    options: ["World Wide Web", "World Web Wire", "Wide World Web", "Web Wide World"],
    answerIndex: 0,
    explanation: "WWW is short for the World Wide Web, the system of linked documents Tim Berners-Lee proposed in 1989.",
  },
  {
    prompt: "Who is credited with inventing the World Wide Web, and where?",
    options: ["Steve Jobs, at Apple", "Tim Berners-Lee, at CERN", "Bill Gates, at Microsoft", "Vint Cerf, at DARPA"],
    answerIndex: 1,
    explanation: "Tim Berners-Lee proposed the Web in 1989 while working at CERN, the European particle physics laboratory.",
  },
  {
    prompt: "In what year did Tim Berners-Lee propose the World Wide Web?",
    options: ["1969", "1983", "1989", "1994"],
    answerIndex: 2,
    explanation: "1969 was ARPANET's first message; 1989 is when Berners-Lee proposed the Web itself at CERN.",
  },
  {
    prompt: "What best describes the difference between “the Internet” and “the Web”?",
    options: [
      "They are two names for exactly the same thing",
      "The Internet is the physical/logical network infrastructure; the Web is a service built on top of it",
      "The Web existed before the Internet",
      "“The Internet” only refers to email",
    ],
    answerIndex: 1,
    explanation: "The report draws this exact distinction: the Internet is the cables, routers, and protocols; the Web is pages, links, and browsers running on top of it.",
  },
  {
    prompt: "What happened in 1969 that is considered a precursor to today's Internet?",
    options: [
      "The first web page was published",
      "ARPANET sent its first message between two computers",
      "The W3C was founded",
      "HTML was invented",
    ],
    answerIndex: 1,
    explanation: "ARPANET's first message in 1969 predates the Web itself by two decades.",
  },
  {
    prompt: "Put the request flow in order: (I) DNS lookup, (II) Browser interprets the URL, (III) Server sends a response, (IV) Request reaches the web server.",
    options: ["II, I, IV, III", "I, II, III, IV", "IV, III, II, I", "II, IV, I, III"],
    answerIndex: 0,
    explanation: "The browser interprets the URL first, DNS then translates the domain to an IP address, the request reaches the server, and only then does the server send its response.",
  },
  {
    prompt: "What does DNS do?",
    options: [
      "Encrypts traffic between browser and server",
      "Translates domain names into IP addresses",
      "Hosts websites directly",
      "Routes email between servers",
    ],
    answerIndex: 1,
    explanation: "The report calls DNS “the Internet's phonebook” — it translates a name like example.com into a numeric IP address.",
  },
  {
    prompt: "Which protocol is used to securely request a web page?",
    options: ["FTP", "SMTP", "HTTPS", "TCP"],
    answerIndex: 2,
    explanation: "HTTPS is HTTP's secure version, used to request and transfer web pages safely.",
  },
  {
    prompt: "Which best describes Web 1.0?",
    options: [
      "A read-write, highly interactive social platform",
      "Static, “read-only” pages with little interactivity",
      "An AI-driven, semantic web",
      "A decentralized, blockchain-based web",
    ],
    answerIndex: 1,
    explanation: "Web 1.0 was the “read-only” era: static HTML pages, one-way communication, little interactivity.",
  },
  {
    prompt: "Which technology or characteristic is most associated with Web 2.0?",
    options: [
      "Dial-up modems and hit counters",
      "Smart contracts and dApps",
      "APIs, AJAX, and user-generated content",
      "Tiled GIF backgrounds",
    ],
    answerIndex: 2,
    explanation: "Web 2.0 introduced APIs and AJAX, enabling dynamic, user-generated content and real two-way interaction.",
  },
  {
    prompt: "Which of these is a Web 1.0-era example mentioned in the report?",
    options: ["YouTube", "GeoCities", "Ethereum", "ChatGPT"],
    answerIndex: 1,
    explanation: "GeoCities is listed as a historical Web 1.0 example, alongside early Yahoo! and Netscape Navigator.",
  },
  {
    prompt: "What are the two overlapping ideas that make up “Web 3.0” in the report?",
    options: [
      "Cloud computing and mobile apps",
      "The Semantic Web and the blockchain-based “Web3” movement",
      "Social media and streaming video",
      "Email and instant messaging",
    ],
    answerIndex: 1,
    explanation: "Web 3.0 is described as two overlapping ideas: Berners-Lee's Semantic Web, and the separate blockchain-based “Web3” movement.",
  },
  {
    prompt: "What is the goal of the Semantic Web vision proposed by Tim Berners-Lee?",
    options: [
      "Replace HTML with video",
      "Give data meaning that machines can understand and reason across",
      "Ban anonymous browsing",
      "Remove the need for browsers",
    ],
    answerIndex: 1,
    explanation: "The Semantic Web aims to give data meaning machines can understand, so software can reason across websites, not just display them.",
  },
  {
    prompt: "How does “User Participation” change from Web 1.0 to Web 2.0?",
    options: [
      "Passive in both generations",
      "Active in Web 1.0, passive in Web 2.0",
      "Passive in Web 1.0 (consume only); active in Web 2.0 (anyone can publish and respond)",
      "Neither generation allows participation",
    ],
    answerIndex: 2,
    explanation: "The comparison table marks Web 1.0 participation as passive (“audiences only consume”) and Web 2.0 as active (“anyone can publish and respond”).",
  },
  {
    prompt: "Which trend is NOT described as part of “The Web Today” in the report?",
    options: [
      "AI-powered services",
      "Cloud-based platforms",
      "Decentralized experiments",
      "Print newspapers replacing websites",
    ],
    answerIndex: 3,
    explanation: "The report lists AI-powered services, cloud platforms, online collaboration, on-demand digital services, and decentralized experiments — not a reversal back to print.",
  },
];

export const SITUATIONAL_QUESTION = {
  scenario:
    "Maria wants to start a small home bakery. She just needs a simple page listing her menu, prices, shop hours, and contact details — updated occasionally by Maria herself. She doesn't need customer accounts, comments, or any way for visitors to interact with each other.",
  prompt:
    "Which generation of the Web — 1.0, 2.0, or 3.0 — best matches the website Maria needs? Identify the generation and explain your answer in 2–3 sentences, referencing at least one specific characteristic from the report.",
};

export const SITUATIONAL_ANSWER_KEY = {
  modelAnswer:
    "Web 1.0 is the best fit. Maria's site is static, author-published, and updated only occasionally by her — exactly the “read-only,” one-way communication the report describes for Web 1.0 — with none of the two-way comments, likes, or collaboration that define Web 2.0, or the AI and decentralization of Web 3.0.",
  gradingNotes:
    "Accept any answer that correctly identifies Web 1.0 and references at least one matching characteristic (static/read-only, one-way, infrequent updates, no user accounts or interaction).",
};

export const ESSAY_QUESTION = {
  prompt:
    "In exactly five (5) sentences, explain how the World Wide Web has evolved from Web 1.0 to Web 3.0, and give one prediction for how it might keep changing over the next decade.",
  points: 5,
};

export const ESSAY_ANSWER_KEY = {
  points: 5,
  rubric: [
    "1 point — Clearly describes Web 1.0 as static, read-only, and one-way (e.g., GeoCities-style pages).",
    "1 point — Clearly describes Web 2.0 as read-write, interactive, and built on user-generated content (e.g., social media, APIs/AJAX).",
    "1 point — Clearly describes Web 3.0 as the Semantic Web and/or the decentralized “Web3” movement (AI, linked data, blockchain).",
    "1 point — Offers one specific, reasonable prediction for how the Web could change in the next decade.",
    "1 point — Response is exactly five sentences and reads as one coherent paragraph rather than five disconnected facts.",
  ],
};

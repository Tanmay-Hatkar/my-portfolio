export const personal = {
  name: "Tanmay Hatkar",
  title: "ML Engineer & Team Lead",
  location: "Toronto",
  email: "tanmay.hats@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanmay-hatkar-82180a190/",
  github: "https://github.com/Tanmay-Hatkar",
};

export type Slug = "supernova" | "hyperfocus" | "sublayer";

export type CaseStudy = {
  slug: Slug;
  name: string;
  kind: string;
  headline: string;
  summary: string;
  links: { label: string; href: string }[];
  facts: { value: string; label: string }[];
  sections: { title: string; body: string[] }[];
  weak: string[];
  stack: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "supernova",
    name: "Supernova",
    kind: "Translation evaluation, VoSyn",
    headline: "The judge gave untranslated text 10 out of 10",
    summary:
      "I lead the team building an English–Mandarin translation pipeline. Before trusting its scores, I broke good translations on purpose to see whether the AI judge would notice.",
    links: [
      {
        label: "Read the public code and findings",
        href: "https://github.com/Tanmay-Hatkar/supernova-multilingual-pipeline",
      },
    ],
    facts: [
      { value: "97", label: "planted-error cases across 7 error types" },
      { value: "6 of 8", label: "swapped names the judge missed, into Mandarin" },
      { value: "+0.38", label: "judged quality out of 10 from choosing a better model, at half the tokens" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "The plan was to keep a language model frozen and let an optimizer rewrite its instructions. An optimizer improves whatever score you give it, and our score came from another AI acting as a judge. If the judge was wrong, we would get better at being wrong.",
        ],
      },
      {
        title: "What broke",
        body: [
          "I handed the judge plain English and called it a Spanish translation. It scored 10 out of 10, six times out of six. Nobody had told it which language to expect, so it correctly noted that the meaning was perfectly preserved.",
          "Naming the target language took detection of that error from 0% to 100%. Simple string checks now also run before the judge, because a rule that can be checked exactly should never be left to a model.",
        ],
      },
      {
        title: "What I measured",
        body: [
          "Automatic prompt optimization looked good while it was tuning, then did not hold up on a sealed test set. I reported it as no gain.",
          "Choosing the translator by comparing models line by line against human subtitles did help. Judged quality rose from 9.03 to 9.41 out of 10, with a 95% confidence interval of +0.19 to +0.62, at half the token cost.",
        ],
      },
    ],
    weak: [
      "The judge still misses most swapped names into Mandarin. A dedicated name check is the obvious next step.",
      "The test sets are small, so the results show which errors are hard to catch, not precise rates.",
    ],
    stack: "Python, DSPy, GEPA, Qwen, LLM-as-a-judge, bootstrap confidence intervals, 690+ automated tests",
  },
  {
    slug: "hyperfocus",
    name: "Hyperfocus",
    kind: "Android app",
    headline: "Plans don't fail because they're bad. They get forgotten.",
    summary:
      "Tell it “I'll start prep at 2:30” and it remembers, reminds you, and steps in if you open a distracting app when you said you'd be working.",
    links: [
      { label: "Try the preview", href: "https://overwatch-ai-seven.vercel.app" },
      { label: "See the code", href: "https://github.com/Tanmay-Hatkar/overwatch-ai" },
    ],
    facts: [
      { value: "600+", label: "backend tests" },
      { value: "40+", label: "written decision records, including the reversals" },
      { value: "3", label: "AI providers in a fallback chain" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "People write a to-do list in the morning and stop looking at it by 11. App blockers don't know your plan, and planners don't step in when you drift. Hyperfocus does both.",
        ],
      },
      {
        title: "What I got wrong",
        body: [
          "I built a web app, browser push notifications, a weekly calendar grid and streaks. Then I removed all of them. The calendar competed with Google Calendar and buried the one idea that was new. Streaks punish exactly the people who need the help.",
          "The Android app is now the only product. Each reversal has a written record of what changed and why.",
        ],
      },
      {
        title: "How it stays reliable",
        body: [
          "One AI call works out what you meant and writes the reply. The model picks from a table of real dates instead of calculating them, and the server checks its answer before saving anything.",
          "Spotting a distracting app happens on the phone, with plain rules and no AI. The Android service that does it can see which app opened, but it cannot read the screen.",
        ],
      },
    ],
    weak: [
      "It is still in active development and built around my own daily use.",
      "It is Android only, and phone makers handle background apps very differently.",
    ],
    stack: "Python, FastAPI, Postgres, React Native, Expo, Kotlin, OpenAI, Groq, Ollama",
  },
  {
    slug: "sublayer",
    name: "Sublayer",
    kind: "AI news for developers",
    headline: "AI writes the draft. Then it has to prove every claim.",
    summary:
      "A live site that explains new AI models, papers and tools at three depths. Every claim in a draft is checked against its source, and I review each story before it goes up.",
    links: [{ label: "Visit sublayer.fyi", href: "https://sublayer.fyi" }],
    facts: [
      { value: "Up to 3", label: "stories drafted and checked each day" },
      { value: "6 of 7", label: "known mistakes the fact-checker caught in testing" },
      { value: "0", label: "stories published without a person approving them" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "AI news is either too shallow or full of formulas. I wanted something a working developer could skim in two minutes or dig into. AI can draft that every day, but it also makes things up.",
        ],
      },
      {
        title: "How a story gets through",
        body: [
          "The writer works only from the original paper or announcement, not from memory. A second pass must quote the source for every claim, and ordinary code confirms that those quotes and numbers really appear there.",
          "The part that reads the internet has no power to change the site. A web page can contain hidden instructions, so its text is treated as information and never as a command.",
        ],
      },
      {
        title: "What broke",
        body: [
          "Early drafts linked to a different project with a similar name, and one put a company's own claim in a headline as if it were fact. I extended the checker to cover links and headlines, then ran the same test again. Both were fixed.",
        ],
      },
    ],
    weak: [
      "One overstated claim still got past the checker, and I corrected it by hand. That is why a person approves every story.",
      "It can draft the same news twice when it arrives from two different links.",
    ],
    stack: "Node.js, Claude, GitHub Actions, Railway, plain HTML, CSS and JavaScript",
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);

export type Job = {
  role: string;
  company: string;
  dates: string;
  /** The one thing to remember. Always visible. */
  summary: string;
  /** Shown when the visitor opens "More details". */
  points: string[];
  tools: string;
  visual: "judge" | "speed" | "street" | "database";
  /** The case study that belongs to this role. */
  feature?: Slug;
  link?: { label: string; href: string };
};

export const experience: Job[] = [
  {
    role: "Machine Learning Engineer, Team Lead",
    company: "VoSyn Technologies, Toronto",
    dates: "May 2026 to now",
    summary:
      "I lead the team building an English–Mandarin translation pipeline. Testing its AI judge with planted errors, I found it gave untranslated text 10 out of 10, and fixed that.",
    visual: "judge",
    link: { label: "Read the Supernova story", href: "/work/supernova" },
    points: [
      "Own the 27-issue roadmap and sprint planning for the Supernova team, and grew its test suite to more than 690 tests.",
      "Built the framework that uses an AI judge to score translations, with held-out test sets and confidence intervals, so we can tell a real improvement from luck.",
      "Chose the translation model through line-by-line comparisons with human subtitles. Judged quality rose from 9.03 to 9.41 out of 10, at half the token cost. I also showed that automatic prompt optimization did not hold up on unseen data.",
    ],
    tools: "Python, LLM-as-a-judge, fault injection, DSPy, Qwen, statistical testing, CI",
    feature: "supernova",
  },
  {
    role: "Machine Learning Engineer",
    company: "VoSyn Technologies, Toronto",
    dates: "Aug 2025 to May 2026",
    summary:
      "I made slow things fast. A 30-minute data job became a plain-English request, and our text-to-speech system now starts speaking six times sooner.",
    visual: "speed",
    points: [
      "Data agent: checks the settings it writes before running the data pipeline, and retries failures. It reached a 99% success rate.",
      "Text-to-speech and voice cloning: added Arabic to a six-language pipeline and cut the delay through thread tuning, quantization and streaming. Also converted a second model, Chatterbox, to ONNX and deployed it with Flask and Docker.",
      "Translation: fine-tuned Qwen3 8B for English–Chinese translation in 6–8 GB of GPU memory. It beat Google Translate on our held-out subtitle test.",
    ],
    tools: "Python, PyTorch, QLoRA, ONNX, FastPitch, HiFi-GAN, OpenVoice, Flask, Docker",
  },
  {
    role: "Research Assistant",
    company: "Lakehead University, Thunder Bay",
    dates: "Mar to Apr 2025",
    summary:
      "I taught a model to label every pixel of a British street, then reused it on German streets, where training took 7 rounds instead of 18. Published at ICMVA 2025.",
    visual: "street",
    points: [
      "Trained and compared three sizes of SegFormer, a model that labels every pixel of a street scene. The best reached 82.4% mIoU on the CamVid dataset.",
      "Reused what the model learned on British streets for German ones. Training took 7 epochs instead of 18, and mIoU rose from 52.08% to 53.42%.",
      "Added confidence heatmaps and Grad-CAM to show where the model is unsure, such as at object edges.",
      "First author of the resulting ICMVA 2025 paper and a follow-up preprint.",
    ],
    tools: "PyTorch, SegFormer, transfer learning, Grad-CAM",
    link: { label: "See the research", href: "/research" },
  },
  {
    role: "Software Engineer",
    company: "BusinessNext, Mumbai",
    dates: "Nov 2022 to May 2023",
    summary:
      "I worked on site at HDFC Bank, on the customer system its branch staff use. Most peak-hour slowdowns traced back to the database, so I fixed the slow queries and moved old data out of the way.",
    visual: "database",
    points: [
      "Ranked slow queries by how long and how often they ran, then added missing indexes and rewrote repeated calls. Database resource use fell 35%.",
      "Built scheduled jobs that archive or purge old records, freeing more than 500 GB. Moving pre-2022 records out of the main tables made some queries up to 90% faster.",
      "Handled live incidents for a bank with over 68 million customers, at 99.9% uptime. Built Python logging tools that, by the team's own estimate, cut troubleshooting time by about 85%.",
    ],
    tools: "Python, SQL, query optimization, monitoring",
  },
];

export const education = {
  degree: "MSc, Computer Science",
  school: "Lakehead University, Thunder Bay",
  dates: "Sep 2023 to May 2025",
  grade: "Graduated with 90.33%.",
  topics:
    "Coursework included machine learning, pattern recognition, computer vision and computer networks.",
};

export const papers = [
  {
    title: "Urban Scene Segmentation and Cross-Dataset Transfer Learning using SegFormer",
    venue: "ICMVA 2025, SPIE",
    href: "https://www.spiedigitallibrary.org/conference-proceedings-of-spie/13734/3078755/Urban-scene-segmentation-and-cross-dataset-transfer-learning-using-SegFormer/10.1117/12.3078755.short",
  },
  {
    title: "Explainable Transfer Learning of Cross-Dataset in Visual Scene Segmentation",
    venue: "Preprint, 2025",
    href: "https://www.preprints.org/manuscript/202511.0283",
  },
];

export const researchCode = "https://github.com/Tanmay-Hatkar/segformer-urban-scene-segmentation";

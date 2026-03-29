export type Highlight = { value: string; label: string };
export type CareerItem = { name: string; years: string; points: string[] };
export type InvestmentItem = { title: string; body: string };
export type CharityItem = {
  year?: string;
  title: string;
  body: string;
  image?: string;
};
export type TimelineItem = { year: string; title: string; body: string };

export const profile = {
  meta: {
    title: "Ella Windsor | Cross-Cultural Investor & Asset Allocation Practitioner",
    description: "The personal website of Ella Windsor: cross-cultural perspective, asset allocation, investment practice, and philanthropy.",
    url: "https://example.com",
    siteName: "Ella Windsor",
    ogImage: "/images/og-placeholder.svg",
    lastUpdated: "2026-03-30",
  },
  person: {
    name: "Ella Windsor",
    title: "Cross-Cultural Investor & Asset Allocation Practitioner",
    email: "lucy198609126@gmail.com",
    linkedin: "#",
    portrait: "/images/home-photo.jpg",
    statement: "I focus on long-term wealth growth and the long-term construction of personal value in an uncertain world.",
    summary: "Everything I do comes down to three things: building cognition, managing risk, and creating value—for myself and for others.",
    success: [
      "Real security is not about how much you own, but whether you can create again under changing circumstances.",
      "Wealth is not just a number. It is optionality, resilience, and the ability to protect the future.",
      "The more uncertain the world becomes, the more I believe in systems, structure, and disciplined judgment."
    ]
  },
  highlights: [
    { value: "2", label: "Cultures shaped my worldview" },
    { value: "$6M", label: "Capital accumulated in 2016" },
    { value: "25%", label: "Stake acquired in Kaffeine" }
  ] as Highlight[],
  education: {
    school: "Shanghai American School · London School of Economics and Political Science",
    years: "1989–2011",
    text: "From an international school environment in Shanghai to the academic system of the London School of Economics, my education shaped a cross-cultural mindset and a structured way of thinking. It gave me early exposure to macroeconomics, financial systems, policy logic, and the ability to understand the world not only through individual stories, but through systems and rules.",
    awards: [
      "Built strong cross-cultural communication skills in a fully international learning environment",
      "Developed independent expression and critical thinking at an early stage",
      "Systematically studied economics, politics, macro structure, and financial systems",
      "Formed an integrated framework for understanding policy, capital markets, and long-term structural change"
    ]
  },
  career: [
    {
      name: "Kleinwort Benson",
      years: "2010–2013 · London, United Kingdom",
      points: [
        "Worked in wealth management as an intern / junior practitioner, supporting asset allocation and wealth management for high-net-worth individuals and families.",
        "Participated in cross-border asset structure design and risk control, gaining first-hand exposure to the logic of European private banking.",
        "This was where I first understood that wealth is not simply earned—it is managed through systems, discipline, and structure."
      ]
    },
    {
      name: "Capital Accumulation & Transition",
      years: "2016 · Europe",
      points: [
        "Exited part of my holdings during a banking M&A process and accumulated approximately USD 6 million in capital.",
        "Completed a major identity shift—from professional participant to capital participant and allocator.",
        "This period taught me that the most meaningful opportunities often emerge during structural change rather than during stable times."
      ]
    },
    {
      name: "LUX MedSpa Brickell",
      years: "2018–Present · Miami, United States",
      points: [
        "Co-invested in the medical aesthetics sector after recognizing the long-term growth driven by immigration trends and consumption upgrading.",
        "Participated in financing, investment decisions, and resource integration while building industry knowledge through international institutional connections.",
        "This was my first systematic step into physical business investing and it showed me that consumer industries run on emotional value and trust systems."
      ]
    },
    {
      name: "Kaffeine",
      years: "2022–Present · London, United Kingdom",
      points: [
        "Acquired a 25% stake in the post-pandemic undervaluation phase with an investment of EUR 1.2 million.",
        "Chose not to interfere with daily operations, instead providing capital support and long-term confidence.",
        "The investment has generated approximately EUR 400,000 in annual stable returns and reinforced a core principle: the best investments are often made when others are afraid."
      ]
    },
    {
      name: "Asset Allocation Transition",
      years: "2020–Present · Financial Markets",
      points: [
        "After experiencing roughly USD 500,000 in losses across real estate and physical businesses during the pandemic, I turned more deeply toward market-based allocation.",
        "I used securities markets to achieve a phase of recovery, regaining roughly 70% within half a year, and later shifted toward more liquid markets such as foreign exchange and gold.",
        "The market ultimately taught me the most important lesson of all: controlling risk matters more than chasing returns."
      ]
    }
  ] as CareerItem[],
  brandStats: [
    "Core values: Build cognition, manage risk, create value",
    "Primary practice: asset allocation and investment strategy",
    "Cross-cultural perspective shaped by Chinese and British educational environments",
    "Long-term focus: certainty through systems in a changing world"
  ],
  investmentText: "My path in investing has never been linear. I have experienced the stability of private banking, the volatility of real assets, the pain of pandemic-era losses, and the disciplined reconstruction that followed. Over time, I shifted from pursuing isolated opportunities to building a coherent framework around asset allocation, liquidity, and risk control. Today, I focus on investment strategy practice designed to preserve resilience while creating long-term value.",
  investments: [
    { title: "Private Banking & Wealth Logic", body: "Early exposure to high-net-worth wealth management taught me that structure and risk control are the foundation of lasting wealth." },
    { title: "Physical Business Investment", body: "Medical aesthetics and consumer-facing businesses revealed how trust, emotion, and repeat demand shape durable commercial value." },
    { title: "Post-Crisis Value Investing", body: "Kaffeine became a case study in entering quality assets during fear rather than chasing popularity in boom cycles." },
    { title: "Liquid Market Allocation", body: "Foreign exchange and gold deepened my understanding that good systems matter more than exciting opportunities." }
  ] as InvestmentItem[],
  charityIntro: "Philanthropy is not separate from wealth; to me, it is one of the clearest expressions of what wealth is ultimately for.",
  charity: [
    {
      title: "Education and Child Support in Africa",
      body: "Long-term support for children in underprivileged African communities, with a focus on education, basic living conditions, and survival resources.",
      image: "/images/charity-1.jpg"
    },
    {
      title: "Field Visit to Sierra Leone",
      body: "Visited Sierra Leone in person to better understand the realities of poverty, water access, and the daily environment affecting children's survival and education.",
      image: "/images/charity-2.jpg"
    },
    {
      title: "Basic Living Resource Support",
      body: "Provided practical support such as food and clean-water-related assistance, while paying attention to children's immediate living needs.",
      image: "/images/charity-3.jpg"
    },
    {
      title: "Education-Focused Assistance",
      body: "Continued to support children's access to education because long-term change begins with learning opportunities.",
      image: "/images/charity-4.jpg"
    },
    {
      title: "Responsibility Through Resource Awareness",
      body: "Seeing children struggle for something as basic as clean water fundamentally changed how I understand resources, dignity, and the responsibility attached to wealth.",
      image: "/images/charity-5.jpg"
    },
    {
      title: "Future Personal Foundation Plan",
      body: "My long-term goal is to establish a personal charitable foundation dedicated to improving education and survival conditions for children.",
      image: "/images/charity-6.jpg"
    }
  ] as CharityItem[],
  givingRule: "Wealth is not only about possession. It is also about responsibility, especially when it can improve a child's chance to learn, survive, and grow.",
  timeline: [
    { year: "1989–2005", title: "Shanghai American School", body: "Developed an international outlook, cross-cultural communication skills, and independent thinking in a fully English-language environment." },
    { year: "2006–2011", title: "London School of Economics", body: "Studied economics and politics while building a structured understanding of macro systems, policy logic, and capital markets." },
    { year: "2010–2013", title: "Kleinwort Benson", body: "Entered wealth management and private banking, supporting high-net-worth asset allocation and cross-border structuring." },
    { year: "2016", title: "Capital Transition", body: "Exited part of my holdings during a structural banking transition and accumulated startup capital of roughly USD 6 million." },
    { year: "2018–Present", title: "LUX MedSpa Brickell", body: "Expanded into physical business investment through the medical aesthetics sector in Miami." },
    { year: "2020–Present", title: "Market Allocation Shift", body: "Moved from stock-focused recovery toward more liquid markets such as FX and gold, with stronger emphasis on risk control." },
    { year: "2022–Present", title: "Kaffeine Investment", body: "Acquired a 25% stake in a high-quality consumer brand during a post-pandemic undervaluation phase." }
  ] as TimelineItem[]
} as const;

export type Profile = typeof profile;

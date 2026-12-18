import type { NavItem, Plan, Faq, Article } from "@/types/content";

export const navItems: NavItem[] = [
  { label: "Overview", href: "/" },
  { label: "Google AI", href: "/about/google-ai-plans" },
  {
    label: "Explore",
    href: "#explore",
    children: [
      { label: "For Daily Tasks", href: "/about/explore/for-daily-tasks" },
      { label: "For Creative Pros", href: "/about/explore/for-creative-pros" },
      { label: "For Business Owners", href: "https://gemini.google/business/", external: true },
    ],
  },
  { label: "Plans & Pricing", href: "/about/plans" },
];

export const cta = { label: "Sign up", href: "https://one.google.com/about/plans" };

export const home = {
  eyebrow: "Google One",
  heroTitle: "More storage and Google AI in one subscription",
  heroBody:
    "More space for what matters, AI that helps you get more done, and everything working together across the Google apps you love.",
  heroCta: { label: "Sign up now", href: "https://one.google.com/about/plans" },
  heroImage: "https://lh3.googleusercontent.com/KacfHpl-EabdGHujk7DPTBlpGzhDt2kn7SDyOsXutsMAMhvIV-hrNxQ3zm3oFpLjCd8c5T_x_9ou8TsuZSNkYEOX83ZN_YQlVPY=e365-pa-nu-s0",
  heroImageAlt: "Man using a tablet with Gemini AI prompts and Google Workspace icons orbiting in a circular path.",
  aiPlansTitle: "Google AI plans",
  aiPlansBody: "More power, more perks, more possibilities.",
  aiPlansNote:
    "Cancel anytime. By subscribing, you agree to terms for Google One, YouTube, and offers. See how Google handles data.",
  storagePlansTitle: "Google storage plans",
  storagePlans: [
    { name: "Lite", price: "", period: "/month", storage: "30 GB storage", description: "", cta: "Get Lite", href: "https://one.google.com/explore-plan/30gb", features: ["30 GB storage"] },
    { name: "Basic", price: "", period: "/month", storage: "100 GB storage", description: "", cta: "Get Basic", href: "https://one.google.com/explore-plan/100gb", features: ["100 GB storage"] },
    { name: "Standard", price: "", period: "/month", storage: "200 GB storage", description: "", cta: "Get Standard", href: "https://one.google.com/explore-plan/200gb", features: ["200 GB storage"] },
  ] as Plan[],
  aiFeatureTitle: "Get the best of Google AI",
  aiFeatureHeadline: "Designed to reach your next breakthrough",
  aiFeatureBody: "Fuel your productivity, creativity, coding, and studying with a Google AI plan.",
  aiFeatureCta: { label: "Get started with Google AI", href: "https://one.google.com/ai" },
  featureBlocks: [
    {
      eyebrow: "Boost productivity with Gemini in your Google apps",
      title: "Breeze through your tasks with Gemini by your side",
      body: "Gemini acts as your personal assistant inside the tools you use every day. Draft documents, organize data, conduct deeper search, and hand off multi-step web tasks to AI, freeing you up to focus on what matters.",
      image: "https://lh3.googleusercontent.com/w0uASAPfyPEUZLYElBNRz-uDt1rtNjkK5b_p8qoqP92TBMMLlNrykq74nD0nfN5wUyyjigv7TwGT0uibNwwrIpZW3ynnOiAnyAPq7w=e365-pa-nu-s0",
      alt: "Man using a tablet with Gemini AI prompts and Google Workspace icons orbiting in a circular path.",
    },
    {
      eyebrow: "Bring your next creative masterpiece to life",
      title: "Let your imagination run wild",
      body: "Bring your ideas to life across video, images, and music with simple prompts. Easily refine your creations until they match your exact vision.",
      image: "https://lh3.googleusercontent.com/iw6sXwWHnQoWSXb2mI0WDFyQYjlElTWj8oE8QmSbjOr09VbTpn0HK0Hxr2Q-xqNOnjSdcOj7CVduKXb7Jg3rWQIBeMkJ1ioigc6TEQ=e365-pa-nu-s0",
      alt: "AI interface featuring a man with falling feathers and a person by a koi pond with a \"What do you want to create?\" prompt.",
    },
    {
      eyebrow: "Code and ship faster with autonomous AI agents",
      title: "Direct AI agents to build and refine your code",
      body: "Guide autonomous agents to plan, develop, and improve your code, then use Google Developer Program benefits to deploy with confidence.",
      image: "https://lh3.googleusercontent.com/Yi033ONUq8U9C9uTEWqrfVx7q8StArV2RvodMWKC1uQqS5uwHNra9RQzIIrL7X_E0H5z4AXoJC80Y_SDA2mqDbnI520VVngAC5jt=e365-pa-nu-s0",
      alt: "AI agent interface with an Agent Manager workspace, a prompt search bar, and a preview of a luxury hotel website.",
    },
  ],
  exploreCta: { label: "Explore all Google AI plan benefits", href: "/about/google-ai-plans" },
  storageSectionTitle: "One place to store all your things",
  storageBlocks: [
    {
      title: "More to store across your apps",
      body: "More room for everything you love. Google One gives you extra storage across Google Photos, Drive, and Gmail — so your photos and videos are backed up, and your files and emails have the space they need.",
      image: "https://lh3.googleusercontent.com/VBx9sy0Dfq56J6sAMMKljwdz4DH-w4lvQR0M5xsGWdaHQhaAvMwfEiZQzjWQRaNwed2aNcGnCDrjO4Nw5whOOo_HnRDN_C0wYvbo=e365-pa-nu-s0",
      alt: "A chart illustration representing storage usage across Google services.",
    },
    {
      title: "Auto device backups for peace of mind",
      body: "Keep what matters most. Google One automatically backs up your photos, videos, contacts, and more — so if you ever switch, break, or lose your device, restoring everything is just a tap away.",
      image: "https://lh3.googleusercontent.com/guoFlSQcLyIDCgddwWPSjIRMFThaxP9xempITOd4o2ywf_Cj6vzsZhf8RChcyQN1eqhWPclLg8QXR-0E7qE5MzgNN1CyWAHd-PAz=e365-pa-nu-s0",
      alt: "An illustration of a Google cloud backup on a phone screen.",
    },
    {
      title: "More than enough room to share",
      body: "Keep your crew covered. With Google One, you can share your storage with up to five others — at no extra cost. Everyone gets their own space, and your content remains private to you, even when you’re sharing storage.",
      image: "https://lh3.googleusercontent.com/YtWbA7QnbAgeaQ9FLiH7k3oYFA4yZSvrUtJ_rkdaiyQUmp_gvYIPm7yqsMRl4m_3cJ5POaV0mvq9GJHQ6HywdPTMjn2T7DSkh0UT=e365-pa-nu-s0",
      alt: "Four profile photos surrounded by Google colors.",
    },
  ],
  perk: {
    eyebrow: "Google AI Pro and AI Ultra subscribers get premium perks",
    title: "Enjoy the entertainment you love with fewer distractions",
    body: "When you get a Google AI Ultra subscription, you’ll also get a YouTube Premium Family plan for no additional cost — enjoy ad-free YouTube and YouTube Music, offline and in the background for you and up to 5 household members. A Google AI Pro subscription comes with YouTube Premium Lite — see fewer ads on most videos, at no extra cost.",
    image: "https://lh3.googleusercontent.com/Psnxb7u_Vl7GwmNawldfgpbQOKcw9c-P97xBT3lzfs5MRJs6u8jtjreY4ju-ChQhDwODKoOqjzR0yOpiacSaEhR_dpxeXgjZF5ee=e365-pa-nu-s0",
    alt: "YouTube app UI with a fitness video on screen",
    cta: { label: "Learn more", href: "https://one.google.com/ai" },
  },
};

export const aiPlans: Plan[] = [
  {
    name: "Google AI Plus",
    price: "", period: "/mo", storage: "400 GB storage",
    description: "Unlock essential tools to boost productivity and more access to Gemini.",
    cta: "Get Plus", href: "https://one.google.com/ai?sc=IgIQAVIGCgQIFxAD", badge: "Includes Gemini 4 Hydrogen",
    features: ["More access to Gemini", "Gemini 4 Hydrogen for everyday help", "Gemini in Gmail", "400 GB of cloud storage"],
  },
  {
    name: "Google AI Pro",
    price: "", period: "/mo", storage: "5 TB storage",
    description: "Get an all-in-one upgrade with expanded access to Gemini and bundled Google subscriptions.",
    cta: "Get Pro", href: "https://one.google.com/ai?sc=IgIQAVIGCgQIJBAD", badge: "Includes Gemini 4 Neon", featured: true,
    features: ["Expanded access to Gemini", "Gemini 4 Neon for deeper analysis", "Gemini in Docs, Sheets, Drive, Slides, and more", "Expanded rate limits in Google Antigravity", "YouTube Premium Lite individual plan included", "5 TB of cloud storage"],
  },
  {
    name: "Google AI Ultra",
    price: "From", period: "/mo", storage: "Starting at 20 TB of storage",
    description: "Get the highest level of access to the best of Google AI and exclusive features.",
    cta: "Get Ultra", href: "https://one.google.com/ai?sc=IgIQAVIGCgQIBxAD", badge: "Includes Gemini 4 Carbon",
    features: ["5x higher usage limits in Gemini than Pro plan", "Gemini 4 Carbon for coding & complex work", "Higher rate limits in Google Antigravity", "Connect to third-party agents (pilot)", "Early access to innovations like Project Genie", "YouTube Premium family plan included", "20 TB of cloud storage"],
  },
];

export const articles: Article[] = [
  { slug: "3-ways-to-use-google-ai-plans", title: "3 ways to use Google's next-gen AI", description: "How to get started with Google’s next-gen AI across everyday tasks, creativity, and more.", image: "https://lh3.googleusercontent.com/S_dHAEU3vp8v5iaiAigi2Bwx233B7ZsgN0sbntUfpSIknJKVBrzEIhy2VCzLa0fPFyUrjzntqFS6ZYf1OaGvhG3qqmQQDC6AWDug=e365-pa-nu-s0", href: "/about/articles/3-ways-to-use-google-ai-plans", readTime: "5 min read" },
  { slug: "google-ai-for-students", title: "Power through this school year and beyond with Google AI", description: "Study smarter with Google AI tools, storage, and features for students.", image: "https://lh3.googleusercontent.com/ls16VQ6TEunRLH1MslvqCNs-g5g1rch8sZWS6cobV7DCVo3XFZ13UEl4wK0f5oJAfITl3UsVlmzOKZdenDjRwtvXP5WM0l0j3Rmm0w=e365-pa-nu-s0", href: "/about/articles/google-ai-for-students", readTime: "3 min read" },
  { slug: "max-out-your-google-storage", title: "Get more value out of Google One storage", description: "Tips to make the most of your cloud storage across Google Photos, Drive, and Gmail.", image: "https://lh3.googleusercontent.com/Noqe_N1l-cYxXN7ASuAc_r-t91R_IqYMZXcQ1b6l_Pkc3e3jmb5XZ8HDVCYa4n5JsguUq7bzAUbq96Uewf97PzNSH8rKK5XGl4Oung=e365-pa-nu-s0", href: "/about/articles/maximize-cloud-storage-with-google-one", readTime: "3 min read" },
  { slug: "google-one-ai-subscription-benefits", title: "What’s new in our Google AI subscriptions", description: "See the latest updates across Google AI plans and benefits.", image: "https://lh3.googleusercontent.com/zNXwn4GFhVh8xZB3LdCy7K038SM4ytnkC58vQplwmAPnqrJYHeA3-TaDxDtW2pXRwXF9oqTjK40dnzZNqyhBq0WyyLqyN88ro6xg=e365-pa-nu-s0", href: "/about/articles/google-one-ai-subscription-benefits", readTime: "2 min read" },
];

export const faqs: Faq[] = [
  { q: "What’s the difference between Google One and Google Drive?", a: "Google Drive is a way to organize your files. Google One is a subscription that gives you more storage across Google Drive, Gmail, and Google Photos." },
  { q: "Can I use Google One if I’m not a member?", a: "You can back up data on your Android or iOS phone, and also clean up space in your Google Account using the storage manager. If you get a Google One plan, you’ll unlock additional features like expanded cloud storage and member benefits." },
  { q: "What’s the difference between Google One cloud storage and the cloud storage that comes with every Google Account?", a: "Every Google Account comes with 15 GB of storage for Google Drive, Gmail, and Google Photos. When you subscribe to Google One, your total storage increases to 100 GB or more depending on the plan you choose — which you can share with up to 5 other people." },
  { q: "What’s the difference between YouTube Premium Family and YouTube Premium Lite plans?", a: "The YouTube Premium Family plan unlocks all of YouTube and YouTube Music ad-free, offline, and in the background for you and up to 5 household members. The YouTube Premium Lite plan is a good fit if you mainly watch creator content; music videos, concerts, and songs may still have ads and won't be available offline or in the background." },
  { q: "What's the difference between Google One and Google Workspace Individual?", a: "Google Workspace Individual includes more premium features to help individual business owners run and grow their businesses. Google One is a consumer subscription plan that gives you more storage across Google Drive, Gmail, and Google Photos, plus extra Google benefits and features." },
  { q: "Who can I share my Google One membership with?", a: "For the Basic plan and above, you can share Google One with up to 5 other people at no extra cost (so 6 total, including you). Everyone gets their own space, and your content remains private to you, even when you’re sharing storage." },
];

export const footerLinks = {
  about: [
    { label: "About Google", href: "https://about.google/" },
    { label: "Google products", href: "https://about.google/products/?tip=conversions" },
    { label: "Privacy", href: "https://policies.google.com/privacy" },
    { label: "Terms", href: "https://policies.google.com/terms" },
  ],
  help: { label: "Help", href: "https://support.google.com/googleone/" },
};

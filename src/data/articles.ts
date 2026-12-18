export type ArticleDetail = {
  slug: string;
  title: string;
  intro: string;
  hero: string;
  heroAlt: string;
  sections: { heading: string; body: string[] }[];
};

export const articleDetails: ArticleDetail[] = [
  {
    slug: "3-ways-to-use-google-ai-plans",
    title: "3 ways to use Google’s next-gen AI",
    intro: "Google AI plans give you more access to Gemini and premium tools that help you get more done across work, school, and creativity.",
    hero: "https://lh3.googleusercontent.com/S_dHAEU3vp8v5iaiAigi2Bwx233B7ZsgN0sbntUfpSIknJKVBrzEIhy2VCzLa0fPFyUrjzntqFS6ZYf1OaGvhG3qqmQQDC6AWDug=e365-pa-nu-s0",
    heroAlt: "Person using Gemini on a phone",
    sections: [
      { heading: "1. Get help with everyday tasks", body: ["Use Gemini to draft messages, summarize long content, plan trips, and organize information faster.", "With more access in Google AI plans, you can keep momentum when you need help the most."] },
      { heading: "2. Create with confidence", body: ["Bring ideas to life with image, video, and music generation tools.", "Explore variations quickly and refine outputs until they match your vision."] },
      { heading: "3. Learn and build", body: ["Use Gemini to understand complex topics, research faster, and support coding or project work.", "Google AI plans combine advanced model access with storage and premium benefits in one subscription."] },
    ],
  },
  {
    slug: "google-ai-for-students",
    title: "Power through this school year and beyond with Google AI",
    intro: "Study smarter with Google AI tools that help you research, write, organize, and stay on track.",
    hero: "https://lh3.googleusercontent.com/ls16VQ6TEunRLH1MslvqCNs-g5g1rch8sZWS6cobV7DCVo3XFZ13UEl4wK0f5oJAfITl3UsVlmzOKZdenDjRwtvXP5WM0l0j3Rmm0w=e365-pa-nu-s0",
    heroAlt: "Student using Google AI tools",
    sections: [
      { heading: "Study support when you need it", body: ["Break down difficult concepts, summarize readings, and get help drafting outlines.", "Use Gemini to move from rough notes to clearer study materials."] },
      { heading: "Stay organized", body: ["Keep assignments, files, and media in one place with cloud storage across Google Photos, Drive, and Gmail.", "Back up important work so it’s there when you switch devices."] },
      { heading: "More room to grow", body: ["Google AI plans pair helpful AI features with extra storage so students can focus on learning."] },
    ],
  },
  {
    slug: "google-one-ai-subscription-benefits",
    title: "What’s new in our Google AI subscriptions",
    intro: "Google AI subscriptions bring together the latest Gemini capabilities, premium benefits, and cloud storage.",
    hero: "https://lh3.googleusercontent.com/zNXwn4GFhVh8xZB3LdCy7K038SM4ytnkC58vQplwmAPnqrJYHeA3-TaDxDtW2pXRwXF9oqTjK40dnzZNqyhBq0WyyLqyN88ro6xg=e365-pa-nu-s0",
    heroAlt: "Google AI subscription collage",
    sections: [
      { heading: "More access to Gemini", body: ["Choose the plan that fits your needs, from everyday help to the highest levels of access for complex work."] },
      { heading: "Benefits that work together", body: ["Google AI plans include storage and selected premium benefits so your tools, files, and AI features are connected."] },
      { heading: "Built for what’s next", body: ["As Google AI evolves, plans continue to add new capabilities and ways to get more done."] },
    ],
  },
  {
    slug: "maximize-cloud-storage-with-google-one",
    title: "Get more value out of Google One storage",
    intro: "Make the most of your Google One plan with storage that works across Google Photos, Drive, and Gmail.",
    hero: "https://lh3.googleusercontent.com/Noqe_N1l-cYxXN7ASuAc_r-t91R_IqYMZXcQ1b6l_Pkc3e3jmb5XZ8HDVCYa4n5JsguUq7bzAUbq96Uewf97PzNSH8rKK5XGl4Oung=e365-pa-nu-s0",
    heroAlt: "Google One storage illustration",
    sections: [
      { heading: "Store everything in one place", body: ["Google One gives you extra storage across Google Photos, Drive, and Gmail so your important content has room to grow."] },
      { heading: "Back up what matters", body: ["Automatic device backup helps keep photos, videos, contacts, and more safe if you switch or lose your device."] },
      { heading: "Share with your family", body: ["Share your plan with up to five other people at no extra cost while keeping everyone’s content private."] },
    ],
  },
];

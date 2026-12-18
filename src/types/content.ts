export type NavItem = { label: string; href: string; external?: boolean; children?: NavItem[] };
export type Plan = { name: string; price: string; period: string; storage: string; description: string; cta: string; href: string; featured?: boolean; badge?: string; features: string[] };
export type Faq = { q: string; a: string };
export type Article = { slug: string; title: string; description: string; image: string; href: string; readTime?: string };

export const BRAND = {
  name: "TAKUMI",
  nameJp: "匠",
  tagline: "時を紡ぐ",
  email: "contact@takumi-watches.jp",
  phone: "+81-3-6284-1968",
  address: "〒104-0061 東京都中央区銀座4-12-8",
  social: {
    instagram: "https://instagram.com/takumi_watches",
    twitter: "https://x.com/takumi_watches",
  },
  founded: 1968,
} as const;

export const NAV_LINKS = [
  { label: "哲学", href: "/#philosophy" },
  { label: "コレクション", href: "/#collection" },
  { label: "匠の技", href: "/#craftsmanship" },
  { label: "歴史", href: "/#heritage" },
  { label: "ご予約", href: "/contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "お問い合わせ", href: "/contact" },
  { label: "プライバシーポリシー", href: "/privacy-policy" },
  { label: "利用規約", href: "/terms" },
] as const;

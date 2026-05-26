import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: `利用規約 | ${BRAND.name}`,
  description: `${BRAND.name}公式サイトの利用条件について。`,
};

const sections = [
  {
    title: "適用範囲",
    body: `本規約は、${BRAND.name}公式サイトの閲覧、来店予約、お問い合わせ、その他本サイト上で提供するサービスの利用に適用されます。`,
  },
  {
    title: "掲載情報について",
    body: "商品仕様、価格、在庫、サービス内容は予告なく変更される場合があります。掲載内容には注意を払っていますが、常に完全性や最新性を保証するものではありません。",
  },
  {
    title: "来店予約",
    body: "来店予約は、確定のご連絡をもって成立します。日時の変更やキャンセルをご希望の場合は、できるだけ早めにご連絡ください。",
  },
  {
    title: "禁止事項",
    body: "本サイトの不正利用、第三者への迷惑行為、虚偽情報の送信、コンテンツの無断転載、システムに過度な負荷を与える行為を禁止します。",
  },
  {
    title: "知的財産権",
    body: `本サイトに掲載される文章、画像、ロゴ、デザイン、その他のコンテンツに関する権利は、${BRAND.name}または正当な権利者に帰属します。`,
  },
  {
    title: "免責事項",
    body: `本サイトの利用により生じた損害について、当社の故意または重過失がある場合を除き、${BRAND.name}は責任を負いません。`,
  },
  {
    title: "準拠法",
    body: "本規約は日本法に準拠します。本サイトに関して紛争が生じた場合、東京地方裁判所を第一審の専属的合意管轄裁判所とします。",
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="TERMS"
      title="利用規約"
      lead="気持ちよくサイトをご利用いただくための、基本的なお約束です。"
      updated="2026年5月26日"
      sections={sections}
    />
  );
}

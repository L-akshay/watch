import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: `プライバシーポリシー | ${BRAND.name}`,
  description: `${BRAND.name}の個人情報の取り扱いについて。`,
};

const sections = [
  {
    title: "個人情報の取得について",
    body: `${BRAND.name}は、お問い合わせ、来店予約、商品に関するご相談の際に、お名前、メールアドレス、電話番号、ご相談内容などを必要な範囲で取得します。`,
  },
  {
    title: "利用目的",
    body: "取得した情報は、お問い合わせへの返信、来店予約の調整、商品やサービスに関するご案内、品質向上のための確認に利用します。目的を超えて利用することはありません。",
  },
  {
    title: "第三者提供",
    body: "法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供しません。配送や保守など業務上必要な委託先には、適切な管理を求めます。",
  },
  {
    title: "安全管理",
    body: "個人情報への不正アクセス、紛失、改ざん、漏えいを防ぐため、必要かつ適切な安全管理措置を行います。",
  },
  {
    title: "開示・訂正・削除",
    body: "ご本人から個人情報の開示、訂正、利用停止、削除を求められた場合、本人確認のうえ、法令に従って対応します。",
  },
  {
    title: "ポリシーの変更",
    body: "本ポリシーは、法令やサービス内容の変更に応じて見直すことがあります。重要な変更がある場合は、本サイト上でお知らせします。",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="PRIVACY"
      title="プライバシーポリシー"
      lead="お客様からお預かりする情報は、時計と同じように、丁寧に扱うべきものだと考えています。"
      updated="2026年5月26日"
      sections={sections}
    />
  );
}

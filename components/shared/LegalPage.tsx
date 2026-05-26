import Link from "next/link";
import { BRAND } from "@/lib/constants";

type LegalSection = {
  title: string;
  body: string;
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <main id="main" className="bg-shironeri pt-28 md:pt-32">
      <section className="asanoha-overlay relative overflow-hidden px-6 py-16 md:px-12 lg:px-20">
        <div className="relative z-10 mx-auto max-w-[980px]">
          <span className="font-jp text-[12px] tracking-[0.32em] text-beni">
            {eyebrow}
          </span>
          <h1 className="mt-5 font-jp text-[42px] font-light leading-tight text-ai md:text-[64px]">
            {title}
          </h1>
          <p className="mt-6 max-w-[680px] text-[15px] leading-relaxed text-ai/68 md:text-[16px]">
            {lead}
          </p>
          <p className="mt-5 font-mono text-[12px] tracking-[0.18em] text-ai/45">
            最終更新日：{updated}
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-[980px] gap-5">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="border border-ai/10 bg-kinu/75 p-6 shadow-[0_18px_60px_-42px_rgba(16,18,20,0.4)] md:p-8"
            >
              <span className="font-mono text-[11px] tracking-[0.28em] text-yamabuki">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 font-jp text-[22px] font-light text-ai md:text-[26px]">
                {section.title}
              </h2>
              <p className="mt-4 whitespace-pre-line text-[14px] leading-relaxed text-ai/68">
                {section.body}
              </p>
            </article>
          ))}

          <div className="mt-6 border-t border-ai/10 pt-8 text-[14px] leading-relaxed text-ai/62">
            内容についてご不明な点がある場合は、
            <Link href="/contact" className="text-beni underline underline-offset-4">
              お問い合わせ
            </Link>
            よりご連絡ください。
            <br />
            {BRAND.name} / {BRAND.email}
          </div>
        </div>
      </section>
    </main>
  );
}

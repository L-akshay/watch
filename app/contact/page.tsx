import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: `お問い合わせ | ${BRAND.name}`,
  description: `${BRAND.name}へのお問い合わせ、来店予約、商品相談はこちら。`,
};

export default function ContactPage() {
  return (
    <main id="main" className="bg-shironeri pt-28 md:pt-32">
      <section className="asanoha-overlay relative overflow-hidden px-6 py-16 md:px-12 lg:px-20">
        <div className="relative z-10 mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <span className="font-jp text-[12px] tracking-[0.32em] text-beni">
              CONTACT
            </span>
            <h1 className="mt-5 font-jp text-[42px] font-light leading-tight text-ai md:text-[64px]">
              お問い合わせ
            </h1>
            <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-ai/68">
              実物をご覧になりたい方、気になるモデルがある方、修理や保証について知りたい方へ。どうぞ気軽にお声がけください。
            </p>

            <div className="mt-10 grid gap-4">
              <div className="border border-ai/10 bg-kinu/70 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 text-yamabuki" />
                  <div>
                    <h2 className="font-jp text-[14px] tracking-[0.18em] text-ai">
                      銀座アトリエ
                    </h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-ai/62">
                      {BRAND.address}
                    </p>
                  </div>
                </div>
              </div>
              <div className="border border-ai/10 bg-kinu/70 p-5">
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 text-yamabuki" />
                  <div>
                    <h2 className="font-jp text-[14px] tracking-[0.18em] text-ai">
                      お電話
                    </h2>
                    <p className="mt-2 font-mono text-[13px] text-ai/62">
                      {BRAND.phone}
                    </p>
                  </div>
                </div>
              </div>
              <div className="border border-ai/10 bg-kinu/70 p-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 text-yamabuki" />
                  <div>
                    <h2 className="font-jp text-[14px] tracking-[0.18em] text-ai">
                      メール
                    </h2>
                    <p className="mt-2 font-mono text-[13px] text-ai/62">
                      {BRAND.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-ai/10 bg-kinari/78 p-6 shadow-[0_24px_80px_-52px_rgba(16,18,20,0.55)] md:p-8">
            <h2 className="font-jp text-[24px] font-light text-ai">
              来店予約・ご相談
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-ai/58">
              送信後、担当者より確認のご連絡を差し上げます。
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

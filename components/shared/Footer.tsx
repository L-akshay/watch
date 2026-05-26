import Link from "next/link";
import { BRAND, FOOTER_LINKS, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="asanoha-footer relative overflow-hidden bg-roiro text-kinari">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yamabuki/60 to-transparent" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr_0.9fr] md:px-12 lg:px-20">
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-baseline gap-3">
            <span className="font-mono text-[15px] tracking-[0.34em]">
              {BRAND.name}
            </span>
            <span className="font-jp text-[22px] text-kinari/70">
              {BRAND.nameJp}
            </span>
          </Link>
          <p className="max-w-[32ch] text-[14px] leading-relaxed text-kinari/62">
            諏訪の静けさと、銀座の手触りをひとつに。時を急がせないための時計をつくっています。
          </p>
          <div className="flex gap-2" aria-hidden>
            <span className="h-1.5 w-8 bg-ai" />
            <span className="h-1.5 w-8 bg-sakura" />
            <span className="h-1.5 w-8 bg-yamabuki" />
            <span className="h-1.5 w-8 bg-rikyu" />
          </div>
        </div>

        <div>
          <h2 className="font-jp text-[13px] tracking-[0.28em] text-gin">
            サイト
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[14px] text-kinari/65 transition-colors hover:text-yamabuki"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-jp text-[13px] tracking-[0.28em] text-gin">
            ご案内
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[14px] text-kinari/65 transition-colors hover:text-yamabuki"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <address className="mt-6 not-italic text-[13px] leading-relaxed text-kinari/55">
            {BRAND.address}
            <br />
            {BRAND.phone}
            <br />
            {BRAND.email}
          </address>
        </div>
      </div>

      <div className="relative z-10 border-t border-kinari/10 px-6 py-5 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 text-[12px] text-kinari/45 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {BRAND.name}. 無断転載を禁じます。</span>
          <span>日本の色、静かな時間、確かな手仕事。</span>
        </div>
      </div>
    </footer>
  );
}

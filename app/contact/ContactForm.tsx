"use client";

import { FormEvent, useState } from "react";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  const [interest, setInterest] = useState("来店予約");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("送信しました", {
      description: "内容を確認し、アトリエよりご連絡いたします。",
    });
    event.currentTarget.reset();
    setInterest("来店予約");
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-[13px] tracking-[0.12em] text-ai/65">
          お名前
          <Input
            required
            name="name"
            placeholder="山田 太郎"
            className="h-12 rounded-none border-ai/15 bg-kinu/80 font-jp"
          />
        </label>
        <label className="grid gap-2 text-[13px] tracking-[0.12em] text-ai/65">
          メールアドレス
          <Input
            required
            type="email"
            name="email"
            placeholder="you@example.com"
            className="h-12 rounded-none border-ai/15 bg-kinu/80 font-mono"
          />
        </label>
      </div>

      <label className="grid gap-2 text-[13px] tracking-[0.12em] text-ai/65">
        ご用件
        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {["来店予約", "商品相談", "修理・保証"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setInterest(item)}
              className={`flex h-11 items-center justify-center border font-jp text-[13px] tracking-[0.18em] transition-all ${
                interest === item
                  ? "border-ai bg-ai text-kinari"
                  : "border-ai/15 bg-kinu/70 text-ai/65 hover:border-ai/35 hover:text-ai"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <input type="hidden" name="interest" value={interest} />
      </label>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-[13px] tracking-[0.12em] text-ai/65">
          お電話番号
          <Input
            name="phone"
            placeholder="090-0000-0000"
            className="h-12 rounded-none border-ai/15 bg-kinu/80 font-mono"
          />
        </label>
        <label className="grid gap-2 text-[13px] tracking-[0.12em] text-ai/65">
          ご希望日
          <Input
            type="date"
            name="date"
            className="h-12 rounded-none border-ai/15 bg-kinu/80 font-mono"
          />
        </label>
      </div>

      <label className="grid gap-2 text-[13px] tracking-[0.12em] text-ai/65">
        メッセージ
        <textarea
          name="message"
          rows={6}
          placeholder="気になるモデルや、ご来店の希望時間などをお書きください。"
          className="w-full resize-none rounded-none border border-ai/15 bg-kinu/80 px-3 py-3 text-[14px] leading-relaxed text-ai outline-none transition-colors placeholder:text-ai/35 focus-visible:border-yamabuki"
        />
      </label>

      <div className="flex flex-col gap-4 border-t border-ai/10 pt-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-4 text-[12px] text-ai/52">
          <span className="inline-flex items-center gap-2">
            <Mail className="h-3.5 w-3.5" />
            48時間以内に返信
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-3.5 w-3.5" />
            予約調整可
          </span>
          <span className="inline-flex items-center gap-2">
            <Phone className="h-3.5 w-3.5" />
            お電話も可能
          </span>
        </div>
        <Button className="h-12 rounded-none bg-ai px-8 font-jp text-[13px] tracking-[0.24em] text-kinari hover:bg-beni">
          送信する
        </Button>
      </div>
    </form>
  );
}

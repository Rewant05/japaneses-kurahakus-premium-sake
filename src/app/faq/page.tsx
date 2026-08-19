import { FadeIn } from "@/components/FadeIn";

export default function FAQPage() {
  const faqs = [
    {
      q: "日本酒の最適な保存方法は？",
      a: "未開封の場合は冷暗所（戸棚やワインセラーなど）で保存してください。当蔵の純米大吟醸や生酒は、冷蔵庫での保存を強くお勧めします。直射日光と急激な温度変化は避けてください。"
    },
    {
      q: "開封後はどれくらい日持ちしますか？",
      a: "開栓後は冷蔵庫で保存し、1〜2週間以内にお召し上がりいただくのが理想的です。時間の経過とともに風味が変化（酸化）していきます。"
    },
    {
      q: "酒蔵見学は行っていますか？",
      a: "はい。酒造りの季節（10月〜3月）には限定的なツアーを開催しています。テイスティングルームは通年で営業しております。詳細は「お問い合わせ」ページよりご連絡ください。"
    },
    {
      q: "海外への発送は可能ですか？",
      a: "現在、海外への直接発送は行っておりませんが、一部の国や地域については正規代理店を通じてご購入いただけます。"
    }
  ];

  return (
    <div className="pt-24 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <FadeIn>
          <div className="text-center mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 block">Questions & Answers</span>
            <h1 className="text-4xl md:text-5xl font-serif mb-6">よくある質問 (FAQ)</h1>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="space-y-12">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-8">
                <h3 className="text-xl font-serif mb-4 text-[#2C2C2C]">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

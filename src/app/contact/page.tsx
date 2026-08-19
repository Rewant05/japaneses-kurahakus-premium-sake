import { FadeIn } from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-32 bg-[#2C2C2C] text-[#F9F8F6] min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 block">Get in Touch</span>
            <h1 className="text-4xl md:text-5xl font-serif mb-6">お問い合わせ</h1>
            <p className="text-gray-400 text-lg">
              商品についてのご質問、酒蔵見学のご予約、お取引に関するお問い合わせなど、お気軽にご連絡ください。
            </p>
          </div>
        </FadeIn>
        
        <div className="grid md:grid-cols-2 gap-16">
          <FadeIn delay={0.2}>
            <div>
              <h2 className="text-2xl font-serif mb-6 text-[#D4AF37]">酒蔵情報</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  <strong className="block text-white text-sm tracking-widest uppercase mb-1">住所</strong>
                  〒940-0000<br />
                  新潟県長岡市雪山町 1-2-3<br />
                  日本
                </p>
                <p>
                  <strong className="block text-white text-sm tracking-widest uppercase mb-1 mt-6">Email</strong>
                  info@kurahaku.jp
                </p>
                <p>
                  <strong className="block text-white text-sm tracking-widest uppercase mb-1 mt-6">電話番号</strong>
                  +81 (0)258-00-0000
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <form className="space-y-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">お名前</label>
                <input type="text" className="w-full bg-transparent border-b border-gray-600 px-0 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">メールアドレス</label>
                <input type="email" className="w-full bg-transparent border-b border-gray-600 px-0 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-gray-600 px-0 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors"></textarea>
              </div>
              <button type="button" className="bg-[#D4AF37] text-[#2C2C2C] px-8 py-3 uppercase tracking-widest text-sm hover:bg-white transition-colors">
                Send Message
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

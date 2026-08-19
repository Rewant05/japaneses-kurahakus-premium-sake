import { FadeIn } from "@/components/FadeIn";

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <FadeIn>
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-serif mb-6">プライバシーポリシー</h1>
            <p className="text-gray-500">最終更新日: 2026年8月13日</p>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <div className="prose prose-stone max-w-none text-gray-600">
            <p>
              蔵白（以下「当蔵」）は、お客様のプライバシーを尊重し、個人情報の保護に努めます。本プライバシーポリシーでは、当蔵のウェブサイト（以下「本サイト」）における情報の収集、利用、共有方法について説明します。
            </p>

            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-10 mb-4">1. 収集する情報</h2>
            <p>
              当蔵は、お問い合わせ、ニュースレターの登録、または商品の購入時に、氏名、メールアドレス、配送先住所、支払い情報などの個人情報を収集する場合があります。
            </p>

            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-10 mb-4">2. 情報の利用目的</h2>
            <p>
              収集した情報は以下の目的で利用されます：
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>ご注文の処理と配送</li>
              <li>お問い合わせへの対応</li>
              <li>ニュースレターやプロモーション情報の送信（同意いただいた場合）</li>
              <li>本サイトのサービス向上のための分析</li>
            </ul>

            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-10 mb-4">3. 情報の共有と開示</h2>
            <p>
              当蔵は、法令に基づく場合や配送業者への委託など、正当な理由がない限り、お客様の個人情報を第三者に販売または共有することはありません。
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

import SimpleTextPage from "@/components/SimpleTextPage";
import { FadeIn } from "@/components/FadeIn";

export default function TermsPage() {
  return (
    <div className="pt-24 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <FadeIn>
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-serif mb-6">利用規約</h1>
            <p className="text-gray-500">最終更新日: 2026年8月13日</p>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <div className="prose prose-stone max-w-none text-gray-600">
            <p>
              この利用規約（以下「本規約」）は、蔵白（以下「当蔵」）が提供するウェブサイトおよびサービスの利用条件を定めるものです。
            </p>

            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-10 mb-4">1. 年齢制限</h2>
            <p>
              当蔵のウェブサイトをご利用いただき、アルコール飲料をご購入いただくには、お客様が居住する国または地域の法定飲酒年齢（日本では20歳以上）に達している必要があります。
            </p>

            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-10 mb-4">2. 著作権と知的財産権</h2>
            <p>
              本ウェブサイトに含まれるすべてのテキスト、画像、ロゴ、デザイン（以下「コンテンツ」）は、当蔵または正当な権利を有する第三者に帰属します。無断での複製、転載、配布を固く禁じます。
            </p>

            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-10 mb-4">3. 免責事項</h2>
            <p>
              当蔵は、本ウェブサイトの正確性および可用性を維持するために合理的な努力を行いますが、エラーや中断がないことを保証するものではありません。
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

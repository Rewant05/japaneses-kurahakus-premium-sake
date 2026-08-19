import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-[#F9F8F6] pt-20 pb-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="text-3xl font-serif tracking-widest uppercase mb-6 inline-block">
            蔵白 - KURAHAKU
          </Link>
          <p className="text-sm text-gray-400 max-w-sm mb-8 leading-relaxed">
            新潟の雪景色と清らかな水から着想を得た、現代のプレミアム日本酒蔵。何世紀にもわたる伝統と、現代のエレガンスを融合させています。
          </p>
          <div className="flex space-x-4">
            {/* Social Icons Placeholders */}
            <a href="#" className="hover:text-[#D4AF37] transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-serif mb-6 text-white">メニュー</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/collection" className="hover:text-[#D4AF37] transition-colors">商品一覧</Link></li>
            <li><Link href="/brewing-process" className="hover:text-[#D4AF37] transition-colors">酒造りの工程</Link></li>
            <li><Link href="/brewery" className="hover:text-[#D4AF37] transition-colors">酒蔵について</Link></li>
            <li><Link href="/journal" className="hover:text-[#D4AF37] transition-colors">お知らせ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif mb-6 text-white">インフォメーション</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">蔵白について</Link></li>
            <li><Link href="/contact" className="hover:text-[#D4AF37] transition-colors">お問い合わせ</Link></li>
            <li><Link href="/faq" className="hover:text-[#D4AF37] transition-colors">よくある質問 (FAQ)</Link></li>
            <li><Link href="/privacy" className="hover:text-[#D4AF37] transition-colors">プライバシーポリシー</Link></li>
            <li><Link href="/terms" className="hover:text-[#D4AF37] transition-colors">利用規約</Link></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} 蔵白酒造. All rights reserved.</p>
        <p className="mt-4 md:mt-0">お酒は20歳になってから。飲酒運転は法律で禁止されています。</p>
      </div>
    </footer>
  );
}

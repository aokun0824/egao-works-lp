import React, { useState, useEffect, useRef } from 'react';
import { 
  Check, MousePointerClick, MessageCircle, ChevronDown, 
  Monitor, Smartphone, Star, Users, Menu, X, RefreshCw, 
  Quote, Gift, Palette, ExternalLink, HelpCircle, Zap, 
  Shield, Frown, AlertCircle, Info 
} from 'lucide-react';

const ASSETS = {
  about: "https://lh3.googleusercontent.com/d/1M9YfSAK7otzxR4Qrcq8p5vuUMmcMlFJV", 
  heroVideo: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/%E5%8B%95%E7%94%BB%E7%B7%A8%E9%9B%86%E6%8C%87%E7%A4%BA%E3%81%A8%E5%AE%8C%E4%BA%86.mp4",
  heroFallback: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
  manga: [
    { id: 1, url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/Gemini_Generated_Image_q5r0krq5r0krq5r0.png" },
    { id: 2, url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/Gemini_Generated_Image_dffl6dffl6dffl6d.png" },
    { id: 3, url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/Gemini_Generated_Image_lywzi6lywzi6lywz.png" },
    { id: 4, url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/Gemini_Generated_Image_gh8z6xgh8z6xgh8z.png" },
  ],
  works: [
    { url: "https://github.com/aokun0824/My-portfolio/raw/refs/heads/main/PixVerse_V5.6_Image_Text_360P_EGAO_Works%E3%82%92%E5%B0%91%E3%81%97%E6%8F%BA%E3%82%89%E3%81%9B.mp4" },
    { url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/Gemini_Generated_Image_1pz4v81pz4v81pz4.png" },
    { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" },
    { url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" },
    { url: "https://images.unsplash.com/photo-1565191999001-551c187427bb?auto=format&fit=crop&w=800&q=80" },
  ],
  designs: [
    { url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/AIVideo_260203_739246ac-49cf-4578-9a87-ee88174da590_0_MiriCanvas.mp4" },
    { url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/AIVideo_260203_91a35875-1a0c-4f7b-8b10-d7fdea33fd43_0_MiriCanvas.mp4" },
    { url: "https://raw.githubusercontent.com/aokun0824/My-portfolio/main/ee5-4e5febbaf94a.jpg" },
    { url: "https://github.com/aokun0824/My-portfolio/raw/refs/heads/main/%E5%8B%95%E7%94%BB%E7%94%9F%E6%88%90%EF%BC%9A%E5%A5%B3%E6%80%A7%E3%81%8B%E3%82%99%E7%89%A9%E3%82%92%E6%B8%A1%E3%81%99.mp4" },
    { url: "https://images.unsplash.com/photo-1550747528-cdb45925b3f7?auto=format&fit=crop&w=400&q=80" },
    { url: "https://images.unsplash.com/photo-1560155016-bd4879ae8f21?auto=format&fit=crop&w=400&q=80" },
    { url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" },
  ]
};

const CalligraphyLogo = ({ className = "" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <div className="absolute inset-0 bg-slate-900 rounded-full scale-110 blur-[1px] opacity-10"></div>
    <div className="relative w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center border-[2px] border-slate-900 shadow-sm">
      <span className="text-[22px] md:text-[26px] font-serif text-slate-900 italic font-black">笑</span>
    </div>
  </div>
);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroVideoRef = useRef(null);
  const uWordUrl = "https://u-word.com/horby/store/storeDetail/134041";
  const lineUrl = "https://line.me/ti/p/HPd1Dij2HA";
  const portfolioUrl = "https://egao-works-portfolio.vercel.app/";

  useEffect(() => {
    if (heroVideoRef.current) heroVideoRef.current.play().catch(() => {});
  }, []);

  const pricingData = [
    { title: <span className="inline-block">動く魔法のアイコン</span>, price: "8,000", description: <span>SNSやLINEで<span className="inline-block">パッと目を引く</span>アニメアイコンです</span>, features: ["キャラデザイン(1案)", "ループアニメ制作", "GIF/MP4形式納品", "設定サポート"], recommend: false, color: "bg-orange-500" },
    { title: <span className="inline-block">ちょうどいいLP作成</span>, price: "50,000", description: <span>お店の強みを<span className="inline-block">1ページに凝縮した</span>スマホ特化の看板です</span>, features: ["スマホ最適化デザイン", "AI文章サポート", "問い合わせフォーム", "ユーワード決済連携"], recommend: true, color: "bg-blue-600" },
    { title: <span className="inline-block">本格Webサイト制作</span>, price: "200,000", description: <span>信頼度を最大化する<span className="inline-block">オーダーメイドの</span>本格ホームページ</span>, features: ["最大5ページ構成", "独自ドメイン対応", "SEO内部対策済み", "リニューアル対応"], recommend: false, color: "bg-purple-600" },
    { title: <span className="inline-block">安心まるごとサポート</span>, price: "10,000", unit: "/ 月額", description: <span>「作って終わり」にしない<span className="inline-block">安心のホームページ</span>保守管理プランです</span>, features: ["月1回の更新代行", "セキュリティチェック", "LINE無制限相談", "トラブル緊急対応"], recommend: false, color: "bg-slate-800" }
  ];

  const freeConsultation = { title: "デジタルの御用聞き", price: "0", unit: "/ 60分", description: "AIの活用からスマホの操作まで。あなたの「これどうやるの？」を笑顔で解決します", features: ["オンライン/対面相談", "AI活用講座", "SNS運用アドバイス", "些細な質問でもOK"], color: "bg-green-600" };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-orange-200 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@900&display=swap');
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes marquee-reverse { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        .animate-marquee { display: flex; width: max-content; animation: marquee 60s linear infinite; }
        .animate-marquee-reverse { display: flex; width: max-content; animation: marquee-reverse 50s linear infinite; }
        .font-shuji { font-family: 'Noto Serif JP', serif; }
      `}</style>

      {/* ナビゲーション */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-[100] border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3">
            <CalligraphyLogo />
            <div className="flex flex-col leading-none">
              <span className="text-lg md:text-[22px] font-black text-[#E67E22] tracking-tighter uppercase">EGAO WORKS</span>
              <span className="text-[9px] md:text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest text-left">ITで、街をもっと笑顔に</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[14px] lg:text-[15px] font-bold text-slate-600">
            <a href="#works" className="hover:text-[#E67E22] transition-colors">作品集</a>
            <a href="#moya" className="hover:text-[#E67E22] transition-colors">解決案</a>
            <a href="#about" className="hover:text-[#E67E22] transition-colors">想い</a>
            <a href="#pricing" className="hover:text-[#E67E22] transition-colors">料金</a>
            <a href={uWordUrl} target="_blank" rel="noopener noreferrer" className="bg-[#E67E22] text-white px-5 py-2 rounded-full hover:bg-orange-600 shadow-md transition-all text-center">お品書き</a>
          </div>
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-6 flex flex-col gap-5 font-bold text-slate-600 shadow-xl">
            <a href="#works" onClick={() => setIsMenuOpen(false)}>作品集</a>
            <a href="#moya" onClick={() => setIsMenuOpen(false)}>お悩み解決</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>想い</a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)}>料金プラン</a>
            <a href={uWordUrl} target="_blank" className="text-orange-500 py-2 border-t border-slate-50">お品書きを見る</a>
          </div>
        )}
      </nav>

      {/* ヒーロー */}
      <header className="relative pt-16 min-h-[80vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <video ref={heroVideoRef} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-50 md:opacity-60" poster={ASSETS.heroFallback}>
            <source src={ASSETS.heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-white/95"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="mb-6 inline-block bg-white/10 backdrop-blur-sm p-1 rounded-full border border-white/20 text-center">
            <div className="bg-white text-[#E67E22] px-4 py-1 rounded-full font-black text-[10px] md:text-xs uppercase tracking-wider text-center">いらっしゃいませ！ 😊</div>
          </div>
          <h1 className="font-shuji text-[28px] sm:text-[40px] md:text-6xl lg:text-[76px] font-black mb-6 md:mb-10 leading-[1.2] md:leading-[1.1] tracking-tighter text-white drop-shadow-2xl text-center">
            看板だけじゃ伝えきれない<br className="hidden sm:block" />
            お店の魅力、動き出します
          </h1>
          <p className="text-sm sm:text-base md:text-xl mb-10 md:mb-12 text-white font-bold max-w-2xl mx-auto drop-shadow-lg px-4 text-center">
            あなたの街のデジタル御用聞き、EGAO WORKS<br />想いをカタチにする魔法をかけにきました
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="bg-[#4ADE80] text-white px-8 md:px-10 py-4 rounded-full font-black text-base md:text-[17px] hover:bg-green-600 shadow-xl transition-all flex items-center gap-2 w-full sm:w-auto justify-center text-center">
              <MessageCircle size={22} /> LINEで無料相談
            </a>
            <a href={portfolioUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-900 px-8 md:px-10 py-4 rounded-full font-black text-base md:text-[17px] hover:bg-slate-50 shadow-xl transition-all flex items-center gap-2 w-full sm:w-auto justify-center text-center">
              <Palette size={22} /> 作品集サイトを見る
            </a>
          </div>
        </div>
      </header>

      {/* 作品集 */}
      <section id="works" className="py-16 md:py-32 bg-white overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-20">
          <h2 className="text-2xl md:text-5xl font-black text-slate-800 tracking-tighter mb-4 text-center">想いをカタチにした作品たち</h2>
          <p className="text-sm md:text-base text-slate-500 font-bold italic text-center">HP、LP、キャラクター…… 丁寧に仕上げます</p>
        </div>
        
        {/* スクロールアニメーション */}
        <div className="relative mb-12">
          <div className="animate-marquee">
            {[...ASSETS.works, ...ASSETS.works].map((work, i) => (
              <div key={i} className="w-[280px] md:w-[500px] mx-3 md:mx-6 group relative rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-100 bg-slate-50 transition-all hover:scale-[1.02]">
                <div className="aspect-[16/10] overflow-hidden">
                  {work.url.toLowerCase().endsWith('.mp4') ? (
                    <video src={work.url} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                  ) : (
                    <img src={work.url} alt="実績" className="w-full h-full object-cover" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ポートフォリオサイトへの大きな誘導ボタン */}
        <div className="max-w-7xl mx-auto px-6 mt-12 mb-16">
          <button 
            onClick={() => window.open(portfolioUrl, '_blank')}
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 md:px-12 py-5 rounded-2xl font-black text-lg md:text-xl hover:bg-slate-800 transition-all shadow-2xl group"
          >
            <ExternalLink className="group-hover:rotate-12 transition-transform" />
            <span>すべての制作実績をサイトで見る</span>
          </button>
        </div>

        <div className="relative">
          <div className="animate-marquee-reverse">
            {[...ASSETS.designs, ...ASSETS.designs].map((design, i) => (
              <div key={i} className="w-[140px] md:w-[240px] mx-3 md:mx-5 group relative aspect-square rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-md border border-orange-50 bg-white transition-all hover:-rotate-2">
                <div className="w-full h-full p-2 md:p-4">
                  {design.url.includes('.mp4') ? (
                    <video src={design.url} autoPlay loop muted playsInline className="w-full h-full object-cover rounded-[1.5rem] md:rounded-[3rem]" />
                  ) : (
                    <img src={design.url} alt="作品" className="w-full h-full object-cover rounded-[1.5rem] md:rounded-[3rem]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* もやもや */}
      <section id="moya" className="py-16 md:py-32 bg-slate-50 px-4 sm:px-6 relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-xl sm:text-3xl md:text-5xl font-shuji font-black mb-12 md:mb-20 inline-block bg-white px-6 md:px-10 py-3 md:py-5 border-2 md:border-4 border-slate-900 shadow-[4px_4px_0_0_rgba(0,0,0,1)] md:shadow-[8px_8px_0_0_rgba(0,0,0,1)] -rotate-1">
            こんな“もやもや”はありませんか？
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-center">
            {ASSETS.manga.map((item, index) => (
              <div key={index} className="bg-white border-2 md:border-4 border-slate-900 aspect-[3/5] overflow-hidden shadow-[4px_4px_0_0_rgba(0,0,0,1)] rounded-xl relative group">
                {item.url.endsWith('.mp4') ? (
                  <video src={item.url} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                ) : (
                  <img src={item.url} alt="お悩み" className="w-full h-full object-cover" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 md:mt-20 px-4">
             <div className="relative group inline-block w-full sm:w-auto">
               <div className="absolute -inset-1 bg-[#E67E22] rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse"></div>
               <div className="relative bg-[#E67E22] text-white font-shuji font-black text-sm sm:text-lg md:text-3xl px-6 md:px-12 py-5 md:py-6 rounded-full shadow-2xl transform transition-transform group-hover:scale-105 active:scale-95 leading-tight text-center">
                 そのもやもや、EGAO WORKSが<br className="md:hidden" />すべて笑顔に変えます！
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* プロフィール */}
      <section id="about" className="py-16 md:py-32 bg-slate-900 text-white overflow-hidden relative text-center">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center md:items-start text-center md:text-left">
            <div className="w-32 h-32 md:w-52 md:h-52 bg-slate-800 rounded-[2.5rem] overflow-hidden border-4 border-slate-700 shadow-2xl flex-shrink-0">
              <img src={ASSETS.about} alt="エンジニア" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div class="text-5xl flex items-center justify-center h-full text-center">👨‍💻</div>'; }} />
            </div>
            <div className="flex-1 text-left text-left text-left text-left">
              <h2 className="text-xl md:text-4xl font-black mb-6 md:mb-8 text-orange-400 leading-tight tracking-tighter text-left">
                現役エンジニアが、あなたの街の<br className="hidden md:block" />
                「デジタル御用聞き」になった理由
              </h2>
              <div className="space-y-4 md:space-y-6 text-slate-300 leading-relaxed text-sm md:text-lg font-bold">
                <p>「素晴らしいお店なのに、もったいない……」</p>
                <p>エンジニアとして活動する中で、そんな場面に何度も出会ってきました。良いサービスはあるのに、デジタルの壁が立ちはだかって魅力が届いていない。<span className="text-white underline decoration-orange-500 decoration-4 underline-offset-4 font-black">お店もお客様も笑顔にしたい</span>想いでEGAO WORKSを立ち上げました</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section id="pricing" className="py-16 md:py-24 bg-orange-50 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 text-center">
            <h2 className="text-2xl md:text-5xl font-black mb-4 md:mb-6 text-orange-600 tracking-tighter text-center">安心の明朗会計プラン</h2>
            <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto font-bold leading-relaxed px-4 text-center">
              すべて定額・コミコミ価格。不安をなくして笑顔で始めましょう
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 md:mb-16 text-center text-center">
            {pricingData.map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 flex flex-col ${plan.recommend ? 'border-orange-500 lg:scale-105 z-10' : 'border-transparent'} p-6 md:p-8 text-center`}>
                {plan.recommend && <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 rounded-bl-xl text-[10px] font-black uppercase text-center">一番人気！</div>}
                <h3 className="text-base md:text-lg font-black mb-4 text-slate-800 text-center">{plan.title}</h3>
                <div className="flex items-baseline mb-6 justify-center">
                  <span className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter text-center">¥{plan.price}</span>
                  <span className="text-slate-500 ml-1 text-xs font-bold text-center">{plan.unit || " (税込)〜"}</span>
                </div>
                <p className="text-slate-600 text-[10px] md:text-[11px] mb-6 md:mb-8 leading-relaxed font-bold h-10 flex items-center justify-center text-center">{plan.description}</p>
                <ul className="space-y-3 mb-8 flex-1 text-left">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start font-black text-slate-700 text-[10px] md:text-xs">
                      <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => window.open(uWordUrl, '_blank')} className={`w-full py-4 rounded-2xl font-black text-white shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-sm ${plan.color} text-center`}>
                  <MousePointerClick size={16} /> 詳細を見る
                </button>
              </div>
            ))}
          </div>
          {/* 御用聞きバナー */}
          <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-lg p-6 md:p-12 border border-slate-100 max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center text-center">
              <div className="flex-1 text-center lg:text-left text-center">
                <div className="inline-flex items-center gap-2 text-green-600 font-black mb-2 uppercase text-xs tracking-tighter text-center">
                  <Zap size={18} /> <span>まずは気軽に相談から！</span>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-4 text-center lg:text-left">{freeConsultation.title}</h3>
                <p className="text-sm md:text-base text-slate-600 mb-6 font-bold leading-relaxed text-center lg:text-left">
                  AIの活用からスマホの操作まで。あなたの「これどうやるの？」を笑顔で解決します
                </p>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {freeConsultation.features.map((f, i) => <span key={i} className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-[10px] md:text-xs font-black text-center">#{f}</span>)}
                </div>
              </div>
              <div className="text-center bg-slate-50 p-6 md:p-8 rounded-3xl min-w-full sm:min-w-[280px] border-2 border-slate-100 text-center text-center">
                <div className="text-xs text-slate-500 mb-1 underline decoration-green-200 font-black text-center">初回相談はここから</div>
                <div className="text-3xl md:text-4xl font-black text-slate-800 mb-4 tracking-tighter text-center">¥{freeConsultation.price}<span className="text-lg text-slate-500 font-bold text-center">{freeConsultation.unit}</span></div>
                <button onClick={() => window.open(lineUrl, '_blank')} className="w-full bg-[#4ADE80] text-white py-4 rounded-2xl font-black hover:bg-green-500 transition-colors shadow-lg flex items-center justify-center gap-2 text-center text-center">
                  <MessageCircle size={20} /> LINEで相談する
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="py-16 bg-slate-900 text-slate-500 px-4 border-t border-slate-800 text-center text-center">
        <div className="mb-8 flex justify-center items-center gap-3">
           <CalligraphyLogo className="scale-90" />
           <span className="text-xl font-black text-slate-100 tracking-tighter italic text-center uppercase">EGAO WORKS</span>
        </div>
        <p className="text-[10px] md:text-sm mb-8 font-bold tracking-wide text-center">© 2026 EGAO WORKS. All Smiles Reserved</p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-[11px] md:text-sm font-black underline decoration-slate-700 underline-offset-8 text-center text-center">
          <a href="#" className="hover:text-slate-300">個人情報保護方針</a>
          <a href={uWordUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">特定商取引法に基づく表記</a>
        </div>
      </footer>
    </div>
  );
};

export default App;

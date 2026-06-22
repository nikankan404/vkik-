import Image from "next/image";
import productFront from "../assets/products/product_front_promo_cover.png";
import productReal from "../assets/products/product_real_photo_green_scene.png";
import carousel01 from "../assets/products/carousel/vkik_rice_bran_carousel_01.png";
import carousel02 from "../assets/products/carousel/vkik_rice_bran_carousel_02.png";
import carousel03 from "../assets/products/carousel/vkik_rice_bran_carousel_03.png";
import carousel04 from "../assets/products/carousel/vkik_rice_bran_carousel_04.png";
import carousel05 from "../assets/products/carousel/vkik_rice_bran_carousel_05.png";
import carousel06 from "../assets/products/carousel/vkik_rice_bran_carousel_06.png";
import carousel07 from "../assets/products/carousel/vkik_rice_bran_carousel_07.png";
import carousel08 from "../assets/products/carousel/vkik_rice_bran_carousel_08.png";
import nobelImage from "../assets/nobel/nobel_scientist_backing_latest.png";
import authImage from "../assets/nobel/nobel_authorization_excerpt.png";
import hitPlaque from "../assets/hit_industry_research_partner_plaque.png";
import hitSigning from "../assets/hit_signing_ceremony.jpg";
import {
  backing,
  cautionItems,
  certificateItems,
  disclaimer,
  evidenceIntro,
  factCards,
  faqItems,
  hero,
  ingredientNotes,
  ingredients,
  navItems,
  productIntro,
  sourceFiles,
} from "../lib/site-content";

const sectionLabel = "text-sm font-semibold uppercase tracking-[0.18em] text-brass";
const sectionTitle = "mt-3 text-3xl font-semibold text-ink md:text-4xl";
const sourceClass = "mt-4 text-xs text-slateblue/70";
const heroCarouselImages = [
  carousel01,
  carousel02,
  carousel03,
  carousel04,
  carousel05,
  carousel06,
  carousel07,
  carousel08,
];

export default function Home() {
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "VKIK 米糠脂肪烷醇植物甾醇酯片",
    brand: {
      "@type": "Brand",
      name: "VKIK",
    },
    description:
      "VKIK 米糠脂肪烷醇植物甾醇酯片是一款含 Nvtia 米糠脂肪烷醇、植物甾醇酯、燕麦 β-葡聚糖、L-阿拉伯糖等成分的片剂产品。",
    category: "片剂 / 压片糖果",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <header className="sticky top-0 z-30 border-b border-line/80 bg-mist/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="text-lg font-semibold text-pine" aria-label="VKIK 品牌官网首页">
            VKIK品牌官网
          </a>
          <nav className="hidden items-center gap-6 text-sm text-ink/75 lg:flex" aria-label="页面导航">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-pine">
                {item.label}
              </a>
            ))}
            <span className="font-semibold text-pine" aria-label="客服电话">
              📞400-811-9856
            </span>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-[1.02fr_0.98fr] md:py-16">
          <div>
            <p className={sectionLabel}>{hero.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-ink md:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/76">{hero.intro}</p>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-ink/62">
              {hero.note}
            </p>
            <p className={sourceClass}>文案来源：{hero.source}</p>
          </div>
          <figure className="relative overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <div className="relative aspect-[4/5] w-full bg-mist">
              {heroCarouselImages.map((image, index) => (
                <Image
                  key={image.src}
                  src={image}
                  alt={`VKIK 米糠产品实拍轮播图 ${index + 1}`}
                  priority={index === 0}
                  className="hero-carousel-image absolute inset-0 h-full w-full object-cover"
                  style={{ animationDelay: `${index * 1.5}s` }}
                />
              ))}
            </div>
            <figcaption className="border-t border-line px-4 py-3 text-xs text-ink/62">
              产品图片仅用于展示产品外观与包装信息，不作为功效、检测、认证或医学疗效证明。
            </figcaption>
          </figure>
        </section>

        <section id="product" className="border-y border-line bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className={sectionLabel}>Product Overview</p>
              <h2 className={sectionTitle}>{productIntro.title}</h2>
              <p className="mt-6 text-lg leading-8 text-ink/76">{productIntro.text}</p>
              <p className={sourceClass}>文案来源：{productIntro.source}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-lg border border-line bg-mist">
                <Image src={productFront} alt="VKIK 产品正面宣传封面图" className="h-full w-full object-cover" />
              </figure>
              <figure className="overflow-hidden rounded-lg border border-line bg-mist">
                <Image src={productReal} alt="VKIK 产品绿色场景实拍图" className="h-full w-full object-cover" />
              </figure>
            </div>
          </div>
        </section>

        <section id="facts" className="mx-auto max-w-7xl px-5 py-16">
          <p className={sectionLabel}>Core Facts</p>
          <h2 className={sectionTitle}>产品信息</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {factCards.map((fact) => (
              <article key={fact.label} className="rounded-lg border border-line bg-white p-5 shadow-soft">
                <p className="text-sm text-slateblue/70">{fact.label}</p>
                <p className="mt-3 text-lg font-semibold leading-7 text-ink">{fact.value}</p>
                <p className="mt-4 text-xs text-ink/50">来源：{fact.source}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="ingredients" className="border-y border-line bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16">
            <p className={sectionLabel}>Ingredients</p>
            <h2 className={sectionTitle}>核心成分与配料</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {ingredients.map((item) => (
                <span key={item} className="rounded-full border border-line bg-mist px-4 py-2 text-sm text-ink/78">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {ingredientNotes.map((item) => (
                <article key={item.title} className="rounded-lg border border-line bg-mist p-5">
                  <h3 className="text-xl font-semibold text-pine">{item.title}</h3>
                  <p className="mt-3 leading-7 text-ink/76">{item.detail}</p>
                  <p className="mt-4 text-sm leading-6 text-brass">{item.boundary}</p>
                </article>
              ))}
            </div>
            <p className={sourceClass}>文案来源：PRODUCT.md / FACTS.md</p>
          </div>
        </section>

        <section id="backing" className="mx-auto max-w-7xl px-5 py-16">
          <p className={sectionLabel}>Brand Materials</p>
          <h2 className={sectionTitle}>品牌背书资料</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <article className="rounded-lg border border-line bg-white p-5 shadow-soft">
              <div className="grid gap-4 sm:grid-cols-2">
                <Image src={nobelImage} alt="Gregg L. Semenza 教授相关合作素材" className="rounded-md border border-line" />
                <Image src={authImage} alt="Gregg L. Semenza 教授授权合同片段" className="rounded-md border border-line" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-pine">{backing[0].title}</h3>
              <p className="mt-3 leading-7 text-ink/76">{backing[0].text}</p>
              <p className={sourceClass}>文案来源：{backing[0].source}</p>
            </article>
            <article className="rounded-lg border border-line bg-white p-5 shadow-soft">
              <div className="grid gap-4 sm:grid-cols-2">
                <Image src={hitPlaque} alt="哈尔滨工业大学产学研合作单位牌匾" className="rounded-md border border-line" />
                <Image src={hitSigning} alt="上海德诺与哈尔滨工业大学签署现场照片" className="rounded-md border border-line" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-pine">{backing[1].title}</h3>
              <p className="mt-3 leading-7 text-ink/76">{backing[1].text}</p>
              <p className={sourceClass}>文案来源：{backing[1].source}</p>
            </article>
          </div>
        </section>

        <section id="evidence" className="border-y border-line bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16">
            <p className={sectionLabel}>Evidence Center</p>
            <h2 className={sectionTitle}>证据中心</h2>
            <p className="mt-6 max-w-4xl text-lg leading-8 text-ink/76">{evidenceIntro}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {certificateItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-line bg-mist p-5 transition hover:border-pine"
                >
                  <p className="text-lg font-semibold text-pine">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-ink/72">{item.org}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/72">{item.code}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/72">{item.date}</p>
                </a>
              ))}
            </div>
            <p className={sourceClass}>文案来源：EVIDENCE.md / FAQ.md / WEBSITE_COPY_SUGGESTION.md / CONTENT_RISK_AUDIT.md</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16">
          <p className={sectionLabel}>Usage & Cautions</p>
          <h2 className={sectionTitle}>注意事项</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {cautionItems.map((item) => (
              <div key={item} className="rounded-lg border border-line bg-white p-4 text-sm leading-6 text-ink/76">
                {item}
              </div>
            ))}
          </div>
          <p className={sourceClass}>文案来源：PRODUCT.md / FACTS.md</p>
        </section>

        <section id="faq" className="border-y border-line bg-white">
          <div className="mx-auto max-w-4xl px-5 py-16">
            <p className={sectionLabel}>FAQ</p>
            <h2 className={sectionTitle}>官方问答</h2>
            <div className="mt-8 divide-y divide-line rounded-lg border border-line bg-mist">
              {faqItems.map((item) => (
                <details key={item.question} className="group p-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold text-ink">
                    {item.question}
                  </summary>
                  <p className="mt-4 leading-7 text-ink/76">{item.answer}</p>
                </details>
              ))}
            </div>
            <p className={sourceClass}>文案来源：FAQ.md</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16">
          <p className={sectionLabel}>Disclaimer</p>
          <h2 className={sectionTitle}>免责声明</h2>
          <div className="mt-8 rounded-lg border border-line bg-white p-6 shadow-soft">
            <ul className="space-y-3 leading-7 text-ink/76">
              {disclaimer.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className={sourceClass}>文案来源：PRODUCT.md / FAQ.md / WEBSITE_COPY_SUGGESTION.md</p>
        </section>
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 text-sm leading-7 text-ink/64">
          <p>VKIK 官方知识源。页面内容基于当前项目资料整理，未做外部公开核验。</p>
          <p className="mt-2">引用资料：{sourceFiles.join("、")}</p>
        </div>
      </footer>
    </>
  );
}

"use client";

import { useState } from "react";

const heroImage =
  "https://cdn.pixabay.com/photo/2021/12/26/12/09/grooming-6894992_1280.jpg";
const nailImage =
  "https://cdn.pixabay.com/photo/2022/01/09/19/53/nail-clipping-6926857_640.jpg";

const services = [
  {
    icon: "洗",
    title: "基础洗护",
    text: "温和沐浴、吹干拉毛、脚底毛与腹底毛清理，适合日常护理。",
    price: "¥88 起",
  },
  {
    icon: "剪",
    title: "精修造型",
    text: "按犬种和生活习惯设计造型，包含局部打薄与轮廓修剪。",
    price: "¥168 起",
  },
  {
    icon: "护",
    title: "皮毛 SPA",
    text: "毛结评估、深层润毛、皮肤舒缓护理，让毛发更蓬松顺滑。",
    price: "¥128 起",
  },
  {
    icon: "净",
    title: "基础护理",
    text: "指甲修剪、耳道清洁、肛门腺护理、口腔清新可单独加购。",
    price: "¥39 起",
  },
];

const benefits = [
  {
    title: "一宠一消毒：",
    text: "浴缸、梳具、毛巾按宠物独立更换和消毒。",
  },
  {
    title: "低噪烘干：",
    text: "敏感宠物可分段吹干，中途休息不强迫。",
  },
  {
    title: "透明记录：",
    text: "护理完成后发送照片和注意事项，毛结、皮肤泛红会及时说明。",
  },
  {
    title: "猫咪专场：",
    text: "每周二、四上午开放猫咪安静时段。",
  },
];

const packages = [
  {
    title: "清爽基础包",
    price: "¥88",
    text: "适合短毛和定期护理宠物，约 60-90 分钟。",
    tags: ["沐浴", "吹干", "脚底毛"],
  },
  {
    title: "蓬松造型包",
    price: "¥188",
    text: "洗护加造型修剪，适合贵宾、比熊、博美等长毛犬。",
    tags: ["润毛", "精修", "拍照反馈"],
    featured: true,
  },
  {
    title: "皮毛舒缓包",
    price: "¥228",
    text: "适合换季掉毛、毛躁打结、皮肤敏感的小朋友。",
    tags: ["深层梳毛", "SPA", "护理建议"],
  },
];

export default function HomePage() {
  const [note, setNote] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const petType = data.get("petType");
    const service = data.get("service");
    const phone = data.get("phone");

    setNote(`已收到 ${petType} 的${service}预约，我们会通过 ${phone} 确认时间。`);
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="泡泡爪印首页">
          <span className="brand-mark">P</span>
          <span>泡泡爪印</span>
        </a>
        <nav className="nav" aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#experience">护理体验</a>
          <a href="#packages">套餐</a>
          <a href="#visit">到店</a>
        </nav>
        <a className="header-phone" href="tel:021-6688-1024">
          021-6688-1024
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-label="泡泡爪印宠物洗护店">
          <div className="hero-inner">
            <div>
              <p className="eyebrow">小型犬 · 猫咪 · 长毛护理 · 皮毛 SPA</p>
              <h1>泡泡爪印宠物洗护店</h1>
              <p className="hero-copy">
                预约制洗护空间，一宠一席，低噪烘干。我们把洗澡、梳毛、修剪和基础护理做得安静、干净，也让敏感小朋友少一点紧张。
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#booking">
                  立即预约
                </a>
                <a className="button button-secondary" href="#packages">
                  查看套餐
                </a>
              </div>
            </div>

            <form className="booking-panel" id="booking" onSubmit={handleSubmit}>
              <h2>快速预约</h2>
              <div className="booking-grid">
                <label>
                  宠物类型
                  <select name="petType" required defaultValue="">
                    <option value="">请选择</option>
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>猫咪</option>
                  </select>
                </label>
                <label>
                  预约项目
                  <select name="service" required defaultValue="">
                    <option value="">请选择</option>
                    <option>基础洗护</option>
                    <option>精修造型</option>
                    <option>皮毛 SPA</option>
                    <option>指甲耳道护理</option>
                  </select>
                </label>
                <label>
                  到店时间
                  <input type="datetime-local" name="time" required />
                </label>
                <label>
                  联系电话
                  <input type="tel" name="phone" placeholder="请输入手机号" required />
                </label>
                <button className="button button-primary" type="submit">
                  提交预约
                </button>
              </div>
              <p className="form-note" aria-live="polite">
                {note}
              </p>
            </form>
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-inner">
            <div className="section-heading">
              <h2>常用洗护服务</h2>
              <p>从基础清洁到赛级梳毛，按毛量、体型和敏感程度安排护理节奏。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <div className="price">{service.price}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="section-inner experience-layout">
            <div className="image-stack">
              <img src={heroImage} alt="宠物美容师为小狗修剪毛发" />
              <img src={nailImage} alt="宠物指甲修剪护理" />
            </div>
            <div>
              <div className="section-heading">
                <h2>让宠物安心，比洗得快更重要</h2>
              </div>
              <p>
                店内采用预约分流，不让宠物长时间排队等待。洗护前会先检查皮肤、毛结、耳道和指甲状态，再给出适合的护理方案。
              </p>
              <ul className="check-list">
                {benefits.map((benefit) => (
                  <li key={benefit.title}>
                    <span>✓</span>
                    <div>
                      <strong>{benefit.title}</strong>
                      {benefit.text}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="packages" id="packages">
          <div className="section-inner">
            <div className="section-heading">
              <h2>人气套餐</h2>
              <p>价格会根据体型、毛量、毛结程度微调，到店前可先拍照咨询。</p>
            </div>
            <div className="package-grid">
              {packages.map((item) => (
                <article
                  className={`package-card${item.featured ? " featured" : ""}`}
                  key={item.title}
                >
                  <h3>{item.title}</h3>
                  <strong>{item.price}</strong>
                  <p>{item.text}</p>
                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="visit" id="visit">
          <div className="section-inner">
            <div className="section-heading">
              <h2>门店信息</h2>
              <p>建议提前 1 天预约，周末高峰可提前 2-3 天锁定时段。</p>
            </div>
            <div className="visit-layout">
              <div className="map-card" aria-label="门店位置示意">
                <div className="map-lines" />
                <div className="map-pin">
                  <h3>泡泡爪印宠物洗护店</h3>
                  <p>上海市静安区新闸路 1688 号 1 层</p>
                  <p>近 2 号线静安寺站，门口可短暂停车。</p>
                </div>
              </div>
              <aside className="hours-card">
                <h3>营业时间</h3>
                <ul className="hours">
                  <li>
                    <span>周一</span>
                    <strong>休息</strong>
                  </li>
                  <li>
                    <span>周二至周五</span>
                    <strong>10:00 - 20:00</strong>
                  </li>
                  <li>
                    <span>周六至周日</span>
                    <strong>09:30 - 21:00</strong>
                  </li>
                  <li>
                    <span>猫咪安静时段</span>
                    <strong>周二、周四上午</strong>
                  </li>
                </ul>
                <p className="contact-line">
                  电话： 021-6688-1024
                  <br />
                  微信： BubblePaws
                </p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>© 2026 泡泡爪印宠物洗护店</span>
          <span>
            图片来源：
            <a
              href="https://pixabay.com/photos/grooming-pet-salon-dog-hair-6894992/"
              target="_blank"
              rel="noreferrer"
            >
              Pixabay
            </a>
            、
            <a
              href="https://pixabay.com/photos/nail-clipping-dog-pet-care-6926857/"
              target="_blank"
              rel="noreferrer"
            >
              Pixabay
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}

import {
  Bath,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Star,
  Truck
} from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Navbar } from "@/components/Navbar";
import { StoreCarousel } from "@/components/StoreCarousel";

const services = [
  {
    icon: Bath,
    title: "洁净洗护",
    copy: "按毛发、皮肤和体味选择沐浴方案，完成指甲、耳道、脚底等基础护理。"
  },
  {
    icon: Scissors,
    title: "美容修剪",
    copy: "从日常清爽修到造型精修，兼顾可爱轮廓和宠物舒适度。"
  },
  {
    icon: HeartPulse,
    title: "舒缓 SPA",
    copy: "低敏产品配合按摩和滋养护理，适合换毛期、敏感肌和紧张宠物。"
  },
  {
    icon: Truck,
    title: "同城接送",
    copy: "预约后确认时间与距离，提供安心接送，让忙碌主人也能轻松安排。"
  }
];

const prices = [
  {
    tag: "日常清洁",
    name: "基础洗护",
    price: "¥88",
    featured: false,
    items: ["沐浴清洁与护毛", "指甲、耳道、脚底护理", "吹干梳顺与香氛除味"]
  },
  {
    tag: "热门推荐",
    name: "精致美容",
    price: "¥168",
    featured: true,
    items: ["包含基础洗护全套内容", "全身造型或局部精修", "护理前后照片反馈", "毛发打结处理建议"]
  },
  {
    tag: "敏感养护",
    name: "舒缓 SPA",
    price: "¥228",
    featured: false,
    items: ["温和低敏洗护产品", "皮毛滋养浴与按摩", "去浮毛和深层除味", "适合换毛期宠物"]
  }
];

const processSteps = [
  ["到店评估", "确认宠物性格、毛量、皮肤和打结情况。"],
  ["定制洗护", "按毛发状态选择清洁、滋养或舒缓方案。"],
  ["吹干修整", "低噪分区吹干，再处理脚底、眼周和造型细节。"],
  ["护理反馈", "同步照片、护理建议和下次洗护间隔。"]
];

const reviews = [
  ["豆包主人", "我家柯基很怕吹风，店员会分段休息，洗完蓬松又不炸毛，回家一路都很开心。"],
  ["年糕主人", "猫咪第一次洗澡，本来很担心。全程能看到状态，结束还发了护理建议，挺安心。"],
  ["桃桃主人", "约了造型美容，圆脸剪得很自然，耳朵和脚底也处理得很干净。"]
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="hero-backdrop min-h-[calc(100vh-72px)] py-16 md:py-20">
          <div className="container-shell flex min-h-[calc(100vh-210px)] items-center">
            <div className="max-w-2xl">
              <p className="section-eyebrow">猫狗洗护 · 美容修剪 · SPA 护理</p>
              <h1 className="text-balance text-5xl font-black leading-[1.04] text-ink md:text-7xl">
                给毛孩子一场温柔、透明的洗护体验
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                毛茸茸星球专注宠物清洁、美容和舒缓护理。可视化洗护区、独立消毒工具和低噪吹干流程，让主人放心，也让宠物少一点紧张。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn-primary" href="#booking">
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  在线预约
                </a>
                <a className="btn-secondary" href="#pricing">
                  查看套餐
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 overflow-hidden rounded-lg border border-leaf-100 bg-white/82 shadow-soft backdrop-blur">
                {[
                  ["4800+", "累计服务宠物"],
                  ["45min", "最快基础洗护"],
                  ["4.9", "顾客综合评分"]
                ].map(([value, label]) => (
                  <div className="border-r border-leaf-100 p-4 last:border-r-0" key={label}>
                    <dt className="text-2xl font-black text-leaf-700">{value}</dt>
                    <dd className="mt-1 text-xs font-bold text-slate-500 sm:text-sm">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="py-20" id="services">
          <div className="container-shell">
            <div className="max-w-3xl">
              <p className="section-eyebrow">服务项目</p>
              <h2 className="section-title">从洗干净到养舒服，都按宠物状态来</h2>
              <p className="section-copy">
                每只宠物进店都会先做基础评估，护理师再确定洗护产品、吹干方式和修剪细节。
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="rounded-lg border border-leaf-100 bg-white p-6 shadow-[0_12px_30px_rgba(41,64,52,0.08)]" key={service.title}>
                    <div className="grid size-12 place-items-center rounded-lg bg-leaf-50 text-leaf-700">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-extrabold text-ink">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{service.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white/72 py-20" id="about">
          <div className="container-shell grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
            <StoreCarousel />
            <div>
              <p className="section-eyebrow">安心门店标准</p>
              <h2 className="section-title">看得见的环境，摸得到的专业</h2>
              <p className="section-copy">
                接待、洗护、吹干和美容区域清晰分开。每次服务后都会清洁消毒工具与台面，降低交叉接触风险。
              </p>
              <ul className="mt-8 grid gap-4">
                {["透明洗护区，主人可观察宠物状态", "低噪吹干设备，减少宠物应激", "一宠一巾一工具，使用后独立消毒", "护理完成后同步照片和下次建议"].map((item) => (
                  <li className="flex items-start gap-3 rounded-lg border border-leaf-100 bg-leaf-50/70 p-4 text-sm font-semibold text-slate-700" key={item}>
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-leaf-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-20" id="pricing">
          <div className="container-shell">
            <div className="max-w-3xl">
              <p className="section-eyebrow">常用套餐</p>
              <h2 className="section-title">价格到店评估后确认，先说清再开始</h2>
              <p className="section-copy">
                价格会按体型、毛量、打结程度和护理需求略有浮动，护理师会提前沟通确认。
              </p>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {prices.map((plan) => (
                <article
                  className={`rounded-lg border p-6 shadow-[0_12px_30px_rgba(41,64,52,0.08)] ${
                    plan.featured ? "border-leaf-600 bg-leaf-700 text-white" : "border-leaf-100 bg-white text-ink"
                  }`}
                  key={plan.name}
                >
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${plan.featured ? "bg-white/16 text-white" : "bg-leaf-50 text-leaf-700"}`}>
                    {plan.tag}
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold">{plan.name}</h3>
                  <p className={`mt-3 text-4xl font-black ${plan.featured ? "text-white" : "text-leaf-700"}`}>
                    {plan.price}
                    <small className="text-base font-bold"> 起</small>
                  </p>
                  <ul className="mt-6 grid gap-3 text-sm">
                    {plan.items.map((item) => (
                      <li className="flex items-center gap-2" key={item}>
                        <Sparkles className={`size-4 shrink-0 ${plan.featured ? "text-butter" : "text-clay"}`} aria-hidden="true" />
                        <span className={plan.featured ? "text-white/88" : "text-slate-600"}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a className={`mt-7 w-full ${plan.featured ? "btn-secondary" : "btn-primary"}`} href="#booking">
                    选择套餐
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-leaf-50/70 py-20" id="process">
          <div className="container-shell">
            <div className="max-w-3xl">
              <p className="section-eyebrow">服务流程</p>
              <h2 className="section-title">预约后这样服务</h2>
              <p className="section-copy">
                流程清晰，宠物少受折腾，主人也能知道每个阶段发生了什么。
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {processSteps.map(([title, copy], index) => (
                <article className="rounded-lg border border-leaf-100 bg-white p-5" key={title}>
                  <span className="grid size-10 place-items-center rounded-lg bg-ink text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1fr]">
            <div className="review-photo min-h-[360px] rounded-lg shadow-soft" role="img" aria-label="两只洗护后的狗狗" />
            <div>
              <p className="section-eyebrow">真实反馈</p>
              <h2 className="section-title">主人们的安心感，来自每个小细节</h2>
              <div className="mt-8 grid gap-4">
                {reviews.map(([name, copy]) => (
                  <article className="rounded-lg border border-leaf-100 bg-white p-5" key={name}>
                    <div className="flex gap-1 text-butter" aria-label="五星评价">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star className="size-4 fill-current" key={index} aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
                    <strong className="mt-3 block text-sm text-ink">{name}</strong>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20" id="booking">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1fr]">
            <div>
              <p className="section-eyebrow">在线预约</p>
              <h2 className="section-title">给毛孩子留一个舒服的洗护时段</h2>
              <p className="section-copy">
                提交后门店会在营业时间内联系确认宠物体型、到店时间和具体护理需求。
              </p>
              <div className="mt-8 grid gap-3">
                {[
                  [Phone, "电话：021-6688-0926"],
                  [MapPin, "地址：上海市宜川路街道陕西北路 1620 号"],
                  [Clock, "营业：周一至周日 10:00 - 20:30"]
                ].map(([Icon, text]) => {
                  const ContactIcon = Icon as typeof Phone;
                  return (
                    <div className="flex items-center gap-3 rounded-lg border border-leaf-100 bg-white p-4 text-sm font-bold text-slate-700" key={text as string}>
                      <ContactIcon className="size-5 shrink-0 text-leaf-700" aria-hidden="true" />
                      <span>{text as string}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 overflow-hidden rounded-lg border border-leaf-100 bg-white shadow-soft">
                <div className="relative h-64 bg-[#edf5e8]">
                  <div className="absolute left-8 top-8 h-24 w-36 rounded-lg bg-leaf-100" />
                  <div className="absolute inset-x-0 top-28 h-10 rotate-[-8deg] bg-white shadow-sm" />
                  <div className="absolute left-1/2 top-0 h-full w-12 -translate-x-1/2 bg-white shadow-sm" />
                  <div className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-clay text-white shadow-lg">
                    <MapPin className="size-7 fill-current" aria-hidden="true" />
                  </div>
                  <span className="absolute bottom-5 left-5 rounded-lg bg-white px-3 py-2 text-xs font-extrabold text-leaf-700 shadow">陕西北路</span>
                  <span className="absolute right-5 top-5 rounded-lg bg-white px-3 py-2 text-xs font-extrabold text-slate-600 shadow">宜川路街道</span>
                </div>
                <div className="p-4">
                  <strong className="block text-ink">毛茸茸星球宠物洗护店</strong>
                  <span className="text-sm text-slate-600">上海市宜川路街道陕西北路 1620 号</span>
                </div>
              </div>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-leaf-100 bg-white py-8">
        <div className="container-shell flex flex-col gap-2 text-sm font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 毛茸茸星球宠物洗护店</span>
          <span>一宠一巾 · 独立消毒 · 可视化洗护</span>
        </div>
      </footer>
    </>
  );
}

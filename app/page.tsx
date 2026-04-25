"use client";
import React from "react";
import { motion } from "framer-motion";

const menuItems = [
  {
    label: "壱",
    title: "炭火焼き旬魚",
    desc: "旬の魚を炭火で焼き上げ、香りと余韻を大切に仕立てます。",
    price: "¥1,480〜",
  },
  {
    label: "弐",
    title: "季節の八寸",
    desc: "旬菜と小さな酒肴を少しずつ。四季の移ろいを一皿に。",
    price: "¥1,280〜",
  },
  {
    label: "参",
    title: "こはく会席",
    desc: "前菜から土鍋御飯まで、静かな時間に寄り添う会席料理。",
    price: "¥7,700〜",
  },
];

const infoItems = [
  ["店名", "炭火と旬菜 こはく"],
  ["住所", "山口県下関市 〇〇町 1-2-3"],
  ["営業時間", "17:30 - 23:00"],
  ["定休日", "月曜日"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

function WashiPanel({ label = "PHOTO", tall = false }: { label?: string; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-[#e8dfcf] ${tall ? "min-h-[560px]" : "min-h-[420px]"}`}>
      <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.75),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(139,94,52,0.16),transparent_35%)]" />
      <div className="absolute inset-0 opacity-[0.22] bg-[linear-gradient(90deg,rgba(78,54,34,0.18)_1px,transparent_1px),linear-gradient(rgba(78,54,34,0.12)_1px,transparent_1px)] bg-[size:38px_38px]" />
      <div className="absolute inset-10 border border-[#8a6a45]/20" />
      <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8a6a45]/25" />
      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8a6a45]/15" />
      <p className="absolute bottom-8 right-8 font-serif text-xs tracking-[0.34em] text-[#8a6a45]/60">{label}</p>
    </div>
  );
}

export default function RestaurantPortfolioLP() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f1e7] text-[#1d1712] selection:bg-[#8a5f2f] selection:text-white">
      <section className="relative min-h-screen overflow-hidden bg-[#120f0b] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_38%,rgba(214,178,118,0.16),transparent_28%),linear-gradient(90deg,#120f0b_0%,#17120d_44%,#251b12_100%)]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(90deg,rgba(255,255,255,0.42)_1px,transparent_1px)] bg-[size:86px_86px]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute right-8 top-24 hidden font-serif text-[11rem] leading-none text-white/[0.045] md:block"
        >
          旬
        </motion.div>

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 md:px-10">
          <motion.header
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="flex items-start justify-between border-b border-white/10 pb-7"
          >
            <div>
              <p className="text-[10px] tracking-[0.5em] text-[#d8b77d]">SUMIBI TO SHUNSAI</p>
              <h1 className="mt-3 font-serif text-2xl tracking-[0.28em]">炭火と旬菜 こはく</h1>
            </div>
            <nav className="hidden gap-8 text-xs tracking-[0.22em] text-white/70 md:flex">
              <a href="#concept" className="transition hover:text-[#d8b77d]">こだわり</a>
              <a href="#menu" className="transition hover:text-[#d8b77d]">お品書き</a>
              <a href="#space" className="transition hover:text-[#d8b77d]">店内</a>
              <a href="#access" className="transition hover:text-[#d8b77d]">店舗情報</a>
            </nav>
          </motion.header>

          <div className="grid flex-1 items-center gap-16 py-20 md:grid-cols-[0.92fr_1.08fr]">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeUp} transition={{ duration: 0.9 }} className="mb-8 flex items-center gap-4">
                <span className="h-px w-16 bg-[#d8b77d]" />
                <p className="text-xs tracking-[0.34em] text-[#d8b77d]">SHIMONOSEKI JAPANESE DINING</p>
              </motion.div>

              <motion.h2 variants={fadeUp} transition={{ duration: 1.1 }} className="font-serif text-[3.8rem] font-normal leading-[1.08] tracking-[0.02em] md:text-[6.8rem]">
                静けさを、<br />味わう。
              </motion.h2>

              <motion.p variants={fadeUp} transition={{ duration: 1.1 }} className="mt-8 max-w-xl text-[15px] leading-9 text-white/76 md:text-base">
                炭火の香り、旬菜の彩り、器に残る余白。華美な演出ではなく、素材と時間を静かに楽しむための和食店です。
              </motion.p>

              <motion.div variants={fadeUp} transition={{ duration: 1.1 }} className="mt-11 flex flex-col gap-4 sm:flex-row">
                <motion.a whileHover={{ y: -3 }} href="#reserve" className="bg-[#d8b77d] px-9 py-4 text-center text-sm font-semibold tracking-[0.18em] text-[#17110b] transition hover:bg-[#e6c98f]">
                  ご予約
                </motion.a>
                <motion.a whileHover={{ y: -3 }} href="#concept" className="border border-white/25 px-9 py-4 text-center text-sm tracking-[0.18em] text-white transition hover:border-[#d8b77d] hover:text-[#d8b77d]">
                  こはくについて
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden md:block"
            >
              <div className="absolute -left-8 top-8 font-serif text-2xl tracking-[0.5em] text-white/75 [writing-mode:vertical-rl]">
                旬を炭火で味わう
              </div>
              <div className="ml-auto w-[74%] border border-white/15 bg-white/[0.04] p-4">
                <WashiPanel label="DISH IMAGE" tall />
              </div>
            </motion.div>
          </div>

          <div className="flex items-center justify-between pb-3 text-xs tracking-[0.28em] text-white/45">
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>SCROLL</motion.span>
            <span>DEMO WEBSITE / PORTFOLIO</span>
          </div>
        </div>
      </section>

      <motion.section id="concept" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9 }} className="relative px-6 py-28 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs tracking-[0.45em] text-[#8a5f2f]">CONCEPT</p>
            <h2 className="mt-6 font-serif text-5xl font-normal leading-tight md:text-6xl">
              余白に、<br />季節を置く。
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <WashiPanel label="COUNTER IMAGE" />
            <div className="flex flex-col justify-center">
              <p className="text-base leading-9 text-[#4d4034]">
                「こはく」は、旬の食材を炭火で丁寧に仕上げる和食店です。料理、器、空間、所作。そのすべてが静かな時間をつくります。
              </p>
              <p className="mt-7 text-base leading-9 text-[#4d4034]">
                会食、記念日、一人で過ごす夜。どの日にも過剰にならず、上質に寄り添う一軒を目指しています。
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <section id="menu" className="relative overflow-hidden bg-white px-6 py-28 md:px-10">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-8 md:grid-cols-[0.7fr_1fr] md:items-end">
            <motion.div variants={fadeUp}>
              <p className="text-xs tracking-[0.45em] text-[#8a5f2f]">MENU</p>
              <h2 className="mt-6 font-serif text-5xl font-normal md:text-6xl">お品書き</h2>
            </motion.div>
            <motion.p variants={fadeUp} className="max-w-xl text-base leading-9 text-[#5d5045]">
              献立は仕入れにより日々変わります。ここでは、こはくの世界観を伝えるための一例を掲載しています。
            </motion.p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {menuItems.map((item) => (
              <motion.article variants={fadeUp} whileHover={{ y: -8 }} transition={{ duration: 0.8 }} key={item.title} className="border border-[#e4d8c5] bg-[#fbf8f2] p-8">
                <div className="flex items-center justify-between border-b border-[#d8c8b2] pb-6">
                  <span className="font-serif text-4xl text-[#8a5f2f]">{item.label}</span>
                  <span className="text-sm tracking-[0.18em] text-[#8a5f2f]">{item.price}</span>
                </div>
                <h3 className="mt-8 font-serif text-3xl font-normal">{item.title}</h3>
                <p className="mt-6 min-h-28 leading-8 text-[#5d5045]">{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="space" className="grid min-h-[620px] overflow-hidden md:grid-cols-2">
        <motion.div initial={{ scale: 1.04 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}>
          <WashiPanel label="SPACE IMAGE" tall />
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9 }} className="flex items-center bg-[#120f0b] px-6 py-24 text-white md:px-16">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.45em] text-[#d8b77d]">SPACE</p>
            <h2 className="mt-6 font-serif text-5xl font-normal leading-tight md:text-6xl">
              静かな席で、<br />ゆっくりと。
            </h2>
            <p className="mt-8 leading-9 text-white/72">
              木の温もりと落ち着いた灯り。料理と会話に集中できるよう、余白のある空間を整えています。
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4 text-sm text-white/75">
              {["カウンター 8席", "テーブル 12席", "半個室 1室", "貸切相談可"].map((item) => (
                <div key={item} className="border border-white/10 p-5">{item}</div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="access" className="bg-[#e7ded0] px-6 py-28 md:px-10">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <motion.div variants={fadeUp}>
            <p className="text-xs tracking-[0.45em] text-[#8a5f2f]">ACCESS</p>
            <h2 className="mt-6 font-serif text-5xl font-normal">店舗情報</h2>
            <dl className="mt-10 divide-y divide-[#cdbb9f] border-y border-[#cdbb9f] text-[#3d3128]">
              {infoItems.map(([key, value]) => (
                <div key={key} className="grid grid-cols-[120px_1fr] gap-6 py-5">
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div variants={fadeUp} id="reserve" className="bg-[#120f0b] p-8 text-white md:p-12">
            <p className="text-xs tracking-[0.45em] text-[#d8b77d]">RESERVATION</p>
            <h3 className="mt-6 font-serif text-4xl font-normal">ご予約・お問い合わせ</h3>
            <p className="mt-7 leading-9 text-white/72">
              お席に限りがあるため、ご来店前のご予約をおすすめしております。コース内容や個室利用のご相談も承ります。
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <motion.a whileHover={{ y: -4 }} href="tel:0000000000" className="bg-[#d8b77d] px-7 py-4 text-center text-sm font-semibold tracking-[0.18em] text-[#17110b] transition hover:bg-[#e6c98f]">
                電話で予約
              </motion.a>
              <motion.a whileHover={{ y: -4 }} href="#" className="border border-white/25 px-7 py-4 text-center text-sm tracking-[0.18em] text-white transition hover:border-[#d8b77d] hover:text-[#d8b77d]">
                Instagram
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <footer className="bg-[#120f0b] px-6 py-12 text-center text-xs tracking-[0.22em] text-white/45">
        © 2026 SUMIBI TO SHUNSAI KOHAKU / DEMO WEBSITE FOR PORTFOLIO
      </footer>
    </main>
  );
}

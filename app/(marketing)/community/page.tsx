import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import RevealWrapper from '@/components/ui/RevealWrapper'

export const metadata: Metadata = {
  title: 'Community',
  description:
    'Salem Communities — where every member finds their place. Discover Salem Men, Salem Diplomats, Salem Crèche, and our Children\'s Ministry at Salem International Christian Centre.',
  alternates: { canonical: 'https://salemeurope.org/community' },
  openGraph: {
    title: 'Community | Salem International Christian Centre',
    description:
      'Where every member finds their place. Discover Salem Men, Salem Diplomats, Salem Crèche, and our Children\'s Ministry at Salem International Christian Centre.',
    url: 'https://salemeurope.org/community',
    images: [{ url: '/images/hero.jpg', width: 1200, height: 630, alt: 'Salem Communities' }],
  },
  twitter: {
    title: 'Community | Salem International Christian Centre',
    description:
      'Where every member finds their place. Discover Salem Men, Salem Diplomats, Salem Crèche, and our Children\'s Ministry.',
    images: ['/images/hero.jpg'],
  },
}

const salemMenObjectives = [
  { title: 'Spiritual Growth', body: 'Develop a deeper relationship with God through prayer, Bible study, worship, and fellowship.' },
  { title: 'Godly Leadership', body: 'Raise men of integrity, wisdom, and character who lead by biblical principles.' },
  { title: 'Family Responsibility', body: 'Equip men to be loving husbands, responsible fathers, and spiritual leaders in their homes.' },
  { title: 'Brotherhood & Fellowship', body: 'Build strong relationships through mutual encouragement, mentorship, accountability, and support.' },
  { title: 'Personal Development', body: 'Empower men to pursue excellence in their careers, businesses, finances, and personal lives.' },
  { title: 'Service & Community Impact', body: 'Inspire men to serve in the church, support those in need, and make a positive difference in their communities.' },
]

const diplomatTeachings = [
  'How to love the Lord',
  'How to live for the Lord',
  'How to walk in purity and righteousness',
]

const diplomatMeetings = [
  {
    day: 'Thursdays',
    time: '7:00 PM',
    type: 'In Person',
    detail: 'Alpha Grove Community Centre, East London, E14 8LH — near Canary Wharf',
  },
  {
    day: 'Third Thursday of the Month',
    time: '8:00 PM',
    type: 'Online Bible Study',
    detail: 'Monthly online gathering for the Word',
  },
  {
    day: 'Wednesdays',
    time: '9:00 PM',
    type: 'Online Prayer Night',
    detail: 'A night of prayer to keep our altar burning',
  },
]

const stktActivities = [
  'Praise and Worship',
  'Bible Stories and Teachings',
  'Arts and Crafts Activities',
]

export default function CommunityPage() {
  return (
    <main id="main">

      {/* ── HERO ── */}
      <section
        aria-labelledby="community-heading"
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '100dvh' }}
      >
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,0,16,0.78) 0%, rgba(74,24,71,0.62) 50%, rgba(14,0,16,0.95) 100%)',
          }}
        />
        <div aria-hidden className="absolute inset-0 hero-grid-pattern opacity-25" />

        <svg aria-hidden viewBox="0 0 80 80" className="absolute top-10 left-10 w-20 h-20 opacity-10 text-gold" fill="none" stroke="currentColor" strokeWidth="1">
          <line x1="40" y1="0" x2="40" y2="80" />
          <line x1="0" y1="40" x2="80" y2="40" />
          <circle cx="40" cy="40" r="38" />
          <circle cx="40" cy="40" r="20" />
        </svg>
        <svg aria-hidden viewBox="0 0 80 80" className="absolute bottom-10 right-10 w-20 h-20 opacity-10 text-gold" fill="none" stroke="currentColor" strokeWidth="1">
          <line x1="40" y1="0" x2="40" y2="80" />
          <line x1="0" y1="40" x2="80" y2="40" />
          <circle cx="40" cy="40" r="38" />
          <circle cx="40" cy="40" r="20" />
        </svg>

        <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            className="font-display font-black text-white tracking-[10px] uppercase opacity-[0.035]"
            style={{ fontSize: 'clamp(44px, 14vw, 180px)' }}
          >
            Community
          </span>
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto" style={{ animation: 'fadeUp 0.9s ease both' }}>
          <SectionEyebrow className="justify-center mb-6 max-md:before:hidden">
            Salem International Christian Centre
          </SectionEyebrow>
          <h1
            id="community-heading"
            className="font-display font-black uppercase text-white leading-none tracking-[-2px] mb-5"
            style={{ fontSize: 'clamp(52px, 10vw, 108px)' }}
          >
            Salem<br />
            <span className="text-gold">Communities</span>
          </h1>
          <div className="mx-auto my-6 h-[2px] w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="font-serif italic text-[17px] text-white/70 leading-relaxed mb-10 max-w-xl mx-auto">
            Where every member finds their place, their people, and their purpose.
          </p>
          <a href="#our-communities" className="btn-gold">
            Explore Communities
          </a>
        </div>
      </section>

      {/* ── OUR COMMUNITIES ── */}
      <section id="our-communities" aria-labelledby="communities-list-heading">
        <div className="max-w-[1280px] mx-auto px-[52px] py-[96px] max-md:px-6 max-md:py-16">
          <RevealWrapper>
            <SectionEyebrow className="mb-5">Our Communities</SectionEyebrow>
            <h2 id="communities-list-heading" className="section-h2 mb-16">
              Find Your <span className="text-gold">Fellowship</span>
            </h2>
          </RevealWrapper>

          <div className="flex flex-col gap-10">

            {/* ─ Salem Men ─ */}
            <RevealWrapper>
              <article
                aria-labelledby="salem-men-heading"
                className="relative"
                style={{
                  background: 'rgba(147,50,143,0.05)',
                  border: '1px solid rgba(147,50,143,0.25)',
                }}
              >
                <div className="h-[3px] bg-gradient-to-r from-gold via-gold-light to-transparent" />

                <div className="p-10 max-md:p-6">
                  <div className="grid grid-cols-[1fr_1.1fr] gap-16 items-start max-lg:grid-cols-1 max-lg:gap-10">

                    {/* Left — identity */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-3">
                        Men&rsquo;s Fellowship
                      </div>
                      <h3
                        id="salem-men-heading"
                        className="font-display font-black uppercase text-white leading-none tracking-[-1px] mb-1"
                        style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
                      >
                        Salem Men
                      </h3>
                      <div className="font-display text-[13px] font-bold tracking-[1px] text-gold/80 uppercase mb-6">
                        Raising Men of Power, Purpose and Impact
                      </div>

                      <p className="font-body text-[15px] text-white/70 leading-[1.75] mb-4">
                        Salem Men is the men&rsquo;s fellowship of Salem International Christian Centre, committed to raising godly men who demonstrate spiritual strength, integrity, leadership, and excellence in every area of life.
                      </p>
                      <p className="font-body text-[15px] text-white/60 leading-[1.75] mb-8">
                        Our mission is to equip and empower men to fulfil their God-given purpose, become effective leaders in their homes, the church and society, and positively impact their communities for Christ.
                      </p>

                      <div
                        className="p-5 mb-8"
                        style={{
                          background: 'rgba(0,0,0,0.25)',
                          borderLeft: '3px solid var(--gold)',
                        }}
                      >
                        <div className="font-display text-[9px] font-black tracking-[2.5px] uppercase text-gold mb-2">
                          Our Vision
                        </div>
                        <p className="font-display text-[13px] font-bold text-white leading-relaxed">
                          To raise Men of Power, Men of Purpose and Men of Impact who advance God&rsquo;s Kingdom and leave a lasting legacy for future generations.
                        </p>
                      </div>

                      <div
                        className="p-5 mb-8"
                        style={{
                          background: 'rgba(147,50,143,0.1)',
                          border: '1px solid rgba(147,50,143,0.3)',
                        }}
                      >
                        <div
                          aria-hidden
                          className="font-serif font-black text-gold opacity-25 leading-none mb-1 select-none"
                          style={{ fontSize: 36 }}
                        >
                          &ldquo;
                        </div>
                        <blockquote className="font-serif italic text-white/80 text-[14px] leading-[1.8] mb-2">
                          Watch, stand fast in the faith, be brave, be strong. Let all that you do be done with love.
                        </blockquote>
                        <div className="font-display text-[9px] font-bold tracking-[2.5px] uppercase text-gold">
                          1 Corinthians 16:13–14
                        </div>
                      </div>

                      <Link href="/contact-us" className="btn-gold">
                        Join Salem Men
                      </Link>
                    </div>

                    {/* Right — objectives */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-6">
                        Our Objectives
                      </div>
                      <ol className="flex flex-col" style={{ listStyle: 'none' }}>
                        {salemMenObjectives.map((obj, i) => (
                          <li
                            key={obj.title}
                            className="flex gap-0 items-stretch border-b border-white/[.08] first:border-t first:border-white/[.08]"
                          >
                            <div className="font-display text-[11px] font-black tracking-[1px] text-gold min-w-[42px] py-[20px] flex-shrink-0 flex items-start">
                              {String(i + 1).padStart(2, '0')}
                            </div>
                            <div className="py-[20px] pr-4 flex-1">
                              <div className="font-display text-[12px] font-black uppercase tracking-[0.5px] text-white mb-[4px]">
                                {obj.title}
                              </div>
                              <div className="font-body text-[12px] text-white/55 leading-relaxed">
                                {obj.body}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                  </div>
                </div>
              </article>
            </RevealWrapper>

            {/* ─ Salem Diplomats ─ */}
            <RevealWrapper>
              <article
                aria-labelledby="diplomats-heading"
                className="relative"
                style={{
                  background: 'rgba(147,50,143,0.05)',
                  border: '1px solid rgba(147,50,143,0.25)',
                }}
              >
                <div className="h-[3px] bg-gradient-to-r from-gold via-gold-light to-transparent" />

                <div className="p-10 max-md:p-6">
                  <div className="grid grid-cols-[1fr_1.1fr] gap-16 items-start max-lg:grid-cols-1 max-lg:gap-10">

                    {/* Left — identity */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-3">
                        Young Adults Fellowship · Ages 18–27
                      </div>
                      <h3
                        id="diplomats-heading"
                        className="font-display font-black uppercase text-white leading-none tracking-[-1px] mb-1"
                        style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
                      >
                        Salem<br />Diplomats
                      </h3>
                      <div className="font-display text-[13px] font-bold tracking-[1px] text-gold/80 uppercase mb-6">
                        Bringing Revival to Europe
                      </div>

                      <p className="font-body text-[15px] text-white/70 leading-[1.75] mb-4">
                        We&rsquo;re a loving family of young adults who love God, love to fellowship, and burn passionately for the Lord Jesus Christ. Our mission is to raise a generation that is strong in prayer, strong in the Word, intimate with the Holy Spirit, and doing exploits for God — with altars burning for Jesus.
                      </p>

                      <div
                        className="p-5 mb-6"
                        style={{
                          background: 'rgba(0,0,0,0.25)',
                          borderLeft: '3px solid var(--gold)',
                        }}
                      >
                        <div className="font-display text-[9px] font-black tracking-[2.5px] uppercase text-gold mb-2">
                          Why &ldquo;Diplomats&rdquo;?
                        </div>
                        <p className="font-body text-[13px] text-white/70 leading-relaxed">
                          A diplomat is an ambassador of Jesus Christ. We&rsquo;re raising young people who are sent by the Lord and who represent Him wherever they go — whether in the workplace, at university, or at home.
                        </p>
                      </div>

                      <div
                        className="p-5 mb-8"
                        style={{
                          background: 'rgba(147,50,143,0.1)',
                          border: '1px solid rgba(147,50,143,0.3)',
                        }}
                      >
                        <div
                          aria-hidden
                          className="font-serif font-black text-gold opacity-25 leading-none mb-1 select-none"
                          style={{ fontSize: 36 }}
                        >
                          &ldquo;
                        </div>
                        <blockquote className="font-serif italic text-white/80 text-[14px] leading-[1.8] mb-2">
                          I have written unto you, young men, because ye are strong, and the word of God abideth in you, and ye have overcome the wicked one.
                        </blockquote>
                        <div className="font-display text-[9px] font-bold tracking-[2.5px] uppercase text-gold">
                          1 John 2:14 KJV
                        </div>
                      </div>

                      <a
                        href="https://instagram.com/salemdiplomats"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold"
                      >
                        Follow @salemdiplomats
                      </a>
                    </div>

                    {/* Right — teachings + meetings */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-6">
                        What We Teach
                      </div>
                      <ol className="flex flex-col mb-10" style={{ listStyle: 'none' }}>
                        {diplomatTeachings.map((item, i) => (
                          <li
                            key={item}
                            className="flex gap-0 items-stretch border-b border-white/[.08] first:border-t first:border-white/[.08]"
                          >
                            <div className="font-display text-[11px] font-black tracking-[1px] text-gold min-w-[42px] py-[20px] flex-shrink-0 flex items-start">
                              {String(i + 1).padStart(2, '0')}
                            </div>
                            <div className="py-[20px] pr-4 flex-1 font-display text-[13px] font-bold uppercase tracking-[0.5px] text-white">
                              {item}
                            </div>
                          </li>
                        ))}
                      </ol>

                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-6">
                        When &amp; Where We Meet
                      </div>
                      <div className="flex flex-col gap-4">
                        {diplomatMeetings.map((m) => (
                          <div
                            key={m.type}
                            className="p-5"
                            style={{
                              background: 'rgba(0,0,0,0.2)',
                              border: '1px solid rgba(147,50,143,0.2)',
                            }}
                          >
                            <div className="flex items-baseline justify-between gap-4 mb-1 flex-wrap">
                              <div className="font-display text-[12px] font-black uppercase tracking-[0.5px] text-white">
                                {m.type}
                              </div>
                              <div className="font-display text-[11px] font-bold text-gold">
                                {m.day} · {m.time}
                              </div>
                            </div>
                            <div className="font-body text-[12px] text-white/55 leading-relaxed">
                              {m.detail}
                            </div>
                          </div>
                        ))}
                      </div>

                      <p className="font-body text-[13px] text-white/50 leading-relaxed mt-6 italic">
                        We have a variety of teams you can join so you can serve the Lord with the gifts and talents He&rsquo;s given you. Whether you&rsquo;re new to faith or have walked with God for years, there&rsquo;s a place for you here.
                      </p>
                    </div>

                  </div>
                </div>
              </article>
            </RevealWrapper>

            {/* ─ Salem Crèche ─ */}
            <RevealWrapper>
              <article
                aria-labelledby="creche-heading"
                className="relative"
                style={{
                  background: 'rgba(147,50,143,0.05)',
                  border: '1px solid rgba(147,50,143,0.25)',
                }}
              >
                <div className="h-[3px] bg-gradient-to-r from-gold via-gold-light to-transparent" />

                <div className="p-10 max-md:p-6">
                  <div className="grid grid-cols-[1fr_1.1fr] gap-16 items-start max-lg:grid-cols-1 max-lg:gap-10">

                    {/* Left — identity */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-3">
                        Children&rsquo;s Ministry · Ages 0–3
                      </div>
                      <h3
                        id="creche-heading"
                        className="font-display font-black uppercase text-white leading-none tracking-[-1px] mb-1"
                        style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
                      >
                        Salem<br />Crèche
                      </h3>
                      <div className="font-display text-[13px] font-bold tracking-[1px] text-gold/80 uppercase mb-6">
                        Every Sunday · During Main Service
                      </div>

                      <p className="font-body text-[15px] text-white/70 leading-[1.75] mb-4">
                        Salem Crèche runs every Sunday morning during the main church service for all babies and toddlers aged 0–3. We have a child-friendly room supplied with age-appropriate toys, books, role-play opportunities, and an ABC book corner.
                      </p>
                      <p className="font-body text-[15px] text-white/60 leading-[1.75] mb-8">
                        Our facility gives parents the chance to focus on their spiritual growth, while children learn through play and worship in their own beautiful way — singing Sunday school songs, dancing, and hearing about Jesus.
                      </p>

                      <div
                        className="p-5 mb-6"
                        style={{
                          background: 'rgba(147,50,143,0.1)',
                          border: '1px solid rgba(147,50,143,0.3)',
                        }}
                      >
                        <div
                          aria-hidden
                          className="font-serif font-black text-gold opacity-25 leading-none mb-1 select-none"
                          style={{ fontSize: 36 }}
                        >
                          &ldquo;
                        </div>
                        <blockquote className="font-serif italic text-white/80 text-[14px] leading-[1.8] mb-2">
                          Out of the mouth of babes and nursing infants You have ordained strength.
                        </blockquote>
                        <div className="font-display text-[9px] font-bold tracking-[2.5px] uppercase text-gold">
                          Psalm 8:2 NKJV
                        </div>
                      </div>

                      <div
                        className="p-5 mb-8"
                        style={{
                          background: 'rgba(147,50,143,0.1)',
                          border: '1px solid rgba(147,50,143,0.3)',
                        }}
                      >
                        <div
                          aria-hidden
                          className="font-serif font-black text-gold opacity-25 leading-none mb-1 select-none"
                          style={{ fontSize: 36 }}
                        >
                          &ldquo;
                        </div>
                        <blockquote className="font-serif italic text-white/80 text-[14px] leading-[1.8] mb-2">
                          Let the little children come to Me, and do not forbid them; for of such is the kingdom of heaven.
                        </blockquote>
                        <div className="font-display text-[9px] font-bold tracking-[2.5px] uppercase text-gold">
                          Matthew 19:14 NKJV
                        </div>
                      </div>

                      <Link href="/contact-us" className="btn-gold">
                        Get in Touch
                      </Link>
                    </div>

                    {/* Right — practical details */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-6">
                        What to Expect
                      </div>

                      <div className="flex flex-col gap-4 mb-8">
                        {[
                          {
                            title: 'DBS-Checked Ministers',
                            body: 'All Crèche ministers are DBS checked and attend regular team training covering safeguarding, first aid, hygiene, and age-appropriate child development.',
                          },
                          {
                            title: 'WhatsApp Parent Group',
                            body: 'All parents are added to an active WhatsApp group for easy communication about your children and Crèche activities. No confidential information is shared in the group.',
                          },
                          {
                            title: 'What to Bring',
                            body: 'Please ensure your child is wearing socks during each session, and bring their water bottle and a snack they can enjoy while with us.',
                          },
                          {
                            title: 'Graduation Parties',
                            body: 'We host graduation parties twice a year for children turning 3. Once your child turns 3, they transition to the Children\'s Church for a more structured learning experience.',
                          },
                          {
                            title: 'Christmas Party',
                            body: 'Every December we host a special Christmas party — treats, carols, and Christmas jumpers — to celebrate the birth of our Saviour Jesus Christ.',
                          },
                        ].map((item, i) => (
                          <div
                            key={item.title}
                            className="flex gap-0 items-stretch border-b border-white/[.08] first:border-t first:border-white/[.08]"
                          >
                            <div className="font-display text-[11px] font-black tracking-[1px] text-gold min-w-[42px] py-[20px] flex-shrink-0 flex items-start">
                              {String(i + 1).padStart(2, '0')}
                            </div>
                            <div className="py-[20px] pr-4 flex-1">
                              <div className="font-display text-[12px] font-black uppercase tracking-[0.5px] text-white mb-[4px]">
                                {item.title}
                              </div>
                              <div className="font-body text-[12px] text-white/55 leading-relaxed">
                                {item.body}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <p className="font-body text-[13px] text-white/50 leading-relaxed italic">
                        We would be delighted to welcome you and your family. Hope to see you at church this Sunday, from 10am!
                      </p>
                    </div>

                  </div>
                </div>
              </article>
            </RevealWrapper>

            {/* ─ Salem Tots, Kids & Teens ─ */}
            <RevealWrapper>
              <article
                aria-labelledby="stkt-heading"
                className="relative"
                style={{
                  background: 'rgba(147,50,143,0.05)',
                  border: '1px solid rgba(147,50,143,0.25)',
                }}
              >
                <div className="h-[3px] bg-gradient-to-r from-gold via-gold-light to-transparent" />

                <div className="p-10 max-md:p-6">
                  <div className="grid grid-cols-[1fr_1.1fr] gap-16 items-start max-lg:grid-cols-1 max-lg:gap-10">

                    {/* Left — identity */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-3">
                        Children&rsquo;s Church · Ages 3–13
                      </div>
                      <h3
                        id="stkt-heading"
                        className="font-display font-black uppercase text-white leading-none tracking-[-1px] mb-1"
                        style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}
                      >
                        Salem Tots,<br />Kids &amp; Teens
                      </h3>
                      <div className="font-display text-[11px] font-bold tracking-[1px] text-gold/80 uppercase mb-6">
                        STK&amp;T
                      </div>

                      <p className="font-body text-[15px] text-white/70 leading-[1.75] mb-8">
                        Equipping children to have the power to understand how wide, how long, how high and how deep God&rsquo;s love is — and to experience His love for themselves.
                      </p>

                      <div
                        className="p-5 mb-8"
                        style={{
                          background: 'rgba(147,50,143,0.1)',
                          border: '1px solid rgba(147,50,143,0.3)',
                        }}
                      >
                        <div
                          aria-hidden
                          className="font-serif font-black text-gold opacity-25 leading-none mb-1 select-none"
                          style={{ fontSize: 36 }}
                        >
                          &ldquo;
                        </div>
                        <blockquote className="font-serif italic text-white/80 text-[14px] leading-[1.8] mb-2">
                          That you may be able to comprehend with all the saints what is the width and length and depth and height — to know the love of Christ which passes knowledge.
                        </blockquote>
                        <div className="font-display text-[9px] font-bold tracking-[2.5px] uppercase text-gold">
                          Ephesians 3:18–19 NKJV
                        </div>
                      </div>

                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-4">
                        Activities
                      </div>
                      <ol className="flex flex-col mb-8" style={{ listStyle: 'none' }}>
                        {stktActivities.map((item, i) => (
                          <li
                            key={item}
                            className="flex gap-0 items-stretch border-b border-white/[.08] first:border-t first:border-white/[.08]"
                          >
                            <div className="font-display text-[11px] font-black tracking-[1px] text-gold min-w-[42px] py-[16px] flex-shrink-0 flex items-start">
                              {String(i + 1).padStart(2, '0')}
                            </div>
                            <div className="py-[16px] pr-4 flex-1 font-display text-[13px] font-bold uppercase tracking-[0.5px] text-white">
                              {item}
                            </div>
                          </li>
                        ))}
                      </ol>

                      <Link href="/contact-us" className="btn-gold">
                        Get in Touch
                      </Link>
                    </div>

                    {/* Right — schedule + contact */}
                    <div>
                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-6">
                        When We Meet
                      </div>

                      <div
                        className="p-6 mb-8"
                        style={{
                          background: 'rgba(0,0,0,0.25)',
                          borderLeft: '3px solid var(--gold)',
                        }}
                      >
                        <div className="font-display text-[9px] font-black tracking-[2.5px] uppercase text-gold mb-3">
                          Every Sunday
                        </div>
                        <div
                          className="font-display font-black text-white mb-2"
                          style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}
                        >
                          10:30 AM – 12:00 PM
                        </div>
                        <p className="font-body text-[13px] text-white/60 leading-relaxed">
                          Children are led into Children&rsquo;s Church from the main sanctuary after praise and worship.
                        </p>
                      </div>

                      <div className="font-display text-[9px] font-black tracking-[3px] uppercase text-gold mb-6">
                        Register Your Child
                      </div>

                      <p className="font-body text-[13px] text-white/60 leading-relaxed mb-6">
                        A child registration form is available at the welcome desk on Sundays. For more information, please contact our Head of Department directly.
                      </p>

                      <div
                        className="p-5"
                        style={{
                          background: 'rgba(0,0,0,0.2)',
                          border: '1px solid rgba(147,50,143,0.2)',
                        }}
                      >
                        <div className="font-display text-[9px] font-black tracking-[2.5px] uppercase text-gold mb-3">
                          Contact — STK&amp;T
                        </div>
                        <div className="font-display text-[13px] font-bold text-white mb-1">
                          Rev Abi Olapade
                        </div>
                        <div className="font-body text-[11px] text-white/50 uppercase tracking-[1px] mb-3">
                          Head of Department
                        </div>
                        <a
                          href="mailto:stkt@salemeurope.org"
                          className="font-body text-[13px] text-gold hover:text-gold-light transition-colors"
                        >
                          stkt@salemeurope.org
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </article>
            </RevealWrapper>

          </div>
        </div>
      </section>

    </main>
  )
}

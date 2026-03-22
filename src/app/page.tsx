import Header from "@/components/Header";
import ExecutiveCard from "@/components/ExecutiveCard";
import EventBackgroundTile from "@/components/EventBackgroundTile";
import { executives } from "@/data/executives";
import homelanding from "@/assets/homelanding.jpg";
import aboutpage from "@/assets/aboutpage.jpg";
import Image from "next/image";

const eventBackgrounds = [
  {
    label: "Event 1",
    title: "Clubs Day",
    description: "Meet the team, ask questions, and get a quick feel for PLSS.",
    image: "/meeting.jpg",
    alt: "Clubs Day background",
    hoverOriginClass: "origin-center md:origin-left",
  },
  {
    label: "Event 2",
    title: "Panelist",
    description: "Hear practical advice and real stories from legal speakers.",
    image: homelanding,
    alt: "Panelist background",
    hoverOriginClass: "origin-center md:origin-right",
  },
  {
    label: "Event 3",
    title: "Law Panel Events",
    description:
      "Multi-speaker conversations about law school and legal careers.",
    image: aboutpage,
    alt: "Law Panel Events background",
    hoverOriginClass: "origin-center md:origin-left",
  },
  {
    label: "Event 4",
    title: "Law Gala",
    description: "A polished capstone event with a more social energy.",
    image: "/meeting.jpg",
    alt: "Law Gala background",
    hoverOriginClass: "origin-center md:origin-right",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="pt-16">
        {/* HERO / INTRO */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center justify-center overflow-hidden px-4"
        >
          <Image
            src={homelanding}
            alt="Pre-Law Student's Society hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <h1 className="text-3xl font-black text-white drop-shadow-lg sm:text-5xl md:text-6xl">
              Pre-Law Student&apos;s Society
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-white drop-shadow-md sm:mt-6 sm:text-base md:text-xl">
              A student-run community for anyone curious about law school, legal
              careers, and everything in between.
            </p>

            <div className="mt-6 flex flex-col flex-wrap items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <a
                href="#join"
                className="w-full rounded-full border border-[#4F0118] bg-white px-6 py-2 text-center text-xs font-bold text-[#4F0118] shadow-lg transition-all duration-300 hover:scale-105 hover:bg-slate-100 hover:shadow-xl sm:w-auto sm:px-8 sm:py-3 sm:text-sm"
              >
                Join Us Today
              </a>
              <a
                href="#resources"
                className="w-full rounded-full border-2 border-white px-6 py-2 text-center text-xs font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:w-auto sm:px-8 sm:py-3 sm:text-sm"
              >
                View Resources & Events
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section
          id="about"
          className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <Image
            src={aboutpage}
            alt="About Us background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/72 to-white/68"></div>
          <div className="relative z-10 mx-auto max-w-3xl animate-fade-in">
            <h2 className="mb-2 text-2xl font-black text-[#4F0118] sm:text-3xl md:text-4xl">
              About Us
            </h2>
            <div
              className="mb-6 h-1 w-16 rounded-full"
              style={{ backgroundColor: "#4F0118" }}
            ></div>
            <p className="mt-3 text-xs leading-relaxed text-black animate-slide-up sm:mt-4 sm:text-sm md:text-base">
              The Pre-Law Student&apos;s Society connects undergraduates who are
              exploring law as a future path. We host panels with current law
              students and lawyers, run LSAT and application prep sessions, and
              create a supportive space to ask questions and share resources.
            </p>
            <p
              className="mt-2 text-xs leading-relaxed text-black animate-slide-up sm:mt-3 sm:text-sm md:text-base"
              style={{ animationDelay: "0.2s" }}
            >
              Our mission is to make the journey to law school feel less
              intimidating and more collaborative. Whether you&apos;re casually
              interested or committed to applying, you&apos;ll find support,
              community, and guidance here.
            </p>
          </div>
        </section>

        {/* TEAM */}
        <section
          id="team"
          className="flex min-h-screen items-center justify-center px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <div className="mx-auto w-full max-w-5xl">
            <h2 className="mb-2 text-2xl font-black text-[#4F0118] sm:text-3xl md:text-4xl">
              Our Team
            </h2>
            <div
              className="mb-6 h-1 w-16 rounded-full"
              style={{ backgroundColor: "#4F0118" }}
            ></div>
            <p className="mt-2 text-xs text-slate-700 sm:mt-3 sm:text-sm md:text-base">
              Meet the student executives leading the Pre-Law Student&apos;s
              Society.
            </p>

            <div className="mt-4 grid justify-items-center gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {executives.map((member) => (
                <ExecutiveCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </section>

        {/* RESOURCES & EVENTS */}
        <section
          id="resources"
          className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="grid h-full grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:gap-4 sm:p-6 lg:p-8">
              {eventBackgrounds.map((event) => (
                <EventBackgroundTile
                  key={event.title}
                  label={event.label}
                  title={event.title}
                  description={event.description}
                  image={event.image}
                  alt={event.alt}
                  hoverOriginClass={event.hoverOriginClass}
                />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-50/30 via-slate-50/15 to-slate-50/70"></div>
          </div>
        </section>

        {/* JOIN US
        <section
          id="join"
          className="min-h-screen flex items-center justify-center px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
              Join Us
            </h2>
            <div className="h-1 w-16 rounded-full mb-6 mx-auto" style={{ backgroundColor: "#4F0118" }}></div>
            <p className="mt-4 text-sm md:text-base text-slate-700 max-w-xl mx-auto">
              Whether you&apos;re just curious about law or already deep into
              LSAT prep, there&apos;s a place for you here. Membership is open
              to students from any program and year.
            </p>
            <p className="mt-2 text-sm md:text-base text-slate-700 max-w-xl mx-auto">
              We send out event invitations, resources, and opportunities
              throughout the semester.
            </p>
              <button className="mt-8 rounded-full px-8 py-3 text-sm font-bold text-white border border-[#4F0118] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105" style={{ backgroundColor: "#4F0118" }}>
              Fill Out the Interest Form
            </button>
          </div>
        </section> */}

        {/* CONTACT */}
        <section
          id="contact"
          className="flex min-h-screen items-center justify-center bg-[#4F0118] px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-0">
            <h2 className="mb-2 text-2xl font-black text-white sm:text-3xl md:text-4xl">
              Contact Us
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-white"></div>
            <p className="mt-2 text-xs text-white/85 sm:mt-3 sm:text-sm md:text-base">
              Have questions about events, membership, or collaborations?
              Explore our Linktree for the latest ways to connect with us.
            </p>
            <a
              href="https://linktr.ee/plssuwin"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-white/30 bg-white px-6 py-3 text-sm font-bold text-[#4F0118] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <span>Visit Our Linktree</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4F0118] text-white transition-transform duration-300 group-hover:translate-x-1">
                <span className="text-base leading-none">&rarr;</span>
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#4f0118]">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-xs text-white md:flex-row md:items-center md:justify-between">
          <span>&copy; {new Date().getFullYear()} Pre-Law Student&apos;s Society</span>
          <span>Made by students, for future law students.</span>
        </div>
      </footer>
    </div>
  );
}

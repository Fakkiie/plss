import Header from "@/components/Header";
import ExecutiveCard from "@/components/ExecutiveCard";
import { executives } from "@/data/executives";
import homelanding from "@/assets/homelanding.jpg";
import aboutpage from "@/assets/aboutpage.jpg";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="pt-16">
        {/* HERO / INTRO */}
        <section
          id="hero"
          className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
        >
          <Image
            src={homelanding}
            alt="Pre-Law Student Society hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
          <div className="mx-auto max-w-4xl text-center relative z-10">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white drop-shadow-lg">
              Pre-Law Student Society
            </h1>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-xl text-white drop-shadow-md max-w-2xl mx-auto font-medium">
              A student-run community for anyone curious about law school, legal
              careers, and everything in between.
            </p>

            <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href="#join"
                className="rounded-full bg-white text-[#4F0118] border border-[#4F0118] px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-bold hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto text-center"
              >
                Join Us Today
              </a>
              <a
                href="#resources"
                className="rounded-full border-2 border-white text-white px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-bold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto text-center"
              >
                View Resources & Events
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section
          id="about"
          className="min-h-screen flex items-center justify-center px-4 scroll-mt-16 transition-all duration-700 ease-in-out relative overflow-hidden"
        >
          <Image
            src={aboutpage}
            alt="About Us background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/85"></div>
          <div className="mx-auto max-w-3xl relative z-10 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#4F0118] mb-2">
              About Us
            </h2>
            <div className="h-1 w-16 rounded-full mb-6" style={{ backgroundColor: "#4F0118" }}></div>
            <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed animate-slide-up">
              The Pre-Law Student Society connects undergraduates who are
              exploring law as a future path. We host panels with current law
              students and lawyers, run LSAT and application prep sessions, and
              create a supportive space to ask questions and share resources.
            </p>
            <p
              className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed animate-slide-up"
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
          className="min-h-screen flex items-center justify-center px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <div className="mx-auto max-w-5xl w-full">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#4F0118] mb-2">
              Our Team
            </h2>
            <div className="h-1 w-16 rounded-full mb-6" style={{ backgroundColor: "#4F0118" }}></div>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700">
              Meet the student executives leading the Pre-Law Student Society.
            </p>

            <div className="mt-4 sm:mt-6 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
              {executives.map((member) => (
                <ExecutiveCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </section>

        {/* RESOURCES & EVENTS */}
        <section
          id="resources"
          className="min-h-screen flex items-center justify-center px-4 scroll-mt-16 transition-all duration-700 ease-in-out relative overflow-hidden"
        >
          {/* Background Image - Full width on mobile, 66% on desktop */}
          <div className="absolute inset-0 md:right-1/3 overflow-hidden">
            <Image
              src="/meeting.jpg"
              alt="Meeting background"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-50"></div>
          </div>

          <div className="mx-auto max-w-5xl relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#4F0118] mb-2">
              Resources & Eventss
            </h2>
            <div className="h-1 w-16 rounded-full mb-6" style={{ backgroundColor: "#4F0118" }}></div>
            <div className="mt-4 sm:mt-6 grid gap-4 sm:gap-6 md:grid-cols-2">
              <div className="rounded-xl sm:rounded-2xl border border-[#4F0118] bg-white p-4 sm:p-5 shadow-sm">
                <h3 className="text-xs sm:text-sm font-semibold text-[#4F0118]">
                  Resources
                </h3>
                <ul className="mt-2 sm:mt-3 space-y-1 sm:space-y-2 text-xs text-slate-700">
                  <li>• LSAT prep tips and study group sign-ups</li>
                  <li>• Law school application timeline checklist</li>
                  <li>• Sample personal statements and resume guides</li>
                  <li>• Links to law school info sessions and fairs</li>
                </ul>
              </div>
              <div className="rounded-xl sm:rounded-2xl border border-[#4F0118] bg-white p-4 sm:p-5 shadow-sm">
                <h3 className="text-xs sm:text-sm font-semibold text-[#4F0118]">
                  Sample Events
                </h3>
                <ul className="mt-2 sm:mt-3 space-y-1 sm:space-y-2 text-xs text-slate-700">
                  <li>• Law student Q&amp;A panel</li>
                  <li>
                    • &quot;Day in the Life of a Lawyer&quot; speaker series
                  </li>
                  <li>• Application workshop &amp; peer review night</li>
                  <li>• LSAT strategy session and practice review</li>
                </ul>
              </div>
            </div>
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
          className="min-h-screen flex items-center justify-center px-4 scroll-mt-16 transition-all duration-700 ease-in-out"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#4F0118] mb-2">
              Contact Us
            </h2>
            <div className="h-1 w-16 rounded-full mb-6" style={{ backgroundColor: "#4F0118" }}></div>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700">
              Have questions about events, membership, or collaborations? Send
              us a message and we&apos;ll get back to you.
            </p>

            <form className="mt-4 sm:mt-6 grid gap-3 sm:gap-4 max-w-lg">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Name
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-[#4F0118] focus:ring-1 focus:ring-[#4F0118]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-[#4F0118] focus:ring-1 focus:ring-[#4F0118]"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-[#4F0118] focus:ring-1 focus:ring-[#4F0118]"
                  rows={4}
                  placeholder="Tell us how we can help"
                />
              </div>
              <button
                  type="submit"
                  className="w-full sm:w-fit rounded-full px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-bold text-white border border-[#4F0118] shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  style={{ backgroundColor: '#4F0118', filter: 'brightness(0.85)' }}
                >
                  Send Message
                </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Pre-Law Student Society</span>
          <span>Made by students, for future law students.</span>
        </div>
      </footer>
    </div>
  );
}

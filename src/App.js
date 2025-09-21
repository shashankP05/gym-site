// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import React, { useState, useEffect } from "react";

// Single-file, production-ready React component for a modern gym website
// - Dark/bold theme, red accent
// - Sticky nav + mobile hamburger
// - Smooth scrolling between sections
// - Hero with background overlay, headline, subhead, CTAs
// - Sections: Why Choose Us, Classes, Trainers, Membership, Testimonials, Contact, Footer
// - Responsive layout, hover effects, minimal animations via CSS transitions
// - No external UI libs required. Tailwind recommended (classes included). If Tailwind isn't available, replace classes with your CSS equivalents.

export default function GymWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Lock body scroll when mobile menu is open
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [menuOpen]);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "classes", label: "Classes" },
    { id: "trainers", label: "Trainers" },
    { id: "membership", label: "Membership" },
    { id: "contact", label: "Contact" },
  ];

  // Fallback trainer image in case a remote URL fails
  const fallbackTrainerImg =
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop";

  // Fallback class image
  const fallbackClassImg =
    "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?q=80&w=1200&auto=format&fit=crop";

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="scroll-smooth w-full min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100 selection:bg-red-500/60">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60">
  <div className="w-full mx-auto max-w-[1600px] flex items-center justify-between px-6 py-4 sm:px-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-red-600 to-red-400 p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-zinc-950">
                <span className="text-lg font-extrabold tracking-tight text-red-500">GY</span>
              </div>
            </div>
            <span className="text-sm font-semibold tracking-wider text-zinc-200">GYM PRO</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-sm text-zinc-300 transition hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("membership")}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500 active:scale-[0.98]"
            >
              Join Now
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            aria-label="Toggle menu"
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-zinc-100 transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}></span>
              <span className={`block h-0.5 w-6 bg-zinc-100 transition ${menuOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 w-6 bg-zinc-100 transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur transition-opacity ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <div className={`absolute right-0 top-[64px] w-full origin-top bg-zinc-900 p-6 shadow-xl transition ${menuOpen ? "scale-y-100" : "scale-y-0"}`}>
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="rounded-lg px-4 py-3 text-left text-base text-zinc-200 transition hover:bg-white/5"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("membership")}
                className="rounded-lg bg-red-600 px-4 py-3 text-left text-base font-semibold text-white transition hover:bg-red-500"
              >
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative isolate">
        <div
          className="relative grid min-h-[90vh] w-full place-items-center"
        >
          <div className="w-full mx-auto max-w-[1600px] px-6 py-24 sm:px-8">
          <div className="absolute inset-0 -z-10">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=1600&auto=format&fit=crop')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-zinc-950/20" />
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">
              Transform Your Body, Transform Your Life
            </h1>
            <p className="mt-4 text-zinc-300 md:text-lg">
              Your fitness journey starts here. Build strength, boost endurance, and
              feel confident with expert coaching, flexible classes, and a
              community that keeps you accountable.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => scrollTo("membership")}
                className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:bg-red-500 active:scale-[0.98]"
              >
                Start Your Journey
              </button>
              <button
                onClick={() => scrollTo("membership")}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                View Membership Plans
              </button>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY CHOOSE US */}
      <section id="about" className="border-t border-white/5 bg-zinc-950">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-20 sm:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold md:text-4xl">Why Choose Us</h2>
            <p className="mt-3 text-zinc-300">
              Results-focused training, modern equipment, and coaches who care. We
              make fitness simple, supportive, and sustainable.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Certified Coaches",
                desc: "Train safely with experts who tailor programs to your goals.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-red-500"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm-9 9a9 9 0 0 1 18 0Z"/></svg>
                ),
              },
              {
                title: "Modern Equipment",
                desc: "Lift, sprint, and recover with pro-grade gear and spaces.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-red-500"><path d="M7 7h2v10H7zm8 0h2v10h-2zM3 9h2v6H3zm16 0h2v6h-2z"/></svg>
                ),
              },
              {
                title: "Flexible Classes",
                desc: "From HIIT and strength to yoga and spin, find your fit.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-red-500"><path d="M4 6h16v2H4zm3 5h10v2H7zm-3 5h16v2H4z"/></svg>
                ),
              },
              {
                title: "Community Vibes",
                desc: "Stay motivated with a welcoming, goal-driven community.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-red-500"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-7 9a7 7 0 0 1 14 0Z"/></svg>
                ),
              },
            ].map((f) => (
              <div key={f.title} className="group rounded-2xl border border-white/5 bg-zinc-900/50 p-6 transition hover:translate-y-[-2px] hover:bg-zinc-900">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                </div>
                <p className="mt-3 text-sm text-zinc-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASSES */}
      <section id="classes" className="border-t border-white/5 bg-zinc-950">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-20 sm:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold md:text-4xl">Our Classes</h2>
            <p className="mt-3 text-zinc-300">Popular programs to help you build, burn, and balance.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Strength & Conditioning", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop" },
              { title: "HIIT", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop" },
              { title: "Yoga & Mobility", img: "https://images.unsplash.com/photo-1540206276207-3af25c08abc4?q=80&w=1200&auto=format&fit=crop" },
              { title: "Spin & Cardio", img: "https://images.unsplash.com/photo-1517130038641-a774d04afb3c?q=80&w=1200&auto=format&fit=crop" },
            ].map((c) => (
              <article key={c.title} className="group overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40">
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackClassImg;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
                  <h3 className="absolute bottom-3 left-4 text-lg font-semibold">{c.title}</h3>
                </div>
                <div className="p-4 pt-3 text-sm text-zinc-300">
                  <p>Coach-led sessions designed to maximise results in minimal time.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section id="trainers" className="border-t border-white/5 bg-zinc-950">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-20 sm:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold md:text-4xl">Meet Our Trainers</h2>
            <p className="mt-3 text-zinc-300">Experienced, certified, and committed to your success.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Ava Carter", role: "Strength Coach", img: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=1200&auto=format&fit=crop" },
              { name: "Mason Lee", role: "HIIT Specialist", img: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop" },
              { name: "Noah Reyes", role: "Yoga Instructor", img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1200&auto=format&fit=crop" },
              { name: "Lena Brooks", role: "Spin Coach", img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1200&auto=format&fit=crop" },
            ].map((t) => (
              <div key={t.name} className="group overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40">
                <div className="relative h-56 w-full">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackTrainerImg;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{t.name}</h3>
                  <p className="text-sm text-zinc-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="border-t border-white/5 bg-zinc-950">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-20 sm:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold md:text-4xl">Membership Plans</h2>
            <p className="mt-3 text-zinc-300">Choose the plan that matches your goals and schedule.</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[ 
              {
                name: "Starter",
                price: 800,
                features: ["Gym Access", "Locker Room", "1 Class / week"],
                highlight: false,
              },
              {
                name: "Pro",
                price: 1600,
                features: ["24/7 Access", "Unlimited Classes", "Sauna & Recovery Zone", "Guest Pass (2x/mo)"],
                highlight: true,
              },
              {
                name: "Elite",
                price: 8000,
                features: ["All Pro Features", "Personal Trainer", "Custom Nutrition Plan", "Priority Booking"],
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border p-6 transition ${tier.highlight ? "border-red-500/40 bg-gradient-to-b from-red-600/10 to-transparent" : "border-white/5 bg-zinc-900/40"}`}
              >
                {tier.highlight && (
                  <div className="absolute right-4 top-4 rounded-full bg-red-600/90 px-3 py-1 text-xs font-semibold">Best Value</div>
                )}
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-4xl font-extrabold">₹{tier.price}</span>
                  <span className="pb-1 text-sm text-zinc-400">/ mo</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500"></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`mt-6 w-full rounded-xl px-4 py-2 text-sm font-semibold transition ${tier.highlight ? "bg-red-600 text-white hover:bg-red-500" : "border border-white/10 bg-white/5 text-white hover:bg-white/10"}`}>
                  Choose {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-white/5 bg-zinc-950" aria-labelledby="testimonials">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-20 sm:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="testimonials" className="text-3xl font-extrabold md:text-4xl">Success Stories</h2>
            <p className="mt-3 text-zinc-300">Real members, real progress.</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "I lost 10kg and found confidence I hadn’t felt in years.",
                name: "Sahana M.",
              },
              {
                quote: "The classes are fun and the coaches keep me accountable.",
                name: "Ethan K.",
              },
              {
                quote: "Best decision I made this year. Energy and sleep improved.",
                name: "Priya R.",
              },
            ].map((t) => (
              <figure key={t.name} className="rounded-2xl border border-white/5 bg-zinc-900/40 p-6">
                <blockquote className="text-zinc-200">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-zinc-400">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/5 bg-zinc-950">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-20 sm:px-8 md:py-24">
          <div className="grid w-full gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold md:text-4xl">Get In Touch</h2>
              <p className="mt-3 text-zinc-300">
                Questions about classes or memberships? Send a message and our team will reach out.
              </p>

              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const data = Object.fromEntries(new FormData(form));
                  alert(`Thanks, ${'${'}data.name || "friend"}! We'll get back to you at ${'${'}data.email || "your email"}.`);
                  form.reset();
                }}
              >
                <div>
                  <label className="mb-1 block text-sm text-zinc-300">Name</label>
                  <input name="name" type="text" required className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-red-500" placeholder="Your name" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-zinc-300">Email</label>
                  <input name="email" type="email" required className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-red-500" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-zinc-300">Message</label>
                  <textarea name="message" rows={4} className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-red-500" placeholder="How can we help?" />
                </div>
                <button type="submit" className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500">
                  Send Message
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-white/5 bg-zinc-900/40 p-6">
                <h3 className="text-lg font-semibold">Location & Hours</h3>
                <p className="mt-2 text-sm text-zinc-300">123 Fit Street, Downtown, Your City</p>
                <ul className="mt-3 space-y-1 text-sm text-zinc-300">
                  <li>Mon–Fri: 5:00 AM – 10:00 PM</li>
                  <li>Sat: 6:00 AM – 8:00 PM</li>
                  <li>Sun: 7:00 AM – 6:00 PM</li>
                </ul>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/5">
                <iframe
                  title="Gym Location Map"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.036779099783!2d-122.4206792!3d37.7790262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c5a0a7a7f%3A0x9b2b4bb7d1a8a9f3!2sGym!5e0!3m2!1sen!2sus!4v1689876543210"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center gap-3">
                {[
                  { label: "Instagram", href: "#" },
                  { label: "Facebook", href: "#" },
                  { label: "YouTube", href: "#" },
                ].map((s) => (
                  <a key={s.label} href={s.href} className="text-sm text-zinc-300 underline-offset-4 hover:text-white hover:underline">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-zinc-950">
  <div className="w-full mx-auto max-w-[1600px] px-6 py-12 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-xs text-zinc-400">© {new Date().getFullYear()} Gym Pro. All rights reserved.</p>
            <div className="flex items-center gap-4 text-xs text-zinc-400">
              <a href="#" className="hover:text-zinc-200">Privacy</a>
              <span aria-hidden>•</span>
              <a href="#" className="hover:text-zinc-200">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


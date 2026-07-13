import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  HiStar,
  HiClock,
  HiMagnifyingGlass,
  HiDevicePhoneMobile,
  HiGlobeAlt,
  HiSparkles,
  HiCheckCircle,
  HiPhone,
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import JourneyAnimation from '../ui/JourneyAnimation';

const heroFeatures = [
  {
    icon: HiGlobeAlt,
    title: 'Free Domain & Hosting Guidance',
    desc: 'Zero tech confusion. We guide you to set up your domain and server with 100% ownership under your name.',
    color: 'from-blue-500/10 to-blue-500/20 text-blue-600 border-blue-100',
  },
  {
    icon: HiDevicePhoneMobile,
    title: 'Mobile Responsive Design',
    desc: '100% pixel-perfect layouts optimized to load blazing fast and look stunning on all smartphones & tablets.',
    color: 'from-purple-500/10 to-purple-500/20 text-purple-600 border-purple-100',
  },
  {
    icon: HiMagnifyingGlass,
    title: 'SEO-Ready Website',
    desc: 'Structured HTML, schema markup, and speed optimizations built-in to rank high on Google from day one.',
    color: 'from-amber-500/10 to-amber-500/20 text-amber-600 border-amber-100',
  },
  {
    icon: HiClock,
    title: 'Fast 7-Day Delivery',
    desc: 'We respect your time. Launch a professional corporate website ready for business in just one week.',
    color: 'from-emerald-500/10 to-emerald-500/20 text-emerald-600 border-emerald-100',
  },
  {
    icon: HiCheckCircle,
    title: '30 Days Free Support',
    desc: 'Post-launch peace of mind. We handle minor content edits, security updates, and backups absolutely free.',
    color: 'from-rose-500/10 to-rose-500/20 text-rose-600 border-rose-100',
  },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Only apply parallax on larger screens to prevent mobile overflow
  const yRight = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yLeft = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);



  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-24 bg-white">
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />
      </div>

      <div className="container-px grid items-start gap-12 lg:items-start lg:grid-cols-12">
        {/* Left Side Content - 6 cols */}
        <motion.div
          style={isMobile ? {} : { y: yLeft, opacity }}
          className="relative z-10 w-full min-w-0 lg:col-span-6 flex flex-col items-start"
        >
          {/* Trust Rating Badge */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-800 shadow-sm"
          >
            <span className="flex items-center gap-0.5 text-amber-500">
              <HiStar className="h-4 w-4 fill-current" />
              <HiStar className="h-4 w-4 fill-current" />
              <HiStar className="h-4 w-4 fill-current" />
              <HiStar className="h-4 w-4 fill-current" />
              <HiStar className="h-4 w-4 fill-current" />
            </span>
            <span>4.9/5 Google Rating (150+ Websites Delivered)</span>
          </motion.div>

          {/* New Optimized Headline (Point 1) */}
          <motion.h1
            className="mt-4 font-extrabold tracking-tight text-ink-900 leading-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Get a Professional Business Website in <span className="text-gradient">7 Days</span> – Starting at <span className="text-gradient">₹9,999</span>
          </motion.h1>

          {/* Subheadline (Point 1) */}
          <motion.p
            className="mt-3 text-sm font-bold uppercase tracking-wider text-primary-600 sm:text-base"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            Free Consultation • Mobile-Friendly • SEO Ready
          </motion.p>

          {/* Above-the-fold CTA Buttons (Point 2) */}
          <motion.div
            className="mt-6 flex flex-col gap-3 w-full sm:w-auto sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white shadow-md hover:bg-primary-700 transition duration-200 text-center cursor-pointer"
            >
              <HiSparkles className="h-5 w-5" />
              Get Free Quote
            </a>

            <a
              href="tel:+917989692202"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-6 text-sm font-bold text-ink-700 shadow-sm hover:bg-ink-50 hover:border-ink-300 transition duration-200 text-center"
            >
              <HiPhone className="h-5 w-5 text-primary-600" />
              Call Now
            </a>

            <a
              href="https://wa.me/917989692202?text=Hi%20SMANV%20IT,%20I'm%20interested%20in%20a%20professional%20business%20website%20starting%20at%20%E2%82%B99,999."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-bold text-white shadow-md hover:bg-emerald-700 transition duration-200 text-center"
            >
              <FaWhatsapp className="h-5 w-5 text-white" />
              WhatsApp Now
            </a>
          </motion.div>

          {/* Highlights of Why Choose Us with high-level animation (Point 6) */}
          <div className="mt-8 w-full border-t border-ink-100 pt-6">
            <h3 className="text-base font-bold text-ink-900 tracking-tight uppercase mb-4">
              Why Choose SMANV IT
            </h3>
            <div className="grid gap-3 sm:grid-cols-1">
              {heroFeatures.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                    className="flex gap-4 p-3 rounded-2xl border border-ink-100 bg-white/60 hover:bg-white shadow-soft hover:shadow-card transition duration-200 group"
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} border transition duration-200 group-hover:scale-110`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-ink-900">{feature.title}</h4>
                      <p className="mt-0.5 text-xs text-ink-500 leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Side Simulator Animation (replaces Form) */}
        <motion.div
          style={isMobile ? {} : { y: yRight }}
          className="relative z-10 w-full min-w-0 lg:col-span-6 lg:ml-auto lg:mt-0 lg:pt-0"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <JourneyAnimation />
        </motion.div>
      </div>
    </section>
  );
}

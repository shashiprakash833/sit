import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  HiStar,
  HiSparkles,
  HiPhone,
  HiChatBubbleLeftRight,
  HiDevicePhoneMobile,
  HiMagnifyingGlass,
  HiClock,
  HiShieldCheck,
} from 'react-icons/hi2';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import JourneyAnimation from '../ui/JourneyAnimation';

const highlightBadges = [
  {
    title: 'Free Consultation',
    desc: 'Expert strategic blueprint & planning session.',
    icon: HiChatBubbleLeftRight,
    gradient: 'from-blue-500/5 to-indigo-500/5 hover:from-blue-500/10 hover:to-indigo-500/10 border-blue-500/10 text-blue-600',
    dotColor: 'bg-blue-500',
  },
  {
    title: 'Mobile-Friendly',
    desc: '100% pixel-perfect responsive layout on all devices.',
    icon: HiDevicePhoneMobile,
    gradient: 'from-purple-500/5 to-pink-500/5 hover:from-purple-500/10 hover:to-pink-500/10 border-purple-500/10 text-purple-600',
    dotColor: 'bg-purple-500',
  },
  {
    title: 'SEO Ready',
    desc: 'Optimized standard structure to rank fast on Google.',
    icon: HiMagnifyingGlass,
    gradient: 'from-amber-500/5 to-orange-500/5 hover:from-amber-500/10 hover:to-orange-500/10 border-amber-500/10 text-amber-600',
    dotColor: 'bg-amber-500',
  },
  {
    title: 'Fast 7-Day Delivery',
    desc: 'Rapid development and launch in just one week.',
    icon: HiClock,
    gradient: 'from-emerald-500/5 to-teal-500/5 hover:from-emerald-500/10 hover:to-teal-500/10 border-emerald-500/10 text-emerald-600',
    dotColor: 'bg-emerald-500',
  },
  {
    title: '30 Days Free Support',
    desc: 'Post-launch maintenance, security, and content updates.',
    icon: HiShieldCheck,
    gradient: 'from-rose-500/5 to-red-500/5 hover:from-rose-500/10 hover:to-red-500/10 border-rose-500/10 text-rose-600',
    dotColor: 'bg-rose-500',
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
            Get a Professional Business Website in <span className="text-gradient">7 Days</span> – Starting at <span className="line-through text-ink-400 font-normal text-[0.7em] mr-2">₹22,000</span><span className="text-gradient">₹9,999</span>
          </motion.h1>

          {/* Subheadline Highlight Grid (Point 1 & 6) */}
          <div className="mt-5 grid grid-cols-2 gap-2 max-w-lg w-full">
            {highlightBadges.map((badge, idx) => {
              const Icon = badge.icon;
              const isLast = idx === highlightBadges.length - 1;
              return (
                <motion.div
                  key={badge.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border bg-gradient-to-r ${badge.gradient} backdrop-blur-sm shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] ${isLast ? 'col-span-2' : ''}`}
                >
                  {/* Icon Box */}
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm border border-slate-100/50 text-current">
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] sm:text-xs font-extrabold text-ink-900 tracking-tight truncate">
                      {badge.title}
                    </h4>
                  </div>
                  <span className={`inline-block h-1 w-1 rounded-full ${badge.dotColor} animate-pulse shrink-0`} />
                </motion.div>
              );
            })}
          </div>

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
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                  // Focus the name input inside the contact form after scroll transition
                  setTimeout(() => {
                    const nameInput = contactSection.querySelector('input[name="name"]') as HTMLInputElement;
                    if (nameInput) nameInput.focus();
                  }, 800);
                }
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

          {/* Social Media Links (Visible on all devices, especially optimized for mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-6 flex flex-wrap items-center gap-3 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2.5 shadow-sm"
          >
            <span className="text-[11px] font-extrabold text-ink-500 uppercase tracking-wider">Follow Us:</span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/smanvgroups"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-100 bg-white text-ink-600 shadow-sm transition-all duration-300 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] hover:shadow-[0_0_12px_rgba(24,119,242,0.35)]"
                aria-label="Facebook"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/smanv_groups/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-100 bg-white text-ink-600 shadow-sm transition-all duration-300 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white hover:border-[#ee2a7b] hover:shadow-[0_0_12px_rgba(238,42,123,0.35)]"
                aria-label="Instagram"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/smanv-groups/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-100 bg-white text-ink-600 shadow-sm transition-all duration-300 hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] hover:shadow-[0_0_12px_rgba(0,119,181,0.35)]"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
            </div>
          </motion.div>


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

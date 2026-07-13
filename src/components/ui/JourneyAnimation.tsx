import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Play,
  Share2,
  MapPin,
  Sparkles,
  MessageCircle,
  Code,
  Globe,
} from 'lucide-react';

export default function JourneyAnimation() {
  const [clickCount, setClickCount] = useState(0);

  // Trigger interactive wave shockwave when user clicks the megaphone
  const handleMegaphoneClick = () => {
    setClickCount((prev) => prev + 1);
  };

  return (
    <div className="relative w-full aspect-[4/3] max-w-[620px] lg:max-w-none mx-auto select-none overflow-visible flex items-center justify-center">
      {/* BACKGROUND GLOWS AND DECORATIVE DOTS GRID */}
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      {/* SOFT ORBIT BLURS (BRAND FAMILIAR GLOWS) */}
      <div className="absolute top-[30%] left-[25%] w-[250px] h-[150px] rounded-full bg-primary-400/10 blur-[60px] -z-10 pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-[20%] right-[15%] w-[180px] h-[120px] rounded-full bg-accent-400/10 blur-[50px] -z-10 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      {/* MAIN ANIMATION CONTAINER */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* SVG CANVAS FOR ORBIT LINES, DECORATIVE CONNECTORS, AND CENTRAL ILLUSTRATION */}
        <svg
          viewBox="0 0 540 420"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
        >
          <defs>
            {/* Primary Blue & Accent Cyan Gradients matching SMANV IT style */}
            <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" /> {/* Blue 500 */}
              <stop offset="100%" stopColor="#1d4ed8" /> {/* Blue 700 */}
            </linearGradient>
            
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" /> {/* Cyan 400 */}
              <stop offset="100%" stopColor="#0891b2" /> {/* Cyan 600 */}
            </linearGradient>

            <linearGradient id="mouthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" /> {/* Dark interior */}
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            <linearGradient id="softGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* BACKGROUND CONCENTRIC ORBIT ELLIPSES (Tilted and styled like Quantech reference) */}
          <g className="opacity-85">
            {/* Inner Orbit (Accent color) */}
            <ellipse
              cx="260"
              cy="210"
              rx="155"
              ry="52"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeDasharray="6,4"
              transform="rotate(-18, 260, 210)"
            />
            {/* Middle Main Orbit (Primary Blue) */}
            <ellipse
              cx="260"
              cy="210"
              rx="210"
              ry="74"
              fill="none"
              stroke="#bfdbfe"
              strokeWidth="2.2"
              transform="rotate(-28, 260, 210)"
            />
            {/* Outer Giant Orbit */}
            <ellipse
              cx="260"
              cy="210"
              rx="250"
              ry="92"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1.2"
              strokeDasharray="4,6"
              transform="rotate(-34, 260, 210)"
            />
          </g>

          {/* ANIMATED ORBITING BEADS (Circles sliding along path) */}
          {/* Cyan Bead Inner */}
          <motion.circle
            r="5"
            fill="#06b6d4"
            stroke="#0f172a"
            strokeWidth="1.5"
            animate={{
              cx: [130, 260, 390, 260, 130],
              cy: [175, 235, 185, 155, 175],
            }}
            transition={{
              repeat: Infinity,
              duration: 8,
              ease: "linear"
            }}
          />
          {/* Blue Bead Outer */}
          <motion.circle
            r="6.5"
            fill="#2563eb"
            stroke="#ffffff"
            strokeWidth="2"
            animate={{
              cx: [440, 260, 80, 260, 440],
              cy: [280, 140, 150, 300, 280],
            }}
            transition={{
              repeat: Infinity,
              duration: 12,
              ease: "linear"
            }}
          />

          {/* DECORATIVE CONE SHOCKWAVES (Radiates when clicking megaphone) */}
          <g key={clickCount}>
            {clickCount > 0 && (
              <>
                <motion.path
                  d="M 120,170 C 80,140 80,240 120,210"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ opacity: 0.8, scale: 0.8, x: 0 }}
                  animate={{ opacity: 0, scale: 1.5, x: -70 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
                <motion.path
                  d="M 110,150 C 60,110 60,270 110,230"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ opacity: 0.6, scale: 0.8, x: -10 }}
                  animate={{ opacity: 0, scale: 1.7, x: -110 }}
                  transition={{ duration: 1.0, ease: "easeOut", delay: 0.15 }}
                />
              </>
            )}
          </g>

          {/* GENTLE SOUND WAVE RIPPLES (Broadcasting Waves) */}
          <g className="stroke-primary-500/30 fill-none">
            <motion.path
              d="M 130,175 C 100,155 100,225 130,205"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />
            <motion.path
              d="M 115,160 C 75,130 75,250 115,220"
              strokeWidth="1.5"
              strokeLinecap="round"
              animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.92, 1.08, 0.92] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
            />
          </g>
        </svg>

        {/* ==========================================
            CENTRAL MEGAPHONE ARTWORK (SVG + INTERACTIVE)
            ========================================== */}
        <motion.div
          className="absolute z-20 cursor-pointer pointer-events-auto"
          style={{ width: 280, height: 260 }}
          whileHover={{ scale: 1.04, rotate: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleMegaphoneClick}
          title="Click to Broadcast leads!"
        >
          <svg
            viewBox="0 0 300 280"
            className="w-full h-full overflow-visible drop-shadow-[0_12px_36px_rgba(37,99,235,0.18)]"
          >
            {/* Base Megaphone elements in a rotated group targeting bottom-left projection */}
            <g transform="translate(155, 140) rotate(-23)">
              
              {/* 1. HANDLE (Deep ink gray) */}
              <path
                d="M 75,22 L 65,95 C 63,101 78,103 80,95 L 90,22 Z"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Trigger Button on Handle */}
              <circle cx="75" cy="52" r="5" fill="#f43f5e" stroke="#0f172a" strokeWidth="2" />

              {/* 2. REAR DRIVER ACCENT (Metallic slate cap) */}
              <path
                d="M 80,-25 L 122,-25 C 127,-25 127,25 122,25 L 80,25 Z"
                fill="#f1f5f9"
                stroke="#0f172a"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Back Rounded Cap */}
              <ellipse
                cx="122"
                cy="0"
                rx="8"
                ry="25"
                fill="#475569"
                stroke="#0f172a"
                strokeWidth="3.5"
              />

              {/* 3. MAIN CONE BODY (Elegant High-Contrast White) */}
              <path
                d="M -90,-70 L 80,-25 C 80,-25 80,25 80,25 L -90,70 Z"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* 4. MID BAND ACCENT (Dynamic Blue & Cyan Gradient Stripe) */}
              <path
                d="M -25,-52 L 22,-40 C 22,-40 22,40 22,40 L -25,52 Z"
                fill="url(#primaryGradient)"
                stroke="#0f172a"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M 2,-42 L 22,-40 C 22,-40 22,40 22,40 L 2,42 Z"
                fill="url(#accentGradient)"
                opacity="0.95"
              />

              {/* 5. MOUTH INNER THROAT (Sleek Contrast elliptical cone) */}
              <ellipse
                cx="-90"
                cy="0"
                rx="20"
                ry="68"
                fill="url(#mouthGradient)"
                stroke="#0f172a"
                strokeWidth="3.5"
              />

              {/* 6. CONE CENTER CORE (Vibrant Cyan Core Dome) */}
              <path
                d="M -90,-24 C -68,-24 -68,24 -90,24"
                fill="url(#accentGradient)"
                stroke="#0f172a"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* 7. DESIGN GRAPHICS / SLOTS FOR DIMENSION */}
              <path d="M -15,-20 L 5,-15" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
              <path d="M -10,-5 L 10,-3" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
            </g>
          </svg>
        </motion.div>

        {/* ==========================================
            FLOATING BRAND-FAMILIAR INTERACTIVE BADGES
            ========================================== */}

        {/* BADGE 1: HEART (Slate/Black Base with white Heart) - Top Right */}
        <motion.div
          className="absolute top-[12%] right-[10%] z-30"
          animate={{
            y: [-12, 12, -12],
            x: [-6, 6, -6],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-white shadow-soft hover:shadow-glow border-2 border-ink-800 transition duration-300">
            <Heart className="h-6 w-6 text-red-400 fill-red-400" />
          </div>
        </motion.div>

        {/* BADGE 2: SHARE / CONNECTIONS (White/Blue base with cyan nodes) - Middle Right */}
        <motion.div
          className="absolute top-[32%] right-0 z-30"
          animate={{
            y: [10, -10, 10],
            x: [6, -6, 6],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ecfeff] text-accent-600 shadow-soft border-2 border-accent-200 hover:border-accent-400 transition duration-300">
            <Share2 className="h-5 w-5 stroke-[2.5]" />
          </div>
        </motion.div>

        {/* BADGE 3: PLAY / DIGITAL STREAM (Slate/Black with white Play) - Lower Middle Right */}
        <motion.div
          className="absolute top-[55%] right-[6%] z-30"
          animate={{
            y: [-8, 8, -8],
            x: [5, -5, 5],
          }}
          transition={{
            duration: 6.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <div className="flex h-13 w-13 items-center justify-center rounded-full bg-ink-900 text-white shadow-soft border-2 border-ink-800 hover:scale-110 transition duration-300">
            <Play className="h-5 w-5 fill-white ml-0.5" />
          </div>
        </motion.div>

        {/* BADGE 4: LOCATION PIN / CLIENT REACH (Vibrant Cyan with white pin) - Bottom Right */}
        <motion.div
          className="absolute bottom-[10%] right-[16%] z-30"
          animate={{
            y: [12, -12, 12],
            x: [-8, 8, -8],
          }}
          transition={{
            duration: 7.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#22d3ee] to-[#0891b2] text-white shadow-glow border-2 border-white hover:rotate-12 transition duration-300">
            <MapPin className="h-6 w-6 stroke-[2.2]" />
          </div>
        </motion.div>

        {/* BADGE 5: CLIENT CONVERSATION / CHAT (Vibrant Emerald with white Message) - Left / Front */}
        <motion.div
          className="absolute top-[20%] left-0 z-30"
          animate={{
            y: [-9, 9, -9],
            x: [-4, 4, -4],
            scale: [0.98, 1.05, 0.98],
          }}
          transition={{
            duration: 5.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2,
          }}
        >
          <div className="flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] text-white shadow-glow border-2 border-white hover:scale-108 transition duration-300">
            <MessageCircle className="h-5 w-5 fill-white" />
          </div>
        </motion.div>

        {/* BADGE 6: HIGH-PERFORMANCE CODE (White/Primary Blue with code brackets) - Bottom Left */}
        <motion.div
          className="absolute bottom-[24%] left-[4%] z-30"
          animate={{
            y: [10, -10, 10],
            x: [6, -6, 6],
          }}
          transition={{
            duration: 7.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.2,
          }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary-600 shadow-soft border-2 border-primary-100 hover:border-primary-400 transition duration-300">
            <Code className="h-5 w-5 stroke-[2.5]" />
          </div>
        </motion.div>


        {/* ==========================================
            SPARKLING FOUR-POINT BLACK/SLATE STARS
            ========================================== */}
        
        {/* Large Sparkle (Bottom Left) */}
        <motion.div
          className="absolute bottom-[16%] left-[22%] z-10 text-ink-900"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 40 40" className="w-10 h-10 fill-current">
            <path d="M 20,0 Q 20,20 0,20 Q 20,20 20,40 Q 20,20 40,20 Q 20,20 20,0 Z" />
          </svg>
        </motion.div>

        {/* Small Sparkle (Bottom Center) */}
        <motion.div
          className="absolute bottom-[8%] left-[46%] z-10 text-ink-900"
          animate={{
            scale: [0.8, 1.1, 0.8],
            rotate: [360, 270, 180, 90, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M 12,0 Q 12,12 0,12 Q 12,12 12,24 Q 12,12 24,12 Q 12,12 12,0 Z" />
          </svg>
        </motion.div>

        {/* Tiny Sparkle (Top Center/Left) */}
        <motion.div
          className="absolute top-[8%] left-[34%] z-10 text-accent-500"
          animate={{
            scale: [0.7, 1.15, 0.7],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>


        {/* ==========================================
            FLOATING COLOR DOTS / DECORATIONS
            ========================================== */}
        
        {/* Soft Green Dot (Right side of orbits) */}
        <motion.div
          className="absolute bottom-[18%] right-[32%] w-3.5 h-3.5 rounded-full bg-[#a3e635] border border-ink-900"
          animate={{
            scale: [1, 1.3, 1],
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Soft Blue Dot (Top center) */}
        <motion.div
          className="absolute top-[28%] left-[38%] w-3 h-3 rounded-full bg-primary-400/80"
          animate={{
            y: [5, -5, 5],
            x: [-5, 5, -5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating Indicator label ("BROADCAST LIVE" or "9.9k Inquiries") */}
        <motion.div
          className="absolute bottom-[3%] right-[2%] bg-white/95 backdrop-blur border border-emerald-100 rounded-xl px-2.5 py-1 flex items-center gap-1.5 shadow-card pointer-events-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-bold text-ink-900 tracking-tight">10x Leads Delivered</span>
        </motion.div>

        {/* Click Prompt */}
        <div className="absolute top-[1%] left-1/2 -translate-x-1/2 text-[10px] font-mono text-ink-400 select-none pointer-events-none opacity-80 flex items-center gap-1">
          <Globe className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '24s' }} />
          <span>Interactive Digital Hub</span>
        </div>
      </div>
    </div>
  );
}

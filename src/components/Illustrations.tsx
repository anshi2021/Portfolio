import { motion } from 'motion/react';

interface IllustrationProps {
  color?: string;
  className?: string;
  themeId?: string;
}

// 1. Sculpture with puzzle parts and gears
export function SculpturePuzzle({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full text-zinc-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        {/* Soft glowing radial gradient backdrop */}
        <defs>
          <radialGradient id="glow-puz" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="url(#glow-puz)" />
        
        {/* Gear rotate animations */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="origin-[160px_80px] text-amber-500"
        >
          <path d="M155,80 C155,77 157,75 160,75 C163,75 165,77 165,80 C165,83 163,85 160,85 C157,85 155,83 155,80 Z" stroke="currentColor" fill="none" strokeWidth="2" />
          <path d="M160,70 L160,73 M160,87 L160,90 M150,80 L153,80 M167,80 L170,80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>
        
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="origin-[40px_100px] text-pink-500"
        >
          <path d="M35,100 C35,97 37,95 40,95 C43,95 45,97 45,100 C45,103 43,105 40,105 C37,105 35,103 35,100 Z" stroke="currentColor" fill="none" strokeWidth="1.5" />
          <path d="M40,92 L40,94 M40,106 L40,108 M32,100 L34,100 M46,100 L48,100" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Orbit check icon */}
        <circle cx="45" cy="50" r="12" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M41,50 L44,53 L49,47" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Floating Puzzle components */}
        <motion.path
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          d="M136,55 L150,55 L150,65 C146,65 146,70 150,70 L150,75 L136,75 L136,68 M136,55 Z"
          fill="#ec4899"
          className="drop-shadow-md"
        />

        <motion.path
          animate={{ y: [0, 8, 0], x: [0, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          d="M30,135 L48,135 L48,145 L41,145 C41,148 37,148 37,145 L30,145 Z"
          fill="#eab308"
          className="drop-shadow-md"
        />

        {/* Dynamic Greek Bust (Puzzle themed) */}
        <path d="M70,160 C70,160 70,140 76,132 C82,124 81,114 74,104 C67,94 65,80 75,70 C85,60 110,58 120,70 C130,82 128,102 120,114 C112,126 112,136 118,144 C124,152 124,160 124,160" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        
        {/* Abstract double face line */}
        <path d="M102,72 C108,72 110,80 110,88 C110,96 102,108 98,114 C94,120 94,136 94,136" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
        
        {/* Hair line segments */}
        <path d="M80,72 C78,63 88,60 92,67 C96,62 108,61 110,68 C112,63 124,66 122,74" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M73,85 C67,82 69,74 76,77" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M124,86 C131,84 130,76 123,79" fill="none" stroke="currentColor" strokeWidth="2" />

        {/* Puzzle cracks on face */}
        <path d="M90,78 L100,82 L96,90 L108,94" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
        
        {/* Little decorative stars */}
        <polygon points="160,115 162,120 167,120 163,123 165,128 160,125 155,128 157,123 153,120 158,120" fill="#f59e0b" />
        <polygon points="144,140 145,143 148,143 146,145 147,148 144,146 141,148 142,145 140,143 143,143" fill="#38bdf8" />
      </svg>
    </div>
  );
}

// 2. Sculpture with lightbulb brain and rocket
export function SculptureBulb({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full text-zinc-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        <defs>
          <radialGradient id="glow-bulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#eab308" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Glow backdrop aligned with opened brain */}
        <circle cx="100" cy="72" r="50" fill="url(#glow-bulb)" />

        {/* Orbit loop */}
        <ellipse cx="100" cy="140" rx="45" ry="15" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Orbit Rocket */}
        <motion.g
          animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="text-amber-400"
        >
          <path d="M152,90 L160,82 L163,88 L155,96 Z" fill="currentColor" />
          <path d="M160,82 C163,77 166,74 167,73 C166,75 163,78 158,83 M153,92 L148,97" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="148,93 145,98 150,96" fill="#f43f5e" />
        </motion.g>

        {/* Opened Bust Statue */}
        <g stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round">
          {/* Base shoulders */}
          <path d="M70,165 C70,165 72,142 78,135 C84,128 83,118 76,108 C70,100 68,88 74,80" />
          <path d="M124,165 C124,165 122,142 116,135 C110,128 111,118 118,108 C124,100 126,88 120,80" />
        </g>
        
        {/* Diagonal brain separation cut */}
        <path d="M74,80 C74,80 94,84 104,78 C114,72 120,80 120,80" stroke="currentColor" strokeWidth="3" fill="none" />

        {/* Inside opened head: Floating golden lightbulb and circuit tech */}
        <motion.g
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Circuit nodes */}
          <path d="M100,75 L100,52" stroke="#eab308" strokeWidth="2.5" />
          <circle cx="100" cy="46" r="10" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
          {/* Bulb filaments */}
          <path d="M96,46 L104,46 M98,42 L102,42" stroke="#854d0e" strokeWidth="1.5" />
          <circle cx="95" cy="46" r="1.5" fill="#ca8a04" />
          <circle cx="105" cy="46" r="1.5" fill="#ca8a04" />
          
          <path d="M90,78 L85,73 M110,76 L115,70" stroke="#fef08a" strokeWidth="2" />
          <circle cx="85" cy="73" r="3" fill="#eab308" />
          <circle cx="115" cy="70" r="3" fill="#eab308" />
        </motion.g>

        {/* Head profile details */}
        <path d="M88,102 C84,105 84,112 88,115 C92,118 94,124 92,130" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}

// 3. Sculpture with swag pixel sunglasses and blowing bubblegum
export function SculptureGlasses({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full text-zinc-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        <defs>
          <linearGradient id="bubble-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
        </defs>

        {/* Background circular halo */}
        <circle cx="100" cy="100" r="65" fill="#4c1d95" fillOpacity="0.15" stroke="#7c3aed" strokeWidth="1" strokeDasharray="5 5" />

        {/* Greek Bust */}
        <path d="M70,165 C70,165 70,142 76,134 C82,126 81,114 74,104 C67,94 65,80 75,70 C85,60 110,58 120,70 C130,82 128,102 120,114 C112,126 112,136 118,144 C124,152 124,165 124,165" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        {/* Hair waves */}
        <path d="M80,70 C75,60 88,58 92,65 C96,58 112,60 112,68 C116,60 125,64 122,72" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M74,80 C70,76 72,70 78,73" fill="none" stroke="currentColor" strokeWidth="2" />

        {/* Pixels Thug Life Sunglasses */}
        <motion.g
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
        >
          {/* Black blocks representing pixel shades */}
          <rect x="74" y="86" width="22" height="10" fill="#000000" stroke="#ffffff" strokeWidth="1" />
          <rect x="104" y="86" width="22" height="10" fill="#000000" stroke="#ffffff" strokeWidth="1" />
          <rect x="96" y="88" width="8" height="4" fill="#000000" />
          <rect x="68" y="88" width="6" height="4" fill="#000000" />
          <rect x="126" y="88" width="6" height="4" fill="#000000" />
          {/* White glares */}
          <rect x="76" y="88" width="4" height="4" fill="#ffffff" />
          <rect x="106" y="88" width="4" height="4" fill="#ffffff" />
        </motion.g>

        {/* Blowing Bubblegum pink bubble */}
        <motion.circle
          cx="96"
          cy="110"
          animate={{ r: [10, 26, 10] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          fill="url(#bubble-grad)"
          className="drop-shadow-lg opacity-90"
        />

        {/* Cool floating note and layout icons around */}
        <path d="M145,100 L155,100 L155,112 L145,112 Z M149,104 L151,104 M149,108 L153,108" stroke="#f59e0b" strokeWidth="1.5" fill="none" />
        <path d="M45,130 Q35,120 45,110 Q55,120 45,130" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}

// 4. Sculpture with face mask, pillars, and targets
export function SculptureMask({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full text-zinc-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        {/* Outer Tech rings */}
        <circle cx="100" cy="100" r="75" fill="none" stroke="#ec4899" strokeWidth="1" strokeDasharray="1 4" />
        
        {/* Target overlay indicator */}
        <path d="M150,110 L160,110 M155,105 L155,115" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
        <circle cx="155" cy="110" r="10" fill="none" stroke="#fbbf24" strokeWidth="1.5" />

        {/* Chess knight graphic representing adaptive strategy */}
        <motion.path
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          d="M150,75 C150,71 145,63 150,55 C152,53 157,53 157,55 C157,58 152,60 152,65 C155,65 160,61 163,64 C166,67 161,72 159,75 L165,75 L165,85 L145,85 L145,78"
          fill="none"
          stroke="#eab308"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Bust Statue */}
        <g stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M70,165 C70,165 70,142 76,134 C82,126 81,114 74,104 C67,94 65,80 75,70 C85,60 110,58 120,70 C130,82 128,102 120,114 C112,126 112,136 118,144 C124,152 124,165 124,165" />
          {/* Hair loops */}
          <path d="M82,70 C79,62 86,60 90,66 C94,60 108,61 110,68 C112,62 122,65 121,72" />
        </g>
        
        {/* Glowing Face Mask (Yellow surgical / cyber mask overlay) */}
        <motion.g
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-amber-400 fill-amber-500/10"
        >
          {/* The main mask fabric block */}
          <path d="M84,105 L116,98 L122,118 L86,128 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Horizontal fold lines */}
          <path d="M85,112 L118,105" stroke="currentColor" strokeWidth="1.5" />
          <path d="M86,120 L120,112" stroke="currentColor" strokeWidth="1.5" />
          {/* Ear loops straps */}
          <path d="M84,105 L76,108 M86,128 L78,124" stroke="currentColor" strokeWidth="1" />
          <path d="M116,98 L123,101 M122,118 L126,114" stroke="currentColor" strokeWidth="1" />
        </motion.g>

        {/* Abstract side lines */}
        <path d="M50,90 L50,120" stroke="#f43f5e" strokeWidth="3" strokeDasharray="6 3" />
        <rect x="44" y="80" width="12" height="6" fill="#f43f5e" />
      </svg>
    </div>
  );
}

// 5. Sculpture with glowing lasers
export function SculptureLaser({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full text-zinc-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        {/* Radial grid */}
        <circle cx="100" cy="110" r="45" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="1 6" className="animate-spin origin-center" style={{ animationDuration: '30s' }} />

        {/* Bust */}
        <path d="M70,165 C70,165 70,142 76,134 C82,126 81,114 74,104 C67,94 65,80 75,70 C85,60 110,58 120,70 C130,82 128,102 120,114 C112,126 112,136 118,144 C124,152 124,165 124,165" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        
        {/* SciFi Visor Plate on back-cut profile */}
        <path d="M68,110 C68,110 60,112 55,116 C50,120 54,128 62,130 C70,132 76,124 76,124" stroke="#6366f1" strokeWidth="2.5" fill="none" />

        {/* Laser Eyes: Beams shooting down right */}
        <motion.g
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {/* Left eye laser */}
          <line x1="91" y1="92" x2="160" y2="120" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" className="drop-shadow-[0_0_10px_#f43f5e]" />
          <circle cx="91" cy="92" r="3" fill="#ffffff" />
          
          {/* Right eye laser */}
          <line x1="108" y1="90" x2="175" y2="114" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" className="drop-shadow-[0_0_10px_#f43f5e]" />
          <circle cx="108" cy="90" r="3" fill="#ffffff" />
          
          {/* Focal explosion on end */}
          <circle cx="168" cy="117" r="8" fill="#eab308" fillOpacity="0.3" />
          <polygon points="168,111 170,115 174,115 171,118 172,122 168,120 164,122 165,118 162,115 166,115" fill="#fbbf24" />
        </motion.g>

        {/* Antenna/Soundwave icon */}
        <path d="M150,55 A 15,15 0 0 1 170,75" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M154,59 A 10,10 0 0 1 166,71" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <circle cx="158" cy="74" r="2.5" fill="#f43f5e" />
      </svg>
    </div>
  );
}

// 6. Sculpture melting dripping with digital wireframes
export function SculptureDrip({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full text-zinc-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        {/* Background glitch mesh */}
        <path d="M45,140 L155,140" stroke="#f43f5e" strokeWidth="2" />
        <path d="M45,144 L155,144" stroke="#38bdf8" strokeWidth="1" />
        
        {/* Half statue style */}
        <g stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round">
          {/* Upper bust is fine */}
          <path d="M80,68 C85,58 110,56 120,68 C130,80 128,95 120,105" />
          <path d="M74,80 C68,88 66,98 74,106 C80,111 81,118 78,124" />
          <path d="M80,70 C75,64 85,61 88,67 M96,62 C102,62 108,68 108,68" />
        </g>

        {/* Glitch half face dripping */}
        <motion.g
          animate={{ y: [0, 2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Melt drips */}
          <path d="M84,106 C84,116 88,114 88,122 C88,128 84,130 84,135 C84,138 86,140 88,140" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M96,108 C96,120 100,125 100,132 C100,138 97,142 97,146 C97,149 100,150 102,148 C104,146 104,138 106,134" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M112,106 C112,112 110,116 112,124 C114,130 114,136 112,142" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
        </motion.g>

        {/* Digital Grid matrix under melting base */}
        <polygon points="60,150 140,150 150,175 50,175" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="4 2" />
        <line x1="100" y1="150" x2="100" y2="175" stroke="#22c55e" strokeWidth="1" />
        <line x1="80" y1="150" x2="72" y2="175" stroke="#22c55e" strokeWidth="1" />
        <line x1="120" y1="150" x2="128" y2="175" stroke="#22c55e" strokeWidth="1" />

        {/* Tech stats icons floating */}
        <rect x="145" y="145" width="16" height="16" fill="none" stroke="#ca8a04" strokeWidth="1.5" />
        <circle cx="153" cy="153" r="4" fill="#ca8a04" />
      </svg>
    </div>
  );
}

// 7. Punk Skeleton Mascot dressed in a bright hot pink grid blazer with modern crown and sunglasses
export function SkeletonPunk({ className = 'h-64 w-auto mx-auto', themeId }: IllustrationProps) {
  // We can change styling details slightly depending on theme to look premium
  const blazerColor = themeId === 'emerald-gold' ? 'fill-amber-500' : themeId === 'sunset-mirage' ? 'fill-orange-500' : 'fill-pink-500';
  const blazerStroke = themeId === 'emerald-gold' ? 'stroke-amber-300' : 'stroke-white';
  const gridLineColor = themeId === 'emerald-gold' ? 'stroke-amber-600/50' : 'stroke-white/40';

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
        {/* Soft yellow radial backlights */}
        <defs>
          <radialGradient id="glow-punk" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="120" r="90" fill="url(#glow-punk)" />

        {/* Orbit decoration */}
        <motion.path
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="origin-[100px_100px] stroke-amber-400"
          d="M100,15 A85,85 0 0,1 185,100"
          fill="none"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />

        {/* Little atom / physics orbit icon */}
        <ellipse cx="170" cy="80" rx="14" ry="5" fill="none" stroke="#10b981" strokeWidth="1" transform="rotate(30 170 80)" />
        <ellipse cx="170" cy="80" rx="14" ry="5" fill="none" stroke="#10b981" strokeWidth="1" transform="rotate(-30 170 80)" />
        <circle cx="170" cy="80" r="2.5" fill="#10b981" />

        {/* Punk Mohawk/Mane Hair (Neon Yellow or Cyan) */}
        <path d="M96,35 L98,20 L104,20 L104,32 L112,24 L114,35 L124,30 L118,50 L110,50 Z" fill="#eab308" />

        {/* Golden crown */}
        <polygon points="90,44 85,30 98,38 105,28 112,38 125,30 120,44" fill="#fbbf24" stroke="#ca8a04" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="85" cy="30" r="1.5" fill="#ffffff" />
        <circle cx="105" cy="28" r="1.5" fill="#ffffff" />
        <circle cx="125" cy="30" r="1.5" fill="#ffffff" />

        {/* Skull Head */}
        <g fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round">
          {/* Cranium base */}
          <path d="M82,85 C82,60 128,60 128,85 C128,95 125,105 118,105 L118,114 L92,114 L92,105 C85,105 82,95 82,85 Z" />
          {/* Teeth carve slots */}
          <path d="M96,110 L96,114 M100,108 L100,114 M104,110 L104,114 M108,108 L108,114" />
          {/* Cheekbones */}
          <path d="M82,90 L90,92 L92,102 M128,90 L120,92 L118,102" fill="none" />
        </g>
        
        {/* Nose cavity */}
        <polygon points="102,96 98,104 106,104" fill="#1e293b" />

        {/* Cool modern teal/cyan squared sunglasses */}
        <g fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2">
          {/* Glasses frame */}
          <rect x="75" y="78" width="24" height="15" rx="3" />
          <rect x="111" y="78" width="24" height="15" rx="3" />
          <line x1="99" y1="84" x2="111" y2="84" strokeWidth="3" />
          {/* Mirror effect reflection */}
          <path d="M78,81 L94,90 M114,81 L130,90" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Skeleton Neck */}
        <g stroke="#1e293b" strokeWidth="2.5">
          <rect x="101" y="114" width="8" height="24" fill="#ffffff" />
          <line x1="94" y1="126" x2="116" y2="126" />
        </g>

        {/* Blazer Coat Suit with grids (The main pink/gold plaid coat) */}
        <g className={`${blazerStroke}`} strokeWidth="2.5">
          {/* Main blazer chest shield */}
          <path d="M60,185 L50,240 L160,240 L150,185 C140,150 130,138 126,138 L84,138 C80,138 70,150 60,185 Z" className={`${blazerColor}`} />
          
          {/* Grid/plaid stripes design vector overlay */}
          <g className={`${gridLineColor}`} strokeWidth="1" strokeLinecap="round">
            <line x1="70" y1="138" x2="60" y2="240" />
            <line x1="85" y1="138" x2="80" y2="240" />
            <line x1="100" y1="138" x2="100" y2="240" />
            <line x1="115" y1="138" x2="120" y2="240" />
            <line x1="130" y1="138" x2="140" y2="240" />

            <line x1="50" y1="160" x2="160" y2="160" />
            <line x1="50" y1="185" x2="160" y2="185" />
            <line x1="50" y1="210" x2="160" y2="210" />
            <line x1="50" y1="230" x2="160" y2="230" />
          </g>

          {/* Golden Shirt lapels */}
          <polygon points="105,138 88,175 105,190" fill="#fbbf24" strokeWidth="2" />
          <polygon points="105,138 122,175 105,190" fill="#fbbf24" strokeWidth="2" />

          {/* White inner shirt tie */}
          <polygon points="105,138 98,155 105,160 112,155" fill="#ffffff" />
          <line x1="105" y1="160" x2="105" y2="190" stroke="#121824" strokeWidth="2" />

          {/* Left hands thumbs-up */}
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="origin-bottom-left"
          >
            {/* Skeletal arm bones */}
            <path d="M150,185 L180,170" stroke="#1e293b" strokeWidth="3" />
            {/* White hand outline block */}
            <path d="M180,170 C182,168 186,168 188,171 C190,174 186,180 183,182 L178,175" fill="#ffffff" stroke="#101827" strokeWidth="2" />
            {/* Thumb up bone segment */}
            <path d="M180,170 L180,158 C180,155 183,155 183,158 Z" fill="#ffffff" stroke="#101827" strokeWidth="2" />
          </motion.g>
        </g>

        {/* Small floating energy rings */}
        <circle cx="34" cy="180" r="6" fill="none" stroke="#f43f5e" strokeWidth="1" />
        <polygon points="175,130 177,133 181,133 178,135 179,139 175,137 171,139 172,135 169,133 173,133" fill="#eab308" />
      </svg>
    </div>
  );
}

// 8. Dynamic Dashboard Chart representing "Performance Marketing"
export function PerformanceChartDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        <rect x="25" y="20" width="150" height="110" rx="8" fill="#1e1b4b" stroke="#eab308" strokeWidth="3" />
        <line x1="25" y1="38" x2="175" y2="38" stroke="#eab308" strokeWidth="2" />
        <circle cx="35" cy="29" r="3" fill="#ef4444" />
        <circle cx="45" cy="29" r="3" fill="#eab308" />
        <circle cx="55" cy="29" r="3" fill="#10b981" />
        
        {/* Analytics bar chart rendering */}
        <rect x="40" y="70" width="12" height="50" rx="2" fill="#ec4899" />
        <rect x="60" y="55" width="12" height="65" rx="2" fill="#38bdf8" />
        <rect x="80" y="80" width="12" height="40" rx="2" fill="#eab308" />
        <rect x="100" y="65" width="12" height="55" rx="2" fill="#10b981" />
        
        {/* Overlaid linear target line design */}
        <motion.path
          animate={{ strokeDashoffset: [400, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          d="M40,55 L65,42 L85,65 L105,48 L145,35"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="3.5"
          strokeDasharray="4 2"
        />
        
        {/* Giant target dartboard next to it */}
        <g stroke="#ffffff" strokeWidth="1.5">
          <circle cx="145" cy="95" r="22" fill="#db2777" />
          <circle cx="145" cy="95" r="14" fill="#ffffff" />
          <circle cx="145" cy="95" r="6" fill="#ef4444" />
          {/* Arrow */}
          <line x1="120" y1="120" x2="138" y2="102" stroke="#eab308" strokeWidth="3" />
          <polygon points="138,102 135,108 131,104" fill="#eab308" />
        </g>
      </svg>
    </div>
  );
}

// 9. SEO & Analytics Dashboard design image
export function SeoAnalyticsDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full">
        {/* Curved grid back */}
        <path d="M20,130 C60,110 110,130 180,105 L180,140 L20,140 Z" fill="#312e81" fillOpacity="0.4" />
        {/* Arrow pointer clicker checking the word SEO */}
        <rect x="40" y="40" width="120" height="70" rx="6" fill="#111827" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="55" y="84" fill="#ffffff" fontSize="28" fontWeight="bold" fontFamily="monospace" letterSpacing="3">SEO</text>
        <circle cx="140" cy="74" r="12" fill="#f43f5e" />
        {/* Magnifier icon search */}
        <path d="M144,78 L152,86" stroke="#ffffff" strokeWidth="3" />
        <circle cx="140" cy="74" r="5" fill="none" stroke="#ffffff" strokeWidth="2.5" />
        {/* Floating growth lines */}
        <motion.path
          animate={{ scaleY: [0.95, 1.05, 0.95] }}
          transition={{ duration: 3, repeat: Infinity }}
          d="M20,140 L40,115 L60,125 L80,95 L100,105 L120,70 L140,85 L160,50 L180,60"
          fill="none"
          stroke="#10b981"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

// 10. Writer Content Marketing representation
export function WriterContentDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        {/* A giant notebook paper page drafting a blog post email editor */}
        <rect x="35" y="20" width="110" height="110" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" />
        {/* Window title bar */}
        <rect x="35" y="20" width="110" height="18" fill="#ec4899" />
        <text x="42" y="32" fill="#ffffff" fontSize="10" fontWeight="bold">Blog Composer</text>
        
        {/* Text lines in notebook */}
        <line x1="45" y1="50" x2="135" y2="50" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="62" x2="120" y2="62" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="74" x2="135" y2="74" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="86" x2="110" y2="86" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="98" x2="130" y2="98" stroke="#94a3b8" strokeWidth="2" />

        {/* Small floating bold/italic editorial tags */}
        <rect x="155" y="55" width="25" height="15" rx="3" fill="#ca8a04" />
        <text x="160" y="66" fill="#ffffff" fontSize="9" fontWeight="bold">EDIT</text>
        <rect x="150" y="78" width="15" height="15" rx="3" fill="#1e1b4b" stroke="#db2777" strokeWidth="1" />
        <text x="155" y="89" fill="#db2777" fontSize="10" fontWeight="bold">B</text>

        {/* Floating golden flower representing fertile storytelling */}
        <motion.path
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          d="M152,125 C145,115 155,105 160,112 C165,105 175,115 168,125 Z"
          fill="#eab308"
        />
        <rect x="158" y="125" width="4" height="15" fill="#10b981" />
      </svg>
    </div>
  );
}

// 11. Custom social icons growing in a tree structure
export function SocialTreeDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        {/* Simple pot */}
        <polygon points="85,150 115,150 120,132 80,132" fill="#1e293b" stroke="#eab308" strokeWidth="2" />
        {/* Trunk */}
        <rect x="96" y="80" width="8" height="52" fill="#475569" />
        {/* Branches */}
        <path d="M100,100 Q130,90 145,70" stroke="#475569" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M100,110 Q70,95 55,80" stroke="#475569" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Social media icons on branch nodes */}
        {/* Node 1: Instagram */}
        <motion.circle cx="145" cy="65" r="14" fill="#db2777" whileHover={{ scale: 1.2 }} className="cursor-pointer" />
        <rect x="139" y="59" width="12" height="12" rx="3" fill="none" stroke="#ffffff" strokeWidth="2" />
        <circle cx="145" cy="65" r="3" fill="none" stroke="#ffffff" strokeWidth="1.5" />
        
        {/* Node 2: Facebook */}
        <motion.circle cx="55" cy="74" r="14" fill="#2563eb" whileHover={{ scale: 1.2 }} className="cursor-pointer" />
        <text x="51" y="80" fill="#ffffff" fontSize="16" fontWeight="bold">f</text>

        {/* Node 3: Youtube */}
        <motion.circle cx="100" cy="55" r="16" fill="#dc2626" whileHover={{ scale: 1.2 }} className="cursor-pointer" />
        <polygon points="96,49 107,55 96,61" fill="#ffffff" />

        {/* Node 4: Twitter */}
        <motion.circle cx="158" cy="105" r="12" fill="#0284c7" whileHover={{ scale: 1.2 }} className="cursor-pointer" />
        <circle cx="158" cy="105" r="6" fill="#ffffff" fillOpacity="0.2" />

        {/* Floating Likes bubbles */}
        <motion.circle
          animate={{ y: [-15, -45], opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
          cx="76"
          cy="110"
          r="8"
          fill="#f43f5e"
        />
        <motion.circle
          animate={{ y: [-10, -50], opacity: [0, 0.9, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeOut', delay: 1 }}
          cx="128"
          cy="95"
          r="6"
          fill="#fbbf24"
        />
      </svg>
    </div>
  );
}

// 12. Glimpse of our work: Team of designers under a glowing lamp beam
export function WebDesignerTeam({ className = 'h-56 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 240 180" className="w-full h-full text-zinc-300 drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
        {/* Lighting spotlight beam triangle backdrop */}
        <polygon points="120,5 20,180 220,180" fill="#fbbf24" fillOpacity="0.06" />

        {/* Lamp hanger */}
        <line x1="120" y1="0" x2="120" y2="20" stroke="#ca8a04" strokeWidth="3" />
        <polygon points="110,20 130,20 135,32 105,32" fill="#ca8a04" />
        {/* Glowing bulb */}
        <circle cx="120" cy="36" r="6" fill="#ffffff" className="drop-shadow-[0_0_8px_#fbbf24]" />

        {/* Illustrator 1: Left - Designing at computer screen */}
        <g stroke="#475569" strokeWidth="2.5" fill="none">
          {/* Chair base */}
          <path d="M45,150 L55,135" />
          <circle cx="45" cy="152" r="3" fill="#1e293b" />
          {/* User back bust */}
          <path d="M50,110 Q65,115 60,132 L40,132 Z" fill="#ec4899" />
          <circle cx="50" cy="100" r="8" fill="#ffedd5" />
          {/* Laptop */}
          <path d="M72,122 L90,122 L94,130 L70,130 Z" fill="#64748b" />
          <path d="M72,122 L72,112" />
        </g>

        {/* Designer 2: Center - Sitting coffee, brainstorming */}
        <g stroke="#475569" strokeWidth="2.5" fill="none">
          {/* Central workstation user */}
          <circle cx="120" cy="110" r="9" fill="#ffedd5" />
          <path d="M102,142 L138,142 L132,122 L108,122 Z" fill="#eab308" />
          {/* Glowing laptop screen facing user */}
          <path d="M110,140 L130,140 V150 H110 Z" fill="#38bdf8" fillOpacity="0.1" stroke="#38bdf8" />
        </g>

        {/* Designer 3: Right - Thinking creative */}
        <g stroke="#475569" strokeWidth="2.5" fill="none">
          <circle cx="185" cy="118" r="8" fill="#ffedd5" />
          <path d="M172,135 Q185,130 198,135 L190,152 L178,152 Z" fill="#22c55e" />
          {/* Small coffee cup steaming */}
          <path d="M152,142 H162 V148 H152 Z M162,144 C164,144 165,146 163,148" stroke="#f59e0b" strokeWidth="1.5" />
          <path d="M154,138 C154,135 156,135 156,138" stroke="#f59e0b" strokeWidth="1" />
          <path d="M159,138 C159,135 161,135 161,138" stroke="#f59e0b" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

// 13. Dynamic dashboard for Google Adwords
export function DashChartsDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        <rect x="30" y="25" width="140" height="105" rx="6" fill="#1e293b" stroke="#db2777" strokeWidth="2.5" />
        {/* Metric pills with digits */}
        <rect x="42" y="40" width="34" height="18" rx="3" fill="#fbbf24" />
        <circle cx="49" cy="49" r="2.5" fill="#92400e" />
        
        <rect x="83" y="40" width="34" height="18" rx="3" fill="#ec4899" />
        <circle cx="90" cy="49" r="2.5" fill="#581c87" />

        <rect x="124" y="40" width="34" height="18" rx="3" fill="#10b981" />
        <circle cx="131" cy="49" r="2.5" fill="#064e3b" />

        {/* Live coordinate lines index */}
        <line x1="45" y1="110" x2="155" y2="110" stroke="#64748b" strokeWidth="1.5" />
        <line x1="45" y1="75" x2="45" y2="110" stroke="#64748b" strokeWidth="1.5" />

        {/* Plotting points line bar */}
        <motion.path
          animate={{ scaleY: [0.9, 1.1, 0.9] }}
          transition={{ duration: 4, repeat: Infinity }}
          d="M45,100 L65,85 L85,92 L105,75 L125,85 L145,65 L155,70"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="3.5"
          className="origin-bottom"
        />
        
        {/* Flying coins representing ROI conversions */}
        <circle cx="165" cy="45" r="9" fill="#fbbf24" stroke="#ca8a04" strokeWidth="1" />
        <text x="162" y="49" fill="#ca8a04" fontSize="10" fontWeight="bold">$</text>
      </svg>
    </div>
  );
}

// 14. 3D Lightbulb Drawing layout in web browser mockup represent Graphics and 3D Modeling
export function CreativeDrawingDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        <rect x="35" y="25" width="130" height="105" rx="6" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="3" />
        {/* Dots */}
        <circle cx="47" cy="35" r="3" fill="#f43f5e" />
        <circle cx="57" cy="35" r="3" fill="#fbbf24" />
        <circle cx="67" cy="35" r="3" fill="#22c55e" />

        {/* Bulb Vector drawing with anchor markers */}
        <motion.g
          animate={{ scale: [0.97, 1.03, 0.97] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="origin-center"
        >
          {/* Glowing bulbs */}
          <circle cx="100" cy="72" r="22" fill="none" stroke="#eab308" strokeWidth="3" />
          <path d="M84,86 C88,96 112,96 116,86" fill="none" stroke="#eab308" strokeWidth="3" />
          {/* Base filaments threads */}
          <line x1="92" y1="92" x2="108" y2="92" stroke="#64748b" strokeWidth="3.5" />
          <line x1="94" y1="98" x2="106" y2="98" stroke="#64748b" strokeWidth="3.5" />
          
          {/* Vector anchors boxes */}
          <rect x="75" y="70" width="5" height="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          <rect x="120" y="70" width="5" height="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          <rect x="97" y="47" width="5" height="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          
          {/* Pen tool drawing line vector cursor */}
          <line x1="122" y1="72" x2="142" y2="52" stroke="#ef4444" strokeWidth="1.5" />
          <polygon points="142,52 136,54 139,58" fill="#ef4444" />
        </motion.g>

        {/* Floating golden grids */}
        <rect x="145" y="90" width="15" height="15" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="152" cy="97" r="3" fill="#fbbf24" />
      </svg>
    </div>
  );
}

// 15. Collaborative business handshake represents Brand Consultation
export function CollaborativeHandshakeDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        {/* Soft background nodes */}
        <circle cx="65" cy="80" r="18" fill="#4c1d95" fillOpacity="0.1" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="135" cy="80" r="18" fill="#065f46" fillOpacity="0.1" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" />
        
        {/* Bridge connection line */}
        <line x1="65" y1="80" x2="135" y2="80" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />

        {/* Handshaking cartoon vector layout */}
        <motion.g
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Left cuffs and hand */}
          <path d="M15,86 L55,76 L65,86 L58,94 L15,94 Z" fill="#ec4899" />
          <circle cx="65" cy="86" r="6" fill="#fbcfe8" />
        </motion.g>

        <motion.g
          animate={{ x: [0, -4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Right cuffs hand */}
          <path d="M185,86 L145,76 L135,86 L142,94 L185,94 Z" fill="#ca8a04" />
          <circle cx="135" cy="86" r="6" fill="#fef08a" />
        </motion.g>

        {/* Giant golden dollar coin floating in center above handshake */}
        <motion.circle
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          cx="100"
          cy="45"
          r="15"
          fill="#eab308"
          stroke="#ca8a04"
          strokeWidth="2.5"
          className="drop-shadow-lg"
        />
        <text x="96" y="52" fill="#854d0e" fontSize="18" fontWeight="bold">S</text>
      </svg>
    </div>
  );
}

// 16. Camera shooting layout representing Photoshoot and Videoshoot services
export function CameraPhotographDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        {/* Foliage leaves in background (matching original slide plants style) */}
        <path d="M25,120 Q12,70 35,50 Q55,70 42,120" fill="#047857" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.5" />
        <path d="M175,120 Q188,70 165,50 Q145,70 158,120" fill="#047857" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.5" />

        {/* Photographic guidelines window */}
        <rect x="40" y="30" width="120" height="95" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="6 3" />
        <path d="M46,42 L54,42 M46,42 L46,50" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M154,42 L146,42 M154,42 L154,50" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M46,112 L54,112 M46,112 L46,104" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M154,112 L146,112 M154,112 L154,104" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />

        {/* Dynamic camera body center */}
        <motion.g
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="origin-center"
        >
          {/* Main frame */}
          <rect x="68" y="55" width="64" height="42" rx="4" fill="#1e293b" stroke="#ca8a04" strokeWidth="2.5" />
          {/* Small top pentaprism hump */}
          <polygon points="90,55 110,55 116,45 84,45" fill="#1e293b" stroke="#ca8a04" strokeWidth="2" />
          
          {/* Big Lens glass */}
          <circle cx="100" cy="76" r="16" fill="#1e293b" stroke="#eab308" strokeWidth="3" />
          <circle cx="100" cy="76" r="11" fill="#1e1b4b" />
          {/* Lens reflection white blink */}
          <path d="M95,71 Q101,66 106,71" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Flash light trigger bulb */}
          <circle cx="121" cy="48" r="4" fill="#fbbf24" />
        </motion.g>
      </svg>
    </div>
  );
}

// 17. Influencer shouting out of cell phone representing Influencer marketing
export function MobileMegaphoneDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        {/* Smartphone shape */}
        <rect x="75" y="20" width="50" height="115" rx="8" fill="#1e1b4b" stroke="#ea580c" strokeWidth="3.5" />
        <line x1="90" y1="28" x2="110" y2="28" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="126" r="4" fill="#475569" />

        {/* Interactive megaphone shouting out of the mobile screen */}
        <motion.g
          animate={{ rotate: [-2, 10, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="origin-[70px_70px]"
        >
          {/* Yellow megaphone body */}
          <polygon points="40,82 72,55 78,92 40,82" fill="#fbbf24" stroke="#ca8a04" strokeWidth="2" strokeLinejoin="round" />
          {/* Front bell ellipse */}
          <ellipse cx="40" cy="80" rx="4" ry="14" fill="#ca8a04" stroke="#ca8a04" strokeWidth="1" />
          {/* Handles */}
          <path d="M64,74 L68,88 L60,86" fill="coral" />
        </motion.g>

        {/* Emitting acoustic sound waves */}
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <path d="M25,60 C15,70 15,90 25,100" fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
          <path d="M18,52 C4,70 4,105 18,122" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Floating social heart & likes symbols around smartphone */}
        <path d="M145,50 Q135,40 145,30 Q155,40 145,50" fill="#f43f5e" />
        <rect x="142" y="80" width="14" height="14" rx="3" fill="#2563eb" />
        <text x="146" y="91" fill="#ffffff" fontSize="10" fontWeight="bold">f</text>
      </svg>
    </div>
  );
}

// 18. Cute illustration of girl making a heart sign with her hands representing Thank You
export function ThankYouHeartDesign({ className = 'h-52 w-auto mx-auto' }: IllustrationProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full text-zinc-300">
        <defs>
          <linearGradient id="dress-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
        </defs>

        {/* Background bubbles layout */}
        <circle cx="50" cy="40" r="4" fill="#ef4444" className="animate-ping" />
        <polygon points="175,60 178,65 183,65 179,68 181,73 175,70 169,73 171,68 167,65 172,65" fill="#38bdf8" />
        
        {/* Animated hearts rising up from sign */}
        <motion.g
          animate={{ y: [-10, -50], opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeOut' }}
          className="text-pink-500"
        >
          <path d="M100,55 Q90,42 100,32 Q110,42 100,55" fill="#ec4899" />
        </motion.g>

        <motion.g
          animate={{ y: [-5, -35], opacity: [0, 0.9, 0], scale: [0.7, 1.1, 0.7] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeOut', delay: 1.5 }}
          className="text-pink-500"
        >
          <path d="M130,65 Q122,54 130,46 Q138,54 130,65" fill="#f43f5e" />
        </motion.g>

        {/* Cute girl model outline */}
        <g stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Hair back bulk */}
          <path d="M72,110 C62,94 65,65 100,65 C135,65 138,94 128,110 Z" fill="#ec4899" />
          
          {/* Neck */}
          <rect x="95" y="98" width="10" height="15" fill="#ffedd5" />
          
          {/* Face */}
          <circle cx="100" cy="88" r="16" fill="#ffedd5" />
          {/* Cute face smile blush */}
          <circle cx="91" cy="92" r="2" fill="#ef4444" fillOpacity="0.4" stroke="none" />
          <circle cx="109" cy="92" r="2" fill="#ef4444" fillOpacity="0.4" stroke="none" />
          {/* Smile arc */}
          <path d="M96,94 Q100,98 104,94" fill="none" strokeWidth="2" />
          {/* Eyes content */}
          <circle cx="94" cy="86" r="1.5" fill="#1e293b" stroke="none" />
          <circle cx="106" cy="86" r="1.5" fill="#1e293b" stroke="none" />

          {/* Yellow dotted dress outfit */}
          <path d="M65,145 C65,145 65,115 78,112 C88,110 112,110 122,112 C135,115 135,145 135,145 Z" fill="url(#dress-grad)" />

          {/* Girl's hugging/heart hands in center foreground */}
          <motion.path
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            d="M80,135 Q90,122 100,125 Q110,122 120,135 Q108,145 100,140 Q92,145 80,135 Z"
            fill="#ffedd5"
            className="origin-center"
          />
        </g>
      </svg>
    </div>
  );
}

import { motion, useInView } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';

// Animated chat message component for the phone mockup
function ChatBubble({
  message,
  sender,
  isAI = false,
  delay = 0,
  children
}: {
  message: string;
  sender: string;
  isAI?: boolean;
  delay?: number;
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.23, 1, 0.32, 1]
      }}
      className={`flex ${isAI ? 'justify-start' : sender === 'You' ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`max-w-[85%] ${isAI ? 'w-full' : ''}`}>
        {!isAI && (
          <span className="text-[10px] text-mist mb-1 block px-1">
            {sender}
          </span>
        )}
        <div
          className={`rounded-2xl px-3 py-2 ${
            isAI
              ? 'bg-graphite border border-slate/50 rounded-tl-sm'
              : sender === 'You'
              ? 'bg-neon/20 border border-neon/30 text-ivory rounded-tr-sm'
              : 'bg-slate/50 border border-ash/50 rounded-tl-sm'
          }`}
        >
          {isAI && (
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="w-4 h-4 rounded-full bg-neon/20 flex items-center justify-center">
                <span className="text-[8px]">✦</span>
              </div>
              <span className="text-[10px] text-neon font-mono">cofounders</span>
            </div>
          )}
          <p className="text-xs leading-relaxed">{message}</p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

// iPhone mockup with animated chat
function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="relative"
    >
      {/* Phone frame */}
      <div className="relative w-[280px] md:w-[320px] h-[580px] md:h-[640px] bg-charcoal rounded-[3rem] p-2 border border-slate/50 shadow-2xl">
        {/* Inner bezel */}
        <div className="relative w-full h-full bg-obsidian rounded-[2.5rem] overflow-hidden">
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-void rounded-full z-10" />

          {/* Screen content */}
          <div className="absolute inset-0 pt-12 pb-6 px-3 flex flex-col">
            {/* Chat header */}
            <div className="flex items-center justify-between px-2 py-2 border-b border-slate/30 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon/30 to-electric/30 flex items-center justify-center text-xs">
                  🍕
                </div>
                <div>
                  <p className="text-xs font-semibold">PizzaRater</p>
                  <p className="text-[10px] text-mist">3 cofounders</p>
                </div>
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-electric/50" />
                <div className="w-2 h-2 rounded-full bg-violet/50" />
              </div>
            </div>

            {/* Chat messages */}
            <div className="flex-1 space-y-3 overflow-hidden">
              <ChatBubble
                sender="@sarah"
                message="let's make an app to rate pizza places 🍕"
                delay={0.8}
              />

              <ChatBubble
                sender="You"
                message="yes! with photos and a map"
                delay={1.4}
              />

              <ChatBubble
                sender=""
                message="Building your pizza rating app..."
                isAI
                delay={2.0}
              >
                {/* Mini app preview */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.6, duration: 0.5 }}
                  className="mt-2 rounded-lg bg-void/50 border border-neon/20 p-2 overflow-hidden"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-neon/20 flex items-center justify-center text-[10px]">🍕</div>
                    <span className="text-[10px] font-semibold">PizzaRater</span>
                  </div>
                  <div className="h-12 rounded bg-slate/30 mb-1.5 flex items-center justify-center">
                    <span className="text-[8px] text-mist">Map View</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="flex-1 h-8 rounded bg-slate/20 flex items-center px-1.5">
                      <span className="text-[8px] text-mist">Joe's Pizza ⭐⭐⭐⭐⭐</span>
                    </div>
                  </div>
                </motion.div>
              </ChatBubble>

              <ChatBubble
                sender="@marcus"
                message="add photo upload!"
                delay={3.2}
              />

              <ChatBubble
                sender=""
                message="Added photo upload. Tap to preview →"
                isAI
                delay={3.8}
              />
            </div>

            {/* Input bar */}
            <div className="mt-auto pt-2">
              <div className="flex items-center gap-2 bg-graphite rounded-full px-3 py-2 border border-slate/30">
                <span className="text-mist text-xs flex-1">Chat with your cofounders...</span>
                <div className="w-6 h-6 rounded-full bg-neon flex items-center justify-center">
                  <svg className="w-3 h-3 text-void" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glow effect behind phone */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-neon rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-electric rounded-full" />
      </div>
    </motion.div>
  );
}

// Section wrapper with scroll animation
function AnimatedSection({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// Contribution graph for profile card
function ContributionGraph() {
  const weeks = 12;
  const days = 7;

  // Generate random but consistent contribution data
  const getIntensity = (week: number, day: number) => {
    const seed = (week * 7 + day) * 13 % 100;
    if (seed < 20) return 0;
    if (seed < 40) return 1;
    if (seed < 60) return 2;
    if (seed < 80) return 3;
    return 4;
  };

  const intensityColors = [
    'bg-slate/30',
    'bg-neon/20',
    'bg-neon/40',
    'bg-neon/60',
    'bg-neon/90'
  ];

  return (
    <div className="flex gap-[3px]">
      {Array.from({ length: weeks }).map((_, week) => (
        <div key={week} className="flex flex-col gap-[3px]">
          {Array.from({ length: days }).map((_, day) => (
            <motion.div
              key={`${week}-${day}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.5 + (week * 0.05) + (day * 0.02),
                duration: 0.3,
                ease: [0.23, 1, 0.32, 1]
              }}
              className={`w-[10px] h-[10px] rounded-[2px] ${intensityColors[getIntensity(week, day)]}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// Profile card component
function ProfileCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 40, rotateX: 10 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="relative max-w-md mx-auto"
    >
      <div className="relative bg-charcoal rounded-2xl border border-slate/50 p-6 overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon/5 via-transparent to-electric/5" />

        {/* Header */}
        <div className="relative flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon/30 to-violet/30 flex items-center justify-center text-2xl border-2 border-neon/30">
            👨‍💻
          </div>
          <div>
            <h3 className="text-xl font-bold">@alexbuilds</h3>
            <p className="text-sm text-mist">Building the future, one chat at a time</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="relative flex justify-between mb-6 py-4 border-y border-slate/30">
          <div className="text-center">
            <p className="text-2xl font-bold text-neon">23</p>
            <p className="text-xs text-mist">MVPs shipped</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-electric">47</p>
            <p className="text-xs text-mist">cofounders</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-violet">12</p>
            <p className="text-xs text-mist flex items-center justify-center gap-1">
              <span>🔥</span> week streak
            </p>
          </div>
        </div>

        {/* Contribution graph */}
        <div className="relative mb-6">
          <p className="text-xs text-mist mb-3">Shipping activity</p>
          <ContributionGraph />
        </div>

        {/* Top cofounders */}
        <div className="relative">
          <p className="text-xs text-mist mb-2">Top Cofounders</p>
          <div className="flex gap-2">
            {[
              { name: '@sarah', mvps: 14, emoji: '👩‍💻' },
              { name: '@marcus', mvps: 9, emoji: '🧑‍💻' },
              { name: '@jen', mvps: 7, emoji: '👩‍🎨' }
            ].map((cofounder, i) => (
              <motion.div
                key={cofounder.name}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: 1 + i * 0.1, duration: 0.4 }}
                className="flex items-center gap-1.5 bg-slate/30 rounded-full px-2.5 py-1"
              >
                <span className="text-sm">{cofounder.emoji}</span>
                <span className="text-xs font-medium">{cofounder.name}</span>
                <span className="text-[10px] text-neon">({cofounder.mvps} MVPs)</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Share indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-1 text-mist">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </div>
      </div>

      {/* Card glow */}
      <div className="absolute -inset-4 -z-10 bg-neon/10 blur-2xl rounded-3xl opacity-50" />
    </motion.div>
  );
}

// Email capture form
function EmailCapture({ showCount = false }: { showCount?: boolean }) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Email submitted:', email);
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-2"
      >
        <div className="w-12 h-12 rounded-full bg-neon/20 flex items-center justify-center text-2xl">
          ✓
        </div>
        <p className="text-lg font-semibold">You're on the list!</p>
        <p className="text-sm text-mist">We'll let you know when it's your turn.</p>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="relative flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="flex-1 bg-charcoal border border-slate/50 rounded-xl px-4 py-3 text-ivory placeholder:text-mist focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all font-mono text-sm"
          required
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-neon text-void font-semibold px-6 py-3 rounded-xl animate-pulse-glow hover:bg-neon-dim transition-colors"
        >
          Join Waitlist
        </motion.button>
      </form>
      {showCount && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-mist mt-4"
        >
          <span className="text-neon font-mono">2,847</span> cofounders waiting
        </motion.p>
      )}
    </div>
  );
}

// How it works step
function Step({
  number,
  title,
  description,
  icon,
  delay
}: {
  number: number;
  title: string;
  description: string;
  icon: string;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-4">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-charcoal to-graphite border border-slate/50 flex items-center justify-center text-3xl">
          {icon}
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-neon text-void text-xs font-bold flex items-center justify-center">
          {number}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-mist text-sm max-w-[200px]">{description}</p>
    </motion.div>
  );
}

// Use case card
function UseCaseCard({
  emoji,
  title,
  description,
  delay
}: {
  emoji: string;
  title: string;
  description: string;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group bg-charcoal/50 border border-slate/30 rounded-xl p-5 hover:border-neon/30 transition-colors cursor-default"
    >
      <div className="text-2xl mb-3">{emoji}</div>
      <h4 className="font-semibold mb-1 group-hover:text-neon transition-colors">{title}</h4>
      <p className="text-sm text-mist">{description}</p>
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-void text-ivory grid-bg relative">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-void/80 backdrop-blur-xl border-b border-slate/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-neon/20 flex items-center justify-center border border-neon/30">
              <span className="text-neon font-mono text-sm">⌘</span>
            </div>
            <span className="font-bold text-lg">Cofounders</span>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            href="#waitlist"
            className="text-sm text-mist hover:text-neon transition-colors"
          >
            Join Waitlist →
          </motion.a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
                Build Apps{' '}
                <span className="gradient-text">Together</span>
              </h1>
              <p className="text-lg md:text-xl text-cloud/80 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
                Start a group chat with friends, add AI, and ship apps together.
                <span className="text-mist"> iMessage meets Replit.</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <EmailCapture />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="flex -space-x-2">
                {['👩‍💻', '🧑‍💻', '👨‍💻', '👩‍🎨'].map((emoji, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate border-2 border-void flex items-center justify-center text-sm">
                    {emoji}
                  </div>
                ))}
              </div>
              <p className="text-sm text-mist">
                <span className="text-neon font-mono">2,847</span> cofounders waiting
              </p>
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <AnimatedSection className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-mist">Three steps to shipping your next MVP</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <Step
              number={1}
              icon="💬"
              title="Start a Room"
              description="Create a chat room and name your app. That's your project."
              delay={0.1}
            />
            <Step
              number={2}
              icon="👥"
              title="Add Cofounders"
              description="Invite friends to join. Everyone can contribute ideas."
              delay={0.2}
            />
            <Step
              number={3}
              icon="🚀"
              title="Chat → Ship"
              description="Talk about what you want. AI builds it in real-time."
              delay={0.3}
            />
          </div>

          {/* Connection lines (desktop only) */}
          <div className="hidden md:block relative h-0">
            <div className="absolute -top-[200px] left-[calc(33.33%-20px)] w-[calc(33.33%+40px)] h-[2px] border-t-2 border-dashed border-slate/30" />
            <div className="absolute -top-[200px] left-[calc(66.66%-20px)] w-[calc(33.33%+40px)] h-[2px] border-t-2 border-dashed border-slate/30" />
          </div>
        </div>
      </AnimatedSection>

      {/* Profile Card Section */}
      <AnimatedSection className="py-24 px-6 bg-obsidian/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Builder Profile</h2>
            <p className="text-mist max-w-md mx-auto">
              Track your MVPs, see your streak, flex on your cofounders.
              <span className="text-neon"> Screenshot-worthy.</span>
            </p>
          </div>

          <ProfileCard />
        </div>
      </AnimatedSection>

      {/* Use Cases */}
      <AnimatedSection className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Builders</h2>
            <p className="text-mist">Every great app starts with a conversation</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <UseCaseCard
              emoji="☕"
              title="Coffee Shop MVPs"
              description="You and your cofounder at a coffee shop, building an app between lattes."
              delay={0.1}
            />
            <UseCaseCard
              emoji="🌙"
              title="Late Night Side Projects"
              description="3am ideas that turn into real products by morning."
              delay={0.15}
            />
            <UseCaseCard
              emoji="🏆"
              title="Hackathon Teams"
              description="Build from anywhere. Your team in one chat, shipping together."
              delay={0.2}
            />
            <UseCaseCard
              emoji="🎨"
              title="Creator Tools"
              description="Build custom tools for your audience. No code required."
              delay={0.25}
            />
          </div>
        </div>
      </AnimatedSection>

      {/* Bottom CTA */}
      <section id="waitlist" className="py-32 px-6 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-neon/5 via-transparent to-transparent" />

        <div className="max-w-2xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to{' '}
              <span className="gradient-text">Build Together?</span>
            </h2>
            <p className="text-lg text-mist mb-8">
              Join thousands of builders shipping MVPs with their friends.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <EmailCapture showCount />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate/20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-neon/20 flex items-center justify-center border border-neon/30">
              <span className="text-neon font-mono text-xs">⌘</span>
            </div>
            <span className="font-semibold">Cofounders</span>
          </div>
          <p className="text-sm text-mist">
            Ship MVPs together. © 2024
          </p>
        </div>
      </footer>
    </div>
  );
}

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Sparkles, Zap, Rocket, Star } from 'lucide-react';

export function WhatsNewSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const scrollRef = useRef<HTMLDivElement>(null);

  const innovations = [
    {
      number: "01",
      icon: Sparkles,
      title: "New Formations",
      description: "Revolutionary team formations that push the boundaries of traditional sports strategy",
      features: ["Dynamic squad rotation", "Multi-sport integration", "Strategic planning workshops"],
      gradient: "from-primary to-primary/50"
    },
    {
      number: "02",
      icon: Zap,
      title: "New Sports",
      description: "Introducing cutting-edge sports disciplines to our already diverse athletic program",
      features: ["E-sports arena", "Parkour training", "Mixed martial arts"],
      gradient: "from-accent to-accent/50"
    },
    {
      number: "03",
      icon: Rocket,
      title: "New Technology",
      description: "State-of-the-art technology integration for performance tracking and enhancement",
      features: ["AI performance analytics", "VR training modules", "Real-time health monitoring"],
      gradient: "from-secondary to-secondary/50"
    },
    {
      number: "04",
      icon: Star,
      title: "New Staging",
      description: "Premium event infrastructure with world-class facilities and presentation",
      features: ["LED-enhanced venues", "Multi-camera coverage", "Immersive sound systems"],
      gradient: "from-primary via-accent to-secondary"
    }
  ];

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-background to-black">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Glowing orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 mb-6"
          >
            <span className="text-sm tracking-wider text-primary flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Innovation
            </span>
          </motion.div>

          <h2 className="mb-6">
            <span className="block text-white">What's New</span>
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              This Year
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Pushing boundaries with revolutionary innovations in sports, technology, and performance
          </p>
        </motion.div>

        {/* Horizontal Scrolling Cards */}
        <div className="relative">
          {/* Gradient Overlays for scroll indication */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <motion.div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {innovations.map((innovation, index) => (
              <motion.div
                key={innovation.number}
                initial={{ opacity: 0, x: 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                className="flex-shrink-0 w-[400px] group"
              >
                {/* Glass Card */}
                <div className="relative h-full p-8 rounded-3xl bg-glass-bg border border-glass-border backdrop-blur-md overflow-hidden">
                  {/* Animated background gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${innovation.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />

                  {/* Large Number */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 150 }}
                    className="absolute -top-4 -right-4 text-[120px] font-bold opacity-5 leading-none"
                    style={{
                      background: `linear-gradient(to bottom right, ${innovation.gradient.includes('primary') ? 'var(--primary)' : innovation.gradient.includes('accent') ? 'var(--accent)' : 'var(--secondary)'}, transparent)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    {innovation.number}
                  </motion.div>

                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative mb-6 inline-block"
                  >
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${innovation.gradient} shadow-lg`}>
                      <innovation.icon className="w-8 h-8 text-white" />
                    </div>
                    <motion.div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${innovation.gradient} blur-xl opacity-50`}
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </motion.div>

                  {/* Number Badge */}
                  <div className="mb-4">
                    <span className={`text-6xl font-bold bg-gradient-to-r ${innovation.gradient} bg-clip-text text-transparent`}>
                      {innovation.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 text-white group-hover:text-primary transition-colors">
                    {innovation.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {innovation.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    {innovation.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 + index * 0.1 + idx * 0.1 }}
                        className="flex items-center gap-3 text-sm"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${innovation.gradient}`} />
                        <span className="text-muted-foreground">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom accent line */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${innovation.gradient}`}
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                  />
                </div>

                {/* Card shadow/depth effect */}
                <motion.div
                  className={`absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br ${innovation.gradient} opacity-0 group-hover:opacity-30 blur-2xl transition-opacity`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="text-center mt-8"
        >
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span>Scroll horizontally to explore</span>
            <span>→</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Dumbbell, Users, Sparkles, Trophy } from 'lucide-react';

export function JourneySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timeline = [
    {
      phase: "Phase 01",
      title: "Preparation",
      description: "Planning the vision, setting goals, and laying the groundwork for excellence",
      icon: Calendar,
      color: "primary",
      gradient: "from-primary to-primary/50",
      details: [
        "Strategy workshops",
        "Team selection",
        "Resource allocation"
      ]
    },
    {
      phase: "Phase 02",
      title: "Training",
      description: "Intensive training sessions building strength, skill, and stamina",
      icon: Dumbbell,
      color: "accent",
      gradient: "from-accent to-accent/50",
      details: [
        "Daily practice routines",
        "Physical conditioning",
        "Skill development"
      ]
    },
    {
      phase: "Phase 03",
      title: "Rehearsal",
      description: "Perfecting formations, timing, and coordination for flawless execution",
      icon: Users,
      color: "secondary",
      gradient: "from-secondary to-secondary/50",
      details: [
        "Team synchronization",
        "Formation practice",
        "Final refinements"
      ]
    },
    {
      phase: "Phase 04",
      title: "Event Day",
      description: "The culmination of months of dedication—where champions are made",
      icon: Trophy,
      color: "gold",
      gradient: "from-gold to-gold/50",
      details: [
        "Opening ceremony",
        "Competitions",
        "Victory celebrations"
      ]
    }
  ];

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-black to-background">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(0, 217, 255, 0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
          >
            <span className="text-sm tracking-wider text-primary flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              The Journey
            </span>
          </motion.div>

          <h2 className="mb-6">
            <span className="block text-white">The Journey to</span>
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Sports Fest 2026
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From the first training session to the final victory lap—every step matters
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Central Line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary"
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Timeline Items */}
          <div className="space-y-32">
            {timeline.map((item, index) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.3, duration: 0.8 }}
                className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                {/* Content Card */}
                <div className={`w-[calc(50%-60px)] ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group relative p-8 rounded-2xl bg-glass-bg border border-glass-border backdrop-blur-sm"
                  >
                    {/* Hover Gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}
                    />

                    {/* Phase Label */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.3, type: "spring" }}
                      className="mb-4"
                    >
                      <span className={`inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wider bg-${item.color}/10 text-${item.color} border border-${item.color}/30 font-semibold`}>
                        {item.phase}
                      </span>
                    </motion.div>

                    {/* Title */}
                    <h3 className="mb-3 text-white">{item.title}</h3>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Details List */}
                    <div className="space-y-2">
                      {item.details.map((detail, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.6 + index * 0.3 + idx * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full bg-${item.color}`} />
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Accent Line */}
                    <motion.div
                      className={`absolute ${index % 2 === 0 ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b ${item.gradient} rounded-full`}
                      initial={{ scaleY: 0 }}
                      animate={isInView ? { scaleY: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.3 }}
                    />
                  </motion.div>
                </div>

                {/* Center Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.3, type: "spring", stiffness: 200 }}
                  className="absolute left-1/2 -translate-x-1/2 z-10"
                >
                  <div className={`relative p-5 rounded-2xl bg-gradient-to-br ${item.gradient} shadow-2xl`}>
                    <item.icon className="w-8 h-8 text-white relative z-10" />
                    
                    {/* Glow Effect */}
                    <motion.div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient} blur-xl`}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    />
                  </div>

                  {/* Connection Lines */}
                  <motion.div
                    className={`absolute top-1/2 ${index % 2 === 0 ? 'left-full' : 'right-full'} w-12 h-0.5 bg-gradient-to-${index % 2 === 0 ? 'r' : 'l'} ${item.gradient}`}
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.3 }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* End Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 2, type: "spring" }}
            className="relative mt-16 flex justify-center"
          >
            <div className="px-8 py-4 rounded-full bg-gradient-to-r from-primary via-accent to-secondary text-white font-bold tracking-wider shadow-2xl">
              SPORTS FEST 2026
            </div>
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary blur-xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

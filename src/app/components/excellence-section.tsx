import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Trophy, Users2, Target, Award, Zap, Medal } from 'lucide-react';

export function ExcellenceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Trophy,
      title: "Athletics",
      metric: "15+ Years",
      description: "Track & Field Excellence",
      color: "primary",
      gradient: "from-primary to-primary/50"
    },
    {
      icon: Users2,
      title: "Team Sports",
      metric: "50+ Medals",
      description: "Championships Won",
      color: "secondary",
      gradient: "from-secondary to-secondary/50"
    },
    {
      icon: Target,
      title: "Precision Sports",
      metric: "100+ Athletes",
      description: "State Level Competitors",
      color: "accent",
      gradient: "from-accent to-accent/50"
    },
    {
      icon: Award,
      title: "Individual Glory",
      metric: "25+ Records",
      description: "School Records Set",
      color: "primary",
      gradient: "from-primary via-accent to-secondary"
    },
    {
      icon: Zap,
      title: "Speed Events",
      metric: "200+ Participants",
      description: "Annual Participation",
      color: "accent",
      gradient: "from-accent to-primary"
    },
    {
      icon: Medal,
      title: "Overall Achievement",
      metric: "Top 3",
      description: "District Rankings",
      color: "secondary",
      gradient: "from-secondary to-accent"
    }
  ];

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6"
          >
            <span className="text-sm tracking-wider text-accent">Our Legacy</span>
          </motion.div>

          <h2 className="mb-6">
            <span className="block text-white">Built for</span>
            <span className="block bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Champions
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Decades of sporting excellence, countless victories, and a legacy that continues to inspire
          </p>
        </motion.div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full p-8 rounded-2xl bg-glass-bg border border-glass-border backdrop-blur-sm overflow-hidden">
                {/* Hover Gradient Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 200 }}
                  className="relative mb-6"
                >
                  <div className={`inline-flex p-4 rounded-xl bg-${achievement.color}/10 border border-${achievement.color}/30`}>
                    <achievement.icon className={`w-8 h-8 text-${achievement.color}`} />
                  </div>
                  
                  {/* Glow effect on hover */}
                  <motion.div
                    className={`absolute inset-0 rounded-xl bg-${achievement.color}/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity`}
                  />
                </motion.div>

                {/* Content */}
                <div className="relative">
                  <h3 className="mb-2 text-white group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="mb-4"
                  >
                    <div className={`text-4xl font-bold bg-gradient-to-r ${achievement.gradient} bg-clip-text text-transparent`}>
                      {achievement.metric}
                    </div>
                  </motion.div>

                  <p className="text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>

                {/* Depth indicator line */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${achievement.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* 3D Depth Shadow */}
              <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-white/10 backdrop-blur-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Total Medals</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">30+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Sports Offered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">1200+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Active Athletes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Dedication</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Heart, Users, Target, Zap } from 'lucide-react';

export function SpiritSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    { icon: Heart, text: "Discipline" },
    { icon: Users, text: "Teamwork" },
    { icon: Target, text: "Leadership" },
    { icon: Zap, text: "Resilience" }
  ];

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
            >
              <span className="text-sm tracking-wider text-primary">Our Philosophy</span>
            </motion.div>

            <h2 className="mb-8">
              <span className="block text-white">Why We</span>
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Celebrate Sports
              </span>
            </h2>

            <div className="space-y-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="relative pl-6 border-l-2 border-primary/50"
              >
                <motion.div
                  className="absolute left-0 top-0 w-0.5 bg-primary"
                  initial={{ height: 0 }}
                  animate={isInView ? { height: '100%' } : {}}
                  transition={{ delay: 0.6, duration: 0.8 }}
                />
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Sports is more than competition—it's a culture that shapes character, 
                  builds bonds, and creates champions both on and off the field.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="relative pl-6 border-l-2 border-accent/50"
              >
                <motion.div
                  className="absolute left-0 top-0 w-0.5 bg-accent"
                  initial={{ height: 0 }}
                  animate={isInView ? { height: '100%' } : {}}
                  transition={{ delay: 0.8, duration: 0.8 }}
                />
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We celebrate the journey of every athlete, from their first step on the track 
                  to standing on the podium. Every moment is a legacy in motion.
                </p>
              </motion.div>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-glass-bg border border-glass-border backdrop-blur-sm"
                >
                  <div className="p-2 rounded-lg bg-primary/20">
                    <value.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-semibold text-white">{value.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.4 }}
              className="mt-12 relative"
            >
              <div className="absolute -left-4 -top-2 text-6xl text-primary/20 font-serif">"</div>
              <p className="text-2xl font-light text-white italic pl-8">
                Sports as a culture, not just competition
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-4 ml-8"></div>
            </motion.blockquote>
          </motion.div>

          {/* Right: Visual Storytelling */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative h-[600px] rounded-3xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761039808205-9fb23b15350f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHNwb3J0cyUyMHRyYWluaW5nfGVufDF8fHx8MTc2OTc2NzI1M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              {/* Floating Elements */}
              <motion.div
                className="absolute top-8 right-8 px-6 py-3 rounded-full bg-glass-bg border border-primary/30 backdrop-blur-md"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="text-primary font-bold">20+ Years</span>
              </motion.div>

              <motion.div
                className="absolute bottom-8 left-8 px-6 py-3 rounded-full bg-glass-bg border border-accent/30 backdrop-blur-md"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <span className="text-accent font-bold">1000+ Athletes</span>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              className="absolute -z-10 -top-8 -right-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 bg-accent/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

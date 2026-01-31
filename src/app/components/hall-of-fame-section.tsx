import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Medal, Trophy, Star, Award } from 'lucide-react';

export function HallOfFameSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  const champions = [
    {
      name: "Sarah Mitchell",
      sport: "Track & Field",
      achievement: "National Gold Medal 2025",
      level: "National",
      image: "https://images.unsplash.com/photo-1754546995327-14ac5c848fb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBtZWRhbCUyMHBvZGl1bSUyMHdpbm5lcnxlbnwxfHx8fDE3Njk3NjczNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-gold via-gold/70 to-gold/50",
      icon: Trophy
    },
    {
      name: "Marcus Chen",
      sport: "Swimming",
      achievement: "State Champion 2025",
      level: "State",
      image: "https://images.unsplash.com/photo-1762345127396-ac4a970436c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waHklMjBjaGFtcGlvbnNoaXAlMjB2aWN0b3J5fGVufDF8fHx8MTc2OTc2NzI1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-primary via-primary/70 to-primary/50",
      icon: Medal
    },
    {
      name: "Priya Sharma",
      sport: "Basketball",
      achievement: "District MVP 2025",
      level: "District",
      image: "https://images.unsplash.com/photo-1526649172339-5c979f9941a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwc3BvcnRzJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzY5NzY3MjIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-secondary via-secondary/70 to-secondary/50",
      icon: Star
    },
    {
      name: "Alex Johnson",
      sport: "Tennis",
      achievement: "Junior Champion 2025",
      level: "State",
      image: "https://images.unsplash.com/photo-1733768387404-f6093ee53011?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHRyYWNrJTIwcnVubmVyJTIwc2lsaG91ZXR0ZXxlbnwxfHx8fDE3Njk3NjcyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-accent via-accent/70 to-accent/50",
      icon: Award
    }
  ];

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden bg-black">
      {/* Luxury background */}
      <div className="absolute inset-0">
        {/* Radial gradient spotlights */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6"
          >
            <span className="text-sm tracking-wider text-gold flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Legends
            </span>
          </motion.div>

          <h2 className="mb-6">
            <span className="block bg-gradient-to-r from-gold via-primary to-gold bg-clip-text text-transparent">
              Hall of Fame
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Celebrating our champions who have represented us with honor and excellence
          </p>
        </motion.div>

        {/* Champions Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {champions.map((champion, index) => (
            <motion.div
              key={champion.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              onMouseEnter={() => setActiveIndex(index)}
              className="group relative cursor-pointer"
            >
              {/* Card Container */}
              <div className="relative h-[500px] rounded-3xl overflow-hidden bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm border border-white/10">
                {/* Champion Image */}
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={champion.image}
                    alt={champion.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                </div>

                {/* Spotlight Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-t ${champion.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                  animate={activeIndex === index ? { opacity: 0.3 } : {}}
                />

                {/* Animated Border Glow */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${champion.color}`}
                  initial={{ opacity: 0 }}
                  animate={activeIndex === index ? { opacity: 0.5 } : { opacity: 0 }}
                  style={{
                    padding: '2px',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude'
                  }}
                />

                {/* Icon Badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 150 }}
                  className="absolute top-6 right-6 z-10"
                >
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${champion.color} shadow-2xl`}>
                    <champion.icon className="w-6 h-6 text-white" />
                  </div>
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${champion.color} blur-xl`}
                    animate={activeIndex === index ? { 
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0.8, 0.5]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                {/* Level Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="absolute top-6 left-6 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20"
                >
                  <span className="text-xs uppercase tracking-wider text-white font-semibold">
                    {champion.level}
                  </span>
                </motion.div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    {/* Sport Tag */}
                    <div className="mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wider bg-gradient-to-r ${champion.color} text-white font-semibold`}>
                        {champion.sport}
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="mb-3 text-white text-3xl">{champion.name}</h3>

                    {/* Achievement */}
                    <p className="text-muted-foreground text-lg mb-4">
                      {champion.achievement}
                    </p>

                    {/* Accent Line */}
                    <motion.div
                      className={`h-1 bg-gradient-to-r ${champion.color} rounded-full`}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{ delay: 1 + index * 0.1, duration: 0.8 }}
                    />
                  </motion.div>
                </div>

                {/* Scan Line Effect on Active */}
                {activeIndex === index && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent"
                    animate={{ y: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>

              {/* 3D Depth Glow */}
              <motion.div
                className={`absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-br ${champion.color} opacity-0 group-hover:opacity-50 blur-2xl transition-opacity`}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 px-12 py-6 rounded-2xl bg-gradient-to-r from-gold/10 via-primary/10 to-gold/10 border border-gold/20 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-gold" />
              <div className="text-left">
                <div className="text-2xl font-bold text-gold">150+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Medalists</div>
              </div>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-primary" />
              <div className="text-left">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">National</div>
              </div>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-secondary" />
              <div className="text-left">
                <div className="text-2xl font-bold text-secondary">25+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Records</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Film, Camera, Users, Clock } from 'lucide-react';

export function BehindScenesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scenes = [
    {
      image: "https://images.unsplash.com/photo-1769462276401-34984555f883?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBwcmFjdGljZSUyMHRyYWluaW5nJTIwc2Vzc2lvbnxlbnwxfHx8fDE3Njk3NjczNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Rehearsals",
      description: "Perfecting every move, every formation",
      icon: Clock
    },
    {
      image: "https://images.unsplash.com/photo-1696627616715-5e5415061794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcmVoZWFyc2FsJTIwcHJlcGFyYXRpb258ZW58MXx8fHwxNzY5NzY3MzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Practice Sessions",
      description: "Early mornings, late evenings, relentless dedication",
      icon: Users
    },
    {
      image: "https://images.unsplash.com/photo-1733768387404-f6093ee53011?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHRyYWNrJTIwcnVubmVyJTIwc2lsaG91ZXR0ZXxlbnwxfHx8fDE3Njk3NjcyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Team Coordination",
      description: "Building bonds that translate to victory",
      icon: Camera
    },
    {
      image: "https://images.unsplash.com/photo-1761039808205-9fb23b15350f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHNwb3J0cyUyMHRyYWluaW5nfGVufDF8fHx8MTc2OTc2NzI1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Preparation",
      description: "Behind every champion is hours of preparation",
      icon: Film
    }
  ];

  return (
    <section ref={ref} className="relative py-32 px-4 overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-background to-black"></div>

      {/* Film strip decorative elements */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-repeating-linear-gradient opacity-10">
        <div className="flex flex-col h-full">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex-1 border-b border-primary/30 m-1 rounded" />
          ))}
        </div>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-repeating-linear-gradient opacity-10">
        <div className="flex flex-col h-full">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex-1 border-b border-primary/30 m-1 rounded" />
          ))}
        </div>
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
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-6"
          >
            <span className="text-sm tracking-wider text-secondary flex items-center gap-2">
              <Film className="w-4 h-4" />
              Documentary
            </span>
          </motion.div>

          <h2 className="mb-6">
            <span className="block text-white">Behind the</span>
            <span className="block bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent">
              Scenes
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The untold stories of dedication, sweat, and determination that make champions
          </p>
        </motion.div>

        {/* Cinematic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {scenes.map((scene, index) => (
            <motion.div
              key={scene.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              className="group relative"
            >
              {/* Film Frame Container */}
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10]">
                {/* Image */}
                <ImageWithFallback
                  src={scene.image}
                  alt={scene.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                {/* Scan line effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {/* Icon Badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, type: "spring" }}
                  className="absolute top-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-md border border-primary/30"
                >
                  <scene.icon className="w-5 h-5 text-primary" />
                </motion.div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    {/* Caption Label */}
                    <div className="inline-block px-3 py-1 mb-3 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm">
                      <span className="text-xs uppercase tracking-wider text-primary">Caption</span>
                    </div>

                    <h3 className="mb-2 text-white">{scene.title}</h3>
                    <p className="text-sm text-muted-foreground">{scene.description}</p>

                    {/* Progress bar (film style) */}
                    <motion.div
                      className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        initial={{ x: '-100%' }}
                        animate={{ x: '0%' }}
                        transition={{ delay: 1 + index * 0.1, duration: 1 }}
                      />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Film grain texture overlay */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                  }}
                />
              </div>

              {/* 3D Depth Shadow */}
              <motion.div
                className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br from-primary/30 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-6 rounded-2xl bg-glass-bg border border-glass-border backdrop-blur-sm">
            <Film className="w-8 h-8 text-primary" />
            <div className="text-left">
              <div className="text-sm text-muted-foreground mb-1">DOCUMENTARY SERIES</div>
              <div className="text-xl font-bold text-white">Journey to Glory • 2026</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

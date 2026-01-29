import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    title: 'Ethical Sourcing',
    description: 'Every gemstone and metal is responsibly sourced from certified suppliers.',
  },
  {
    title: 'Master Artisans',
    description: 'Handcrafted by skilled artisans with decades of experience.',
  },
  {
    title: 'Lifetime Warranty',
    description: 'Each piece comes with our promise of excellence for generations.',
  },
];

export function CraftsmanshipSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="craftsmanship" className="py-32 bg-onyx relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image */}
          <motion.div
            ref={ref}
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <div className="aspect-[4/5] relative">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&h=1000&fit=crop"
                alt="Craftsman at work"
                className="w-full h-full object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-gold/30 pointer-events-none" />
            </div>
            
            {/* Floating stat */}
            <motion.div
              className="absolute -bottom-8 -right-8 lg:right-8 bg-card p-8 shadow-elevated"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="font-display text-5xl font-medium text-gold">1893</p>
              <p className="text-sm tracking-widest uppercase text-muted-foreground mt-2">
                Year Established
              </p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="space-y-10"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="space-y-6">
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold">
                Our Heritage
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground leading-tight">
                A Legacy of
                <br />
                <span className="text-gradient-gold italic">Exceptional Craft</span>
              </h2>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                For over a century, we have dedicated ourselves to the art of creating 
                extraordinary pieces. Each creation tells a story of passion, precision, 
                and an unwavering commitment to excellence.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-8 pt-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <div className="w-px bg-gradient-to-b from-gold to-transparent" />
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-medium text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground font-light">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

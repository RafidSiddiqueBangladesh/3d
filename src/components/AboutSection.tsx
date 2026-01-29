import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-4xl mx-auto text-center space-y-10"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold">
            The Aurum Experience
          </span>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-tight">
            Where Vision Becomes
            <br />
            <span className="text-gradient-gold italic">Eternal Beauty</span>
          </h2>
          
          <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
            We believe in creating more than just products—we craft heirlooms that 
            carry memories across generations. Our commitment to excellence is 
            matched only by our dedication to the art of timeless design.
          </p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center pt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Button variant="luxury" size="xl" className="group">
              Book a Consultation
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="luxuryOutline" size="xl">
              Visit Our Atelier
            </Button>
          </motion.div>
        </motion.div>

        {/* Decorative element */}
        <motion.div
          className="mt-24 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="relative">
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <div className="w-2 h-2 rounded-full bg-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

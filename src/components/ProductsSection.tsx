import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Celestial Ring',
    price: '$2,450',
    category: 'Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=750&fit=crop',
  },
  {
    id: 2,
    name: 'Aurora Pendant',
    price: '$1,890',
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=750&fit=crop',
  },
  {
    id: 3,
    name: 'Noir Timepiece',
    price: '$12,500',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=750&fit=crop',
  },
  {
    id: 4,
    name: 'Golden Hours',
    price: '$8,900',
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop',
  },
];

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {/* Quick add button */}
        <motion.div
          className="absolute bottom-6 left-6 right-6 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <Button variant="luxury" className="w-full" size="lg">
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </motion.div>
      </div>

      {/* Product info */}
      <div className="mt-6 space-y-2">
        <p className="text-xs tracking-widest uppercase text-muted-foreground">
          {product.category}
        </p>
        <h3 className="font-display text-xl font-medium text-foreground transition-colors group-hover:text-gold">
          {product.name}
        </h3>
        <p className="text-lg font-light text-foreground">
          {product.price}
        </p>
      </div>
    </motion.div>
  );
}

export function ProductsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="collection" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-20 space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold">
            Featured Collection
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground">
            Timeless Masterpieces
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Discover our curated selection of exceptional pieces, each one a testament 
            to unparalleled craftsmanship and enduring beauty.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Button variant="luxuryOutline" size="xl">
            View All Collection
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

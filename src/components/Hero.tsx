import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, lazy, Suspense } from 'react';
import { Download } from 'lucide-react';

const WireframeGlobe = lazy(() =>
  import('./WireframeGlobe').then((m) => ({ default: m.WireframeGlobe }))
);

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  const globeX = useTransform(smoothX, [-0.5, 0.5], [-30, 30]);
  const globeY = useTransform(smoothY, [-0.5, 0.5], [-30, 30]);
  const globeRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const globeRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20 pb-16 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content Area */}
        <div className="flex flex-col space-y-6 z-10 preserve-3d perspective-1000">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col"
          >
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-display font-bold leading-tight mb-4">
              <span className="block text-slate-100">Building Full-Stack</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-secondary-500">
                Web Applications
              </span>
            </motion.h1>
            
            <motion.div variants={itemVariants} className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-md mt-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <h2 className="text-xl font-medium text-slate-200 mb-2">Abdi Tadesse</h2>
              <p className="text-primary-400 font-mono text-sm mb-4">Full-Stack Developer</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Full-Stack Developer and 4th-year Software Engineering student building web applications end to end — from responsive interfaces with React and Next.js to backend APIs and data layers with Node.js, Prisma, PostgreSQL, and MongoDB.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.a 
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-6 py-2.5 bg-primary-500 hover:bg-primary-400 text-slate-950 font-medium rounded-lg transition-colors shadow-[0_0_15px_rgba(var(--primary-glow),0.5)] hover:shadow-[0_0_25px_rgba(var(--primary-glow),0.8)]"
                >
                  View Work
                </motion.a>
                <motion.a 
                  href="/Abdi_Tadesse_FullStack_Resume.pdf"
                  download="Abdi_Tadesse_FullStack_Resume.pdf"
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-slate-100 font-medium rounded-lg transition-colors"
                >
                  <Download size={16} /> Resume
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right 3D Visual Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ x: globeX, y: globeY, rotateX: globeRotateX, rotateY: globeRotateY }}
          className="flex justify-center items-center pointer-events-none"
        >
          <Suspense fallback={<div className="w-64 h-64 md:w-96 md:h-96" aria-hidden="true" />}>
            <WireframeGlobe />
          </Suspense>
        </motion.div>

      </div>
    </section>
  );
}

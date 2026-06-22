import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const MotionWrapper = ({
  children,
  fadeUp: useFadeUp = false,
  fadeIn: useFadeIn = false,
  stagger = false,
  className = '',
  delay = 0,
  once = true,
}) => {
  const variants = useFadeUp ? fadeUp : useFadeIn ? fadeIn : undefined;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      variants={stagger ? staggerContainer : variants}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
};

export default MotionWrapper;

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const MotionWrapper = ({
  children,
  fadeUp: useFadeUp = false,
  fadeIn: useFadeIn = false,
  className = '',
  delay = 0,
  duration = 0.5,
  once = true,
}) => {
  const variants = useFadeUp ? fadeUp : useFadeIn ? fadeIn : undefined;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.18 }}
      variants={variants}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
};

export default MotionWrapper;

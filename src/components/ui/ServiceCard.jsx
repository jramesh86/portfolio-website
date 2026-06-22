import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaLaptopCode, FaServer } from 'react-icons/fa';

const icons = {
  'Frontend Web Development': FaLaptopCode,
  'Full-Stack Development': FaServer,
  'Python Development': FaCode,
  'Java Development': FaDatabase,
};

const ServiceCard = ({ title, description }) => {
  const Icon = icons[title] || FaCode;

  return (
    <motion.div className="service-card" whileHover={{ y: -5 }}>
      <div className="service-icon">
        <Icon />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};

export default ServiceCard;

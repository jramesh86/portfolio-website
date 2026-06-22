import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa';

const icons = {
  success: FaCheckCircle,
  error: FaExclamationCircle,
  info: FaInfoCircle,
};

const Toast = ({ toasts, removeToast }) => (
  <div className="toast-stack" aria-live="polite" aria-atomic="true">
    <AnimatePresence>
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || FaInfoCircle;

        return (
          <motion.div
            key={toast.id}
            className={`toast toast-${toast.type}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <span className="toast-icon">
              <Icon />
            </span>
            <span className="toast-message">{toast.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </motion.div>
        );
      })}
    </AnimatePresence>
  </div>
);

export default Toast;

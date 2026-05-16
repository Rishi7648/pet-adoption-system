import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const toastConfig = {
  success: {
    icon: CheckCircle2,
    bg: 'bg-emerald-50 border-emerald-200',
    iconColor: 'text-emerald-500',
    textColor: 'text-emerald-800',
  },
  error: {
    icon: AlertCircle,
    bg: 'bg-red-50 border-red-200',
    iconColor: 'text-red-500',
    textColor: 'text-red-800',
  },
  info: {
    icon: Info,
    bg: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-500',
    textColor: 'text-blue-800',
  },
};

export default function Toast({ message, type = 'info' }) {
  if (!message) return null;

  const config = toastConfig[type] || toastConfig.info;
  const IconComponent = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 80, y: 0 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 80 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`fixed top-6 right-6 z-[100] flex items-center gap-3 rounded-lg border px-5 py-3 shadow-lg ${config.bg}`}
      role="alert"
    >
      <IconComponent className={`h-5 w-5 flex-shrink-0 ${config.iconColor}`} />
      <span className={`text-sm font-medium ${config.textColor}`}>{message}</span>
    </motion.div>
  );
}

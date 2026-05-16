import { motion } from 'framer-motion';

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      {Icon && (
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
          <Icon className="h-10 w-10 text-orange-500" />
        </div>
      )}

      {title && (
        <h3 className="mb-2 text-xl font-semibold text-gray-900">{title}</h3>
      )}

      {description && (
        <p className="mb-6 max-w-sm text-sm text-gray-500 leading-relaxed">{description}</p>
      )}

      {actionLabel && onAction && (
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onAction}
          className="rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/25 transition-shadow hover:shadow-lg hover:shadow-orange-500/35 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  );
}

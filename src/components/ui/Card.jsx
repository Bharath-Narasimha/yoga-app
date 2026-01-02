import { motion } from 'framer-motion'

const Card = ({ children, className = '', hover = false, ...props }) => {
  const baseClasses = 'bg-surface rounded-xl shadow-soft border border-border'
  const hoverClasses = hover ? 'hover:shadow-soft-lg transition-all duration-300' : ''

  if (hover) {
    return (
      <motion.div
        className={`${baseClasses} ${hoverClasses} ${className}`}
        whileHover={{ 
          scale: 1.03,
          y: -4,
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ 
          type: 'spring',
          stiffness: 300,
          damping: 20
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`${baseClasses} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card


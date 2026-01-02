import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Calendar, Users, User } from 'lucide-react'

const BottomNavBar = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/classes', icon: Calendar, label: 'Classes' },
    { path: '/instructors', icon: Users, label: 'Instructors' },
    { path: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0, x: '-50%', scale: 0.9 }}
      animate={{ y: 0, opacity: 1, x: '-50%', scale: 1 }}
      transition={{ 
        duration: 0.6, 
        ease: [0.34, 1.56, 0.64, 1],
        type: 'spring',
        stiffness: 300,
        damping: 25
      }}
      className="fixed bottom-4 left-1/2 w-[calc(100%-2rem)] max-w-md bg-surface/95 backdrop-blur-xl border border-border rounded-2xl shadow-soft-lg z-40 md:hidden"
      whileHover={{ 
        boxShadow: '0 12px 32px rgba(255, 140, 66, 0.15)' 
      }}
    >

      <div className="flex justify-around items-center h-16 px-2 w-full">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all flex-1"
            >
              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/15 to-secondary/10 rounded-xl shadow-orange-glow"
                    transition={{ 
                      type: 'spring', 
                      bounce: 0.25, 
                      duration: 0.5,
                      stiffness: 400,
                      damping: 25
                    }}
                  />
                )}
              </AnimatePresence>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.4,
                  ease: 'easeOut'
                }}
                whileHover={{ 
                  scale: 1.15,
                  rotate: [0, -5, 5, 0],
                }}
                whileTap={{ scale: 0.85 }}
                className="relative z-10 flex items-center justify-center"
              >
                <motion.div
                  animate={{
                    scale: isActive ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeInOut',
                    repeat: isActive ? Infinity : 0,
                    repeatDelay: 2,
                  }}
                >
                  <Icon
                    className={`w-5 h-5 transition-all duration-300 ${
                      isActive
                        ? 'text-primary drop-shadow-sm'
                        : 'text-text-muted'
                    }`}
                  />
                </motion.div>
              </motion.div>
              
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  scale: isActive ? [1, 1.08, 1] : 1,
                }}
                transition={{ 
                  delay: index * 0.1 + 0.2,
                  duration: 0.3,
                  ease: 'easeInOut'
                }}
                className={`text-xs font-medium relative z-10 transition-all duration-300 ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-text-muted'
                }`}
              >
                {item.label}
              </motion.span>

              {isActive && (
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: '50%', opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                    delay: 0.2
                  }}
                />
              )}
            </NavLink>
          )
        })}
      </div>
    </motion.nav>
  )
}

export default BottomNavBar


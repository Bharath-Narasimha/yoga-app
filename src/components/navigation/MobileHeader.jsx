import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { LogIn, User } from 'lucide-react'

const MobileHeader = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="md:hidden sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-border shadow-soft"
    >
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 group"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-soft"
            >
              <span className="text-white font-bold text-base">Y</span>
            </motion.div>
            <span className="text-xl font-bold text-primary group-hover:text-primary-dark transition-colors">
              Yoga Studio
            </span>
          </Link>
          
          <div className="flex items-center gap-2">
            {user ? (
              <Link
                to="/profile"
                className="p-1.5 rounded-xl hover:bg-secondary transition-colors"
                aria-label="Profile"
              >
                {user.picture ? (
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    src={user.picture}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-primary shadow-soft"
                  />
                ) : (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 bg-primary rounded-full flex items-center justify-center shadow-soft"
                  >
                    <User className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </Link>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/auth')}
                className="flex items-center gap-1.5 px-3 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors text-sm font-medium shadow-soft"
                aria-label="Sign In"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Sign In</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default MobileHeader


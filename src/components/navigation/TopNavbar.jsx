import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { LogIn } from 'lucide-react'

const TopNavbar = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/classes', label: 'Classes' },
    { path: '/instructors', label: 'Instructors' },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="hidden md:block sticky top-0 z-30 bg-surface/95 backdrop-blur-xl border-b border-border shadow-soft"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center shadow-soft"
              >
                <span className="text-white font-bold text-sm">Y</span>
              </motion.div>
              <span className="group-hover:text-primary-dark transition-colors">Yoga Studio</span>
            </Link>
          </motion.div>
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.div
                key={link.path}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={link.path}
                  className="text-text-primary hover:text-primary transition-colors font-medium relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
              </motion.div>
            ))}
            {user ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/profile"
                  className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all font-medium shadow-soft hover:shadow-soft-lg"
                >
                  Profile
                </Link>
              </motion.div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/auth')}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all font-medium shadow-soft hover:shadow-soft-lg"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default TopNavbar


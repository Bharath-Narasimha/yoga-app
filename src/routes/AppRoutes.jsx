import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import Home from '../pages/Home'
import Classes from '../pages/Classes'
import Instructors from '../pages/Instructors'
import Profile from '../pages/Profile'
import Auth from '../pages/Auth'
import TopNavbar from '../components/navigation/TopNavbar'
import MobileHeader from '../components/navigation/MobileHeader'
import BottomNavBar from '../components/navigation/BottomNavBar'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4,
}

const AppRoutes = () => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background">
      <MobileHeader />
      <TopNavbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Home />
              </motion.div>
            }
          />
          <Route
            path="/classes"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Classes />
              </motion.div>
            }
          />
          <Route
            path="/instructors"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Instructors />
              </motion.div>
            }
          />
          <Route
            path="/profile"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Profile />
              </motion.div>
            }
          />
          <Route
            path="/auth"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Auth />
              </motion.div>
            }
          />
        </Routes>
      </AnimatePresence>
      <BottomNavBar />
    </div>
  )
}

export default AppRoutes


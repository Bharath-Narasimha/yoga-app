import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Users, Calendar } from 'lucide-react'
import Card from '../components/ui/Card'
import { useAuth } from '../contexts/AuthContext'
import { showToast } from '../utils/toast'

const Classes = () => {
  const { user } = useAuth()
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'Beginner', 'Vinyasa', 'Yin', 'Meditation']

  const classes = [
    {
      id: 1,
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Chen',
      time: '7:00 AM',
      level: 'Beginner',
      type: 'Vinyasa',
      duration: '60 min',
      capacity: 20,
      registered: 12,
      description: 'Start your day with an energizing flow sequence',
    },
    {
      id: 2,
      title: 'Evening Yin Yoga',
      instructor: 'Michael Park',
      time: '6:00 PM',
      level: 'All Levels',
      type: 'Yin',
      duration: '75 min',
      capacity: 15,
      registered: 8,
      description: 'Deep stretches and long holds for flexibility',
    },
    {
      id: 3,
      title: 'Meditation & Mindfulness',
      instructor: 'Emma Wilson',
      time: '8:00 AM',
      level: 'All Levels',
      type: 'Meditation',
      duration: '45 min',
      capacity: 25,
      registered: 15,
      description: 'Find inner peace through guided meditation',
    },
    {
      id: 4,
      title: 'Power Vinyasa',
      instructor: 'Sarah Chen',
      time: '9:00 AM',
      level: 'Intermediate',
      type: 'Vinyasa',
      duration: '75 min',
      capacity: 18,
      registered: 16,
      description: 'Dynamic flow with strength-building sequences',
    },
    {
      id: 5,
      title: 'Restorative Yin',
      instructor: 'Michael Park',
      time: '7:00 PM',
      level: 'All Levels',
      type: 'Yin',
      duration: '90 min',
      capacity: 12,
      registered: 6,
      description: 'Gentle poses held for deep relaxation',
    },
    {
      id: 6,
      title: 'Beginner Basics',
      instructor: 'Emma Wilson',
      time: '10:00 AM',
      level: 'Beginner',
      type: 'Beginner',
      duration: '60 min',
      capacity: 20,
      registered: 10,
      description: 'Perfect introduction to yoga fundamentals',
    },
  ]

  const filteredClasses =
    activeFilter === 'All'
      ? classes
      : classes.filter((c) => c.type === activeFilter || c.level === activeFilter)

  const handleRegister = (classItem) => {
    if (!user) {
      showToast('Please sign in to register for classes', 'error')
      return
    }
    showToast(`Registered for ${classItem.title}!`, 'success')
  }

  return (
    <div className="min-h-screen pt-16 md:pt-32 pb-32 md:pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Our Classes
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Find the perfect class for your practice level and schedule
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-soft-lg'
                  : 'bg-surface text-text-primary hover:bg-secondary/10 border border-border hover:border-primary/30'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((classItem, index) => (
            <motion.div
              key={classItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="p-6 h-full flex flex-col">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-2">
                    {classItem.level}
                  </span>
                  <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-dark rounded-full text-sm font-medium ml-2">
                    {classItem.type}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {classItem.title}
                </h3>
                <p className="text-text-muted mb-4 flex-1">{classItem.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <Calendar className="w-4 h-4" />
                    <span>{classItem.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <Clock className="w-4 h-4" />
                    <span>{classItem.time} • {classItem.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <Users className="w-4 h-4" />
                    <span>
                      {classItem.registered}/{classItem.capacity} registered
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={classItem.registered >= classItem.capacity ? {} : { scale: 1.02 }}
                  whileTap={classItem.registered >= classItem.capacity ? {} : { scale: 0.98 }}
                  onClick={() => handleRegister(classItem)}
                  disabled={classItem.registered >= classItem.capacity}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    classItem.registered >= classItem.capacity
                      ? 'bg-border text-text-muted cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-primary-dark hover:shadow-soft-lg'
                  }`}
                >
                  {classItem.registered >= classItem.capacity
                    ? 'Full'
                    : user
                    ? 'Register'
                    : 'Sign In to Register'}
                </motion.button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Classes


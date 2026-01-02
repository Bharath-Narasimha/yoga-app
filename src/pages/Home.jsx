import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Heart, Sparkles, Leaf } from 'lucide-react'
import Card from '../components/ui/Card'
import { useAuth } from '../contexts/AuthContext'

const Home = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  const benefits = [
    {
      icon: Heart,
      title: 'Mindful Movement',
      description: 'Connect body and mind through intentional practice',
    },
    {
      icon: Sparkles,
      title: 'Expert Guidance',
      description: 'Learn from certified instructors passionate about wellness',
    },
    {
      icon: Leaf,
      title: 'Holistic Wellness',
      description: 'Nurture your physical, mental, and spiritual well-being',
    },
  ]

  const featuredClasses = [
    {
      id: 1,
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Chen',
      time: '7:00 AM',
      level: 'Beginner',
      duration: '60 min',
    },
    {
      id: 2,
      title: 'Evening Yin Yoga',
      instructor: 'Michael Park',
      time: '6:00 PM',
      level: 'All Levels',
      duration: '75 min',
    },
    {
      id: 3,
      title: 'Meditation & Mindfulness',
      instructor: 'Emma Wilson',
      time: '8:00 AM',
      level: 'All Levels',
      duration: '45 min',
    },
  ]

  const instructors = [
    {
      id: 1,
      name: 'Sarah Chen',
      specialization: 'Vinyasa Flow',
      image: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=2F6F6A&color=fff&size=200',
    },
    {
      id: 2,
      name: 'Michael Park',
      specialization: 'Yin Yoga',
      image: 'https://ui-avatars.com/api/?name=Michael+Park&background=A7D7C5&color=1F2933&size=200',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary pt-16 md:pt-32 pb-16 md:pb-24">
        <motion.div
          className="absolute top-20 right-6 w-40 h-40 md:w-72 md:h-72 bg-secondary/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-56 h-56 md:w-96 md:h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -20, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance"
          >
            Find Your Inner Peace
            <br />
            Through Yoga
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Join our community of mindful practitioners and transform your wellness journey
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/classes')}
              className="px-8 py-4 bg-accent text-text-primary rounded-xl font-semibold text-lg hover:bg-accent-dark shadow-soft hover:shadow-soft-lg transition-all flex items-center justify-center gap-2"
            >
              Explore Classes
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.button>
            {!user && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/auth')}
                className="px-8 py-4 bg-surface text-primary rounded-xl font-semibold text-lg hover:bg-secondary/20 border-2 border-primary/30 transition-all shadow-soft"
              >
                Get Started
              </motion.button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Experience the difference of a premium yoga practice
            </p>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card hover className="p-8 text-center relative overflow-hidden">
                    <motion.div
                      className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    />
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8 text-primary" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2 relative z-10">
                      {benefit.title}
                    </h3>
                    <p className="text-text-muted relative z-10">{benefit.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="py-16 md:py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Featured Classes
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Start your journey with our most popular sessions
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredClasses.map((classItem, index) => (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-secondary text-primary rounded-full text-sm font-medium">
                      {classItem.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {classItem.title}
                  </h3>
                  <p className="text-text-muted mb-4">{classItem.instructor}</p>
                  <div className="flex items-center justify-between text-sm text-text-muted mb-4">
                    <span>{classItem.time}</span>
                    <span>{classItem.duration}</span>
                  </div>
                  <button
                    onClick={() => navigate('/classes')}
                    className="w-full py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-medium"
                  >
                    View Details
                  </button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor Spotlight */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Meet Our Instructors
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Learn from experienced teachers dedicated to your growth
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {instructors.map((instructor, index) => (
              <motion.div
                key={instructor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover className="p-6 flex items-center gap-4">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-text-primary mb-1">
                      {instructor.name}
                    </h3>
                    <p className="text-text-muted mb-2">{instructor.specialization}</p>
                    <button
                      onClick={() => navigate('/instructors')}
                      className="text-primary hover:text-primary-dark font-medium text-sm"
                    >
                      View Profile →
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-24 px-6 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of practitioners finding peace and strength through yoga
            </p>
            {!user && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/auth')}
                className="px-8 py-4 bg-accent text-text-primary rounded-xl font-semibold text-lg hover:bg-accent-dark transition-all shadow-soft hover:shadow-soft-lg"
              >
                Get Started Today
              </motion.button>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home


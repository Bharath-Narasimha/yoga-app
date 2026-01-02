import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LogOut, Calendar, Mail, User as UserIcon } from 'lucide-react'
import Card from '../components/ui/Card'
import { useAuth } from '../contexts/AuthContext'

const Profile = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const registeredClasses = [
    {
      id: 1,
      title: 'Morning Vinyasa Flow',
      instructor: 'Sarah Chen',
      date: '2024-01-15',
      time: '7:00 AM',
    },
    {
      id: 2,
      title: 'Evening Yin Yoga',
      instructor: 'Michael Park',
      date: '2024-01-16',
      time: '6:00 PM',
    },
  ]

  if (!user) {
    return (
      <div className="min-h-screen pt-16 md:pt-32 pb-32 md:pb-16 px-6 flex items-center justify-center">
        <Card className="p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-semibold text-text-primary mb-4">
            Please Sign In
          </h2>
          <p className="text-text-muted mb-6">
            You need to be signed in to view your profile.
          </p>
          <button
            onClick={() => navigate('/auth')}
            className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-medium"
          >
            Sign In
          </button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16 md:pt-32 pb-32 md:pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* User Info Card */}
          <Card className="p-6 md:p-8 mb-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <img
                src={user.picture || `https://ui-avatars.com/api/?name=${user.name}&background=2F6F6A&color=fff&size=200`}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-secondary"
              />
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-text-primary mb-2">{user.name}</h1>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-text-muted justify-center md:justify-start">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-muted justify-center md:justify-start">
                    <UserIcon className="w-4 h-4" />
                    <span>Member since {new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </Card>

          {/* Registered Classes */}
          <Card className="p-6 md:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-semibold text-text-primary">
                My Registered Classes
              </h2>
            </div>
            {registeredClasses.length > 0 ? (
              <div className="space-y-4">
                {registeredClasses.map((classItem, index) => (
                  <motion.div
                    key={classItem.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="p-4 bg-background rounded-xl border border-border"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-text-primary mb-1">
                          {classItem.title}
                        </h3>
                        <p className="text-sm text-text-muted">{classItem.instructor}</p>
                      </div>
                      <div className="text-sm text-text-muted">
                        <p>{new Date(classItem.date).toLocaleDateString()}</p>
                        <p>{classItem.time}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <p className="text-text-muted">No registered classes yet.</p>
                <button
                  onClick={() => navigate('/classes')}
                  className="mt-4 px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-medium"
                >
                  Browse Classes
                </button>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile


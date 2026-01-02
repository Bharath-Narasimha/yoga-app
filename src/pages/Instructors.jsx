import { motion } from 'framer-motion'
import { DollarSign, Award } from 'lucide-react'
import Card from '../components/ui/Card'

const Instructors = () => {
  const instructors = [
    {
      id: 1,
      name: 'Sarah Chen',
      specialization: 'Vinyasa Flow',
      bio: 'Certified yoga instructor with 10+ years of experience. Passionate about helping students find strength and flexibility.',
      fee: '$25',
      image: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=2F6F6A&color=fff&size=200',
      certifications: ['RYT-500', 'Yoga Therapy'],
    },
    {
      id: 2,
      name: 'Michael Park',
      specialization: 'Yin Yoga',
      bio: 'Specializes in restorative and yin yoga practices. Focuses on deep stretches and mindfulness.',
      fee: '$30',
      image: 'https://ui-avatars.com/api/?name=Michael+Park&background=A7D7C5&color=1F2933&size=200',
      certifications: ['RYT-200', 'Yin Yoga Certified'],
    },
    {
      id: 3,
      name: 'Emma Wilson',
      specialization: 'Meditation & Mindfulness',
      bio: 'Mindfulness coach and meditation teacher. Helps students cultivate inner peace and awareness.',
      fee: '$20',
      image: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=F4B860&color=1F2933&size=200',
      certifications: ['Meditation Teacher', 'Mindfulness-Based Stress Reduction'],
    },
    {
      id: 4,
      name: 'David Kumar',
      specialization: 'Ashtanga Yoga',
      bio: 'Traditional Ashtanga practitioner with deep knowledge of the eight-limbed path of yoga.',
      fee: '$35',
      image: 'https://ui-avatars.com/api/?name=David+Kumar&background=2F6F6A&color=fff&size=200',
      certifications: ['Ashtanga Certified', 'RYT-500'],
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      specialization: 'Hatha Yoga',
      bio: 'Gentle and patient teacher, perfect for beginners. Creates a welcoming environment for all.',
      fee: '$22',
      image: 'https://ui-avatars.com/api/?name=Lisa+Anderson&background=A7D7C5&color=1F2933&size=200',
      certifications: ['RYT-200', 'Hatha Yoga Specialist'],
    },
    {
      id: 6,
      name: 'James Martinez',
      specialization: 'Power Yoga',
      bio: 'Dynamic and energetic classes that build strength and endurance. Perfect for active practitioners.',
      fee: '$28',
      image: 'https://ui-avatars.com/api/?name=James+Martinez&background=F4B860&color=1F2933&size=200',
      certifications: ['Power Yoga Certified', 'RYT-300'],
    },
  ]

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
            Our Instructors
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Meet our team of certified and passionate yoga teachers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="p-6 h-full flex flex-col">
                <div className="text-center mb-4">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-secondary"
                  />
                  <h3 className="text-xl font-semibold text-text-primary mb-1">
                    {instructor.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">{instructor.specialization}</p>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {instructor.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/50 text-primary rounded-full text-xs"
                      >
                        <Award className="w-3 h-3" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-text-muted text-sm mb-4 flex-1">{instructor.bio}</p>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-text-primary">
                    <DollarSign className="w-4 h-4" />
                    <span className="font-semibold">{instructor.fee}/session</span>
                  </div>
                  <button className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors text-sm font-medium">
                    View Schedule
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Instructors


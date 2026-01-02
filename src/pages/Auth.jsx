import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'
import Card from '../components/ui/Card'
import OTPInput from '../components/ui/OTPInput'
import Loader from '../components/ui/Loader'
import { useAuth } from '../contexts/AuthContext'
import { showToast } from '../utils/toast'
import { EMAILJS_CONFIG } from '../config/emailjs'

const Auth = () => {
  const navigate = useNavigate()
  const { user, signInWithGoogle, sendOTP, verifyOTP } = useAuth()
  const [step, setStep] = useState('google') // 'google', 'otp-sent', 'verify'
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [devOTP, setDevOTP] = useState(null) // For development mode OTP display

  useEffect(() => {
    if (user) {
      navigate('/profile')
    }
  }, [user, navigate])

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true)
      const userEmail = await signInWithGoogle()
      setEmail(userEmail)
      
      // Get OTP from console or sessionStorage for dev display
      const otpFromStorage = sessionStorage.getItem('otp_code')
      if (otpFromStorage) {
        setDevOTP(otpFromStorage)
      }
      
      await sendOTP(userEmail)
      
      // Update dev OTP if available
      setTimeout(() => {
        const updatedOTP = sessionStorage.getItem('otp_code')
        if (updatedOTP) {
          setDevOTP(updatedOTP)
        }
      }, 100)
      
      setStep('otp-sent')
    } catch (error) {
      showToast('Authentication failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    try {
      setLoading(true)
      await sendOTP(email)
      
      // Update dev OTP display
      setTimeout(() => {
        const updatedOTP = sessionStorage.getItem('otp_code')
        if (updatedOTP) {
          setDevOTP(updatedOTP)
        }
      }, 100)
      
      showToast('OTP resent successfully', 'success')
    } catch (error) {
      showToast('Failed to resend OTP', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleOTPComplete = async (otp) => {
    try {
      setLoading(true)
      const success = await verifyOTP(otp)
      if (success) {
        navigate('/profile')
      }
    } catch (error) {
      showToast('Verification failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-16 md:pt-32 pb-32 md:pb-16 px-6 flex items-center justify-center">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                {step === 'google' && 'Welcome to Yoga Studio'}
                {step === 'otp-sent' && 'Check Your Email'}
                {step === 'verify' && 'Verify Your Email'}
              </h1>
              <p className="text-text-muted">
                {step === 'google' && 'Sign in with Google to get started'}
                {step === 'otp-sent' &&
                  `We've sent a verification code to ${email}`}
                {step === 'verify' && 'Enter the code sent to your email'}
              </p>
            </div>

            {step === 'google' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <button
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader size="sm" />
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                      </svg>
                      Continue with Google
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {step === 'otp-sent' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-center">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                    <Mail className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-text-primary mb-2">
                    We've sent a 6-digit code to
                  </p>
                  <p className="font-semibold text-primary mb-2">{email}</p>
                  
                  {/* Development Mode OTP Display - Only show if EmailJS is disabled */}
                  {!EMAILJS_CONFIG.USE_EMAILJS && devOTP && (
                    <div className="mb-4 p-4 bg-secondary/30 rounded-xl border-2 border-dashed border-primary/30">
                      <p className="text-xs text-text-muted mb-1">Development Mode - OTP Code:</p>
                      <p className="text-2xl font-bold text-primary">{devOTP}</p>
                      <p className="text-xs text-text-muted mt-1">(Check your email for production mode)</p>
                    </div>
                  )}
                  
                  {EMAILJS_CONFIG.USE_EMAILJS ? (
                    <p className="text-xs text-text-muted mt-2">
                      Please check your email inbox for the OTP code. It may take a few seconds to arrive.
                    </p>
                  ) : (
                    <p className="text-xs text-text-muted mt-2">
                      Check your email inbox. For testing, check the browser console (F12) for the OTP code.
                    </p>
                  )}
                </div>
                <div>
                  <OTPInput length={6} onComplete={handleOTPComplete} />
                </div>
                <div className="text-center">
                  <button
                    onClick={handleResendOTP}
                    disabled={loading}
                    className="text-primary hover:text-primary-dark font-medium text-sm disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : "Didn't receive code? Resend"}
                  </button>
                </div>
              </motion.div>
            )}

            {loading && step !== 'google' && (
              <div className="flex justify-center mt-6">
                <Loader />
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default Auth


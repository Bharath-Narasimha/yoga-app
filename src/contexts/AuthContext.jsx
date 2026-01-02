import { createContext, useContext, useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { showToast } from '../utils/toast'
import { EMAILJS_CONFIG } from '../config/emailjs'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('yoga_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        localStorage.removeItem('yoga_user')
      }
    }
    setLoading(false)
  }, [])

  const signInWithGoogle = async () => {
    try {
      // Simulate Google OAuth - In production, use actual Google OAuth
      // For now, using the provided email address
      const mockGoogleUser = {
        email: 'bharathgoud.n48@gmail.com',
        name: 'Bharath Goud',
        picture: 'https://ui-avatars.com/api/?name=Bharath+Goud&background=2F6F6A&color=fff',
      }
      
      // Store email for OTP flow
      sessionStorage.setItem('pending_auth_email', mockGoogleUser.email)
      sessionStorage.setItem('pending_auth_name', mockGoogleUser.name)
      sessionStorage.setItem('pending_auth_picture', mockGoogleUser.picture)
      
      return mockGoogleUser.email
    } catch (error) {
      showToast('Failed to sign in with Google', 'error')
      throw error
    }
  }

  const sendOTP = async (email) => {
    try {
      // Generate 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      sessionStorage.setItem('otp_code', otp)
      sessionStorage.setItem('otp_expiry', Date.now() + 300000) // 5 minutes
      
      // Send OTP via EmailJS if configured, otherwise log to console
      if (EMAILJS_CONFIG.USE_EMAILJS && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        try {
          // Initialize EmailJS
          emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY)
          
          // Send email with OTP
          // Make sure your EmailJS template uses {{otp}} variable
          await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            {
              to_email: email,
              to_name: 'User',
              otp: otp,
              email: email,
              message: `Your OTP code is: ${otp}`,
            }
          )
          
          showToast(`OTP sent to ${email}`, 'success')
        } catch (emailError) {
          console.error('EmailJS Error:', emailError)
          // Fallback: Log OTP to console for testing
          console.log(`📧 OTP for ${email}: ${otp}`)
          showToast(`OTP sent to ${email} (check console for OTP)`, 'success')
        }
      } else {
        // Development mode: Log OTP to console
        console.log('='.repeat(50))
        console.log(`📧 OTP Email for: ${email}`)
        console.log(`🔐 Your OTP Code: ${otp}`)
        console.log(`⏰ Valid for: 5 minutes`)
        console.log('='.repeat(50))
        showToast(`OTP sent to ${email} (check console)`, 'success')
      }
      
      return true
    } catch (error) {
      console.error('Send OTP Error:', error)
      showToast('Failed to send OTP', 'error')
      throw error
    }
  }

  const verifyOTP = async (otp) => {
    try {
      const storedOTP = sessionStorage.getItem('otp_code')
      const expiry = sessionStorage.getItem('otp_expiry')
      
      if (!storedOTP || !expiry || Date.now() > parseInt(expiry)) {
        showToast('OTP expired. Please request a new one.', 'error')
        return false
      }
      
      if (otp !== storedOTP) {
        showToast('Invalid OTP', 'error')
        return false
      }
      
      // Create user session
      const email = sessionStorage.getItem('pending_auth_email')
      const name = sessionStorage.getItem('pending_auth_name')
      const picture = sessionStorage.getItem('pending_auth_picture')
      
      const userData = {
        email,
        name,
        picture,
        id: Date.now().toString(),
      }
      
      setUser(userData)
      localStorage.setItem('yoga_user', JSON.stringify(userData))
      
      // Clean up session storage
      sessionStorage.removeItem('otp_code')
      sessionStorage.removeItem('otp_expiry')
      sessionStorage.removeItem('pending_auth_email')
      sessionStorage.removeItem('pending_auth_name')
      sessionStorage.removeItem('pending_auth_picture')
      
      showToast('Welcome! Registration successful.', 'success')
      return true
    } catch (error) {
      showToast('OTP verification failed', 'error')
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('yoga_user')
    showToast('Logged out successfully', 'success')
  }

  const value = {
    user,
    loading,
    signInWithGoogle,
    sendOTP,
    verifyOTP,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}


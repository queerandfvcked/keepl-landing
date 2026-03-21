import React, { useEffect, useRef, useState } from 'react'
import { useDeviceDetection } from './hooks/useDeviceDetection'
import HeroIllustration from './components/HeroIllustration'
import AddProgressModal from './components/AddProgressModal'
import LandingPhoneMockup from './components/LandingPhoneMockup/LandingPhoneMockup'
import LandingMoodChart from './components/LandingMoodChart/LandingMoodChart'
import LandingProgressCards from './components/LandingProgressCards/LandingProgressCards'
import LandingPhotoCards from './components/LandingPhotoCards/LandingPhotoCards'
import LandingSubgoalCard from './components/LandingSubgoalCard'
import HeroIllustration from './components/HeroIllustration'
import AddProgressModal from './components/AddProgressModal/AddProgressModal'
import Button from './components/Button/Button'
import FormModal from './components/Modal/FormModal'
import VercelAnalytics from './components/VercelAnalytics'
import './Landing.css'

const LandingPage = () => {
  const [isMobile, setIsMobile] = useState(false)
  const observerRef = useRef(null)
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [emailSuccess, setEmailSuccess] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  
  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return emailRegex.test(email)
  }
  
  const handleEmailChange = (e) => {
    const value = e.target.value
    setEmail(value)
    
    // Clear error and success when user starts typing
    if (emailError || emailSuccess) {
      setEmailError('')
      setEmailSuccess(false)
    }
  }
  
  const handleNotifyMe = () => {
    setIsWaitlistModalOpen(true)
  }

  const handleWaitlistSubmit = () => {
    // Validate email
    if (!email.trim()) {
      setEmailError('Email is required')
      return
    }
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address')
      return
    }
    
    // Save email to localStorage (simulation of backend)
    const savedEmails = JSON.parse(localStorage.getItem('waitlistEmails') || '[]')
    if (!savedEmails.includes(email)) {
      savedEmails.push(email)
      localStorage.setItem('waitlistEmails', JSON.stringify(savedEmails))
      console.log('Email saved to waitlist:', email)
    }
    
    // Show success animation
    setEmailSuccess(true)
    
    // Show modal success state immediately after animation starts
    setTimeout(() => {
      setIsSubmitted(true)
    }, 500)
  }

  const handleWaitlistCancel = () => {
    setIsWaitlistModalOpen(false)
    setEmail('')
    setEmailError('')
    setEmailSuccess(false)
    setIsSubmitted(false)
  }

  const handleModalClose = () => {
    if (isSubmitted) {
      // If successfully submitted, close modal
      setIsWaitlistModalOpen(false)
      setEmail('')
      setEmailError('')
      setEmailSuccess(false)
      setIsSubmitted(false)
    } else {
      // If not submitted, just close
      setIsWaitlistModalOpen(false)
      setEmail('')
      setEmailError('')
      setEmailSuccess(false)
      setIsSubmitted(false)
    }
  }

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobile])

  useEffect(() => {
    const root = document.documentElement;

    // Добавляем класс для изоляции лендинга
    document.body.classList.add('landing-page-active');
    root.classList.add('landing-page-active');
    
    // Изолируем скролл
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    root.style.overflow = 'auto';
    root.style.height = 'auto';
    
    return () => {
      // Убираем изоляцию при уходе
      document.body.classList.remove('landing-page-active');
      root.classList.remove('landing-page-active');
      
      // Восстанавливаем оригинальные стили
      document.body.style.overflow = '';
      document.body.style.height = '';
      root.style.overflow = '';
      root.style.height = '';
    };
  }, []);

  // Scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const sections = document.querySelectorAll('.landing-section')
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="landing-container">
          <div className="landing-logo">
            <img 
              src="/assets/logo.svg" 
              alt="Keepl Logo" 
              className="landing-logo-icon"
            />
            <span className="landing-logo-text">Keepl</span>
          </div>
          
          <button className="landing-header-button landing-header-button--disabled" disabled>
            <span className="landing-header-button-text">Sign In Soon</span>
          </button>
        </div>
      </header>

      {/* Hero Section - Inside Universal Container */}
      <main className="landing-container">
        <section className="landing-hero landing-section">
          <div className="landing-hero-content">
            <div className="landing-hero-text">
              <h1 className="landing-hero-title">
                Build momentum, stay balanced.
              </h1>
              <div className="landing-hero-subtitle">
                <p className="landing-hero-subtitle-line">
                  The first system designed for high-achievers who value mental health.
                </p>
                <p className="landing-hero-subtitle-line">
                  Track goals with adaptive effort levels and see how your mood shapes your progress.
                </p>
              </div>
            </div>
            <div className="landing-hero-progress">
              <div className="landing-hero-progress-text">
                <h3>App Development Progress</h3>
              </div>
              <div className="landing-hero-progress-bar">
                <Progress value={80} size="md" color="green" />
                <div className="landing-hero-progress-footer">
                  <span className="landing-hero-progress-motivation">
                    Almost ready! We're putting final touches on the experience.
                  </span>
                  <span className="landing-hero-progress-percent">80%</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Hero Illustration - Full Width Wrapper */}
      <div className="landing-full-width">
        <HeroIllustration />
      </div>
      
      {/* Philosophy Section - Inside Universal Container */}
      <main className="landing-container">
        <section className="landing-philosophy landing-section">
          <div className="landing-philosophy-content">
            <h2 className="landing-philosophy-title">
              Most productivity systems are built for perfect days.
            </h2>
            <div className="landing-philosophy-text">
              <p className="landing-philosophy-paragraph">
                The days when you have full focus, high energy, and zero friction. Real life doesn't work like that.
              </p>
              <p className="landing-philosophy-paragraph">
                Progress breaks when systems ignore how you actually feel. That's when streaks die and motivation turns into pressure.
              </p>
              <p className="landing-philosophy-paragraph">
                Keepl is designed around fluctuation. It adapts when your energy is low — and accelerates when it's high.
              </p>
              <p className="landing-philosophy-paragraph">
                Because consistency only matters if you can sustain it.
              </p>
            </div>
          </div>
        </section>
        
        {/* Features Section - Inside Universal Container */}
        <section className="landing-features landing-section">
          <div className="landing-features-content">
            <h2 className="landing-features-title">
              What can you do with Keepl?
            </h2>
            
            <div className="landing-features-grid">
              {/* First Row - 3 cards */}
              <div className="landing-feature-card">
                <div className="landing-feature-icon landing-feature-icon--activity">
                  {/* Activity icon */}
                </div>
                <div className="landing-feature-text">
                  <h3 className="landing-feature-title">Keep moving on low-energy days</h3>
                  <p className="landing-feature-description">Make progress without forcing yourself or breaking your streak.</p>
                </div>
              </div>
              
              <div className="landing-feature-card">
                <div className="landing-feature-icon landing-feature-icon--convert">
                  {/* Convert icon */}
                </div>
                <div className="landing-feature-text">
                  <h3 className="landing-feature-title">Adjust effort, not goals</h3>
                  <p className="landing-feature-description">Scale your goals up or down based on how you feel that day.</p>
                </div>
              </div>
              
              <div className="landing-feature-card">
                <div className="landing-feature-icon landing-feature-icon--heart">
                  {/* Heart icon */}
                </div>
                <div className="landing-feature-text">
                  <h3 className="landing-feature-title">See how mood affects progress</h3>
                  <p className="landing-feature-description">Spot patterns between energy, mood, and progress over time.</p>
                </div>
              </div>
              
              {/* Second Row - 2 cards with offset */}
              <div className="landing-feature-card">
                <div className="landing-feature-icon landing-feature-icon--goal">
                  {/* Goal icon */}
                </div>
                <div className="landing-feature-text">
                  <h3 className="landing-feature-title">Build systems, not fragile streaks</h3>
                  <p className="landing-feature-description">Create structures that survive bad days, not just perfect ones.</p>
                </div>
              </div>
              
              <div className="landing-feature-card">
                <div className="landing-feature-icon landing-feature-icon--gallery">
                  {/* Gallery icon */}
                </div>
                <div className="landing-feature-text">
                  <h3 className="landing-feature-title">See progress, even when it's slow</h3>
                  <p className="landing-feature-description">Capture visual proof of progress to stay motivated long-term.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Architecture Section - Inside Universal Container */}
        <section className="landing-architecture landing-section">
          <div className="landing-architecture-content">
            <h2 className="landing-architecture-title">
              The architecture of consistency.
            </h2>
            <p className="landing-architecture-description">
              Build your own system of progress. From simple daily habits to complex multi-step routines, Keepl gives you the structural flexibility to track anything that matters.
            </p>
          </div>
          
          {/* Architecture Interactive Section - Outside content */}
          <div className="landing-architecture-interactive">
              {/* Left Container with PNG Cards */}
              <div className="landing-architecture-cards">
                <div className="landing-architecture-cards-wrapper">
                  <div className="landing-architecture-card landing-architecture-card--back">
                    {/* PNG Card 1 */}
                  </div>
                  <div className="landing-architecture-card landing-architecture-card--front">
                    {/* PNG Card 2 */}
                  </div>
                </div>
              </div>
            
            {/* Center Absolute Element */}
            <div className="landing-architecture-center">
              {/* Absolute positioned element */}
            </div>
            
            {/* Checkbox on cards container border - desktop */}
            <div className="landing-architecture-checkbox">
              <div className="landing-architecture-checkbox-input checked"></div>
              <div className="landing-architecture-checkbox-label">Allow manual progress input</div>
            </div>
            
            {/* Right Interactive Modal */}
            <AddProgressModal />
          </div>
          
          {/* Checkbox for mobile - between cards and modal */}
          <div className="landing-architecture-checkbox-mobile">
            <div className="landing-architecture-checkbox-input checked"></div>
            <div className="landing-architecture-checkbox-label">Allow manual progress input</div>
          </div>
        </section>
        
        {/* Consistency Section - Inside Universal Container */}
        <section className="landing-consistency landing-section">
          <div className="landing-consistency-content">
            <h2 className="landing-consistency-title">Low energy? Switch to Light.</h2>
            <p className="landing-consistency-description">Consistency is about showing up, even on your worst days. When life gets overwhelming, switch any goal to its lighter version to keep your streak alive without the burnout.</p>
          </div>
          
          {/* Interactive Subgoal Card Demo */}
          <div className="landing-consistency-demo">
            <LandingSubgoalCard />
            <MobileLandingSubgoalCard />
          </div>
        </section>
        
        {/* Productivity Section */}
        <section className="landing-productivity landing-section">
          <div className="landing-productivity__content">
            <h2 className="landing-productivity__title">Find the rhythm in your routine.</h2>
            <p className="landing-productivity__subtitle">
              Productivity isn't just about numbers; it's about energy. Keepl correlates your mood with your task completion, 
              helping you identify patterns and optimize your schedule for long-term mental health.
            </p>
          </div>
          
          {/* Two Column Layout */}
          <div className="landing-productivity__layout">
            {/* Left Container - Chart */}
            <div className="landing-productivity__chart-container">
              <LandingMoodChart />
            </div>
            
            {/* Right Container - Cards */}
            <div className="landing-productivity__cards-container">
              <LandingProgressCards />
            </div>
          </div>
        </section>

        {/* Progress Section */}
        <section className="landing-progress landing-section">
          <div className="landing-progress__content">
            <h2 className="landing-progress__title">See the change, not just the stats.</h2>
            <p className="landing-progress__subtitle">Progress is often invisible in the short term. Keepl lets you capture every milestone with visual evidence, creating a powerful timeline of your growth that keeps you motivated when words aren't enough.</p>
          </div>
          
          {/* Photo Cards Layout */}
          <div className="landing-progress__layout">
            <div className="landing-progress__photos">
              <LandingPhotoCards />
            </div>
            <div className="landing-progress__phone-mockup">
              <LandingPhoneMockup />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="landing-cta landing-section">
          <div className="landing-cta__content">
            <h2 className="landing-cta__title">Start where you are.</h2>
            <p className="landing-cta__subtitle">No pressure. No streak guilt. Just progress.</p>
            <button className="landing-cta__button" onClick={handleNotifyMe}>
              <span>Notify me on launch</span>
            </button>
          </div>
        </section>

        {/* Wide Illustration Section */}
        <section className="landing-wide-illustration">
          <div className="landing-wide-illustration__container">
            <img 
              src="/assets/wide-illustration.svg" 
              alt="Keepl App Illustration" 
              className="landing-wide-illustration__image"
            />
          </div>
        </section>

        {/* Footer Section */}
        <footer className="landing-footer">
          <div className="landing-footer__content">
            <div className="landing-footer__logo">
              <img 
                src="/assets/logo.svg" 
                alt="Keepl Logo" 
                className="landing-footer__logo-icon"
              />
              <span className="landing-footer__logo-text">keepl</span>
            </div>
            <div className="landing-footer__copyright">
              <p>© 2026 Keepl. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>

      {/* Waitlist Modal */}
      <FormModal
        isOpen={isWaitlistModalOpen}
        onClose={handleModalClose}
        title={isSubmitted ? "You're on the list!" : "Join the Keepl Waitlist"}
        subtitle={isSubmitted ? "Your email has been saved. We'll notify you when a spot opens up in the private alpha." : "We are currently in private alpha. Leave your email and we'll notify you when a spot opens up."}
        inputs={isSubmitted ? [] : [
          {
            id: 'email',
            type: 'email',
            label: 'Email',
            placeholder: 'Enter your email address',
            value: email,
            onChange: handleEmailChange,
            required: true,
            size: 'lg',
            status: emailError ? 'error' : 'default',
            hint: emailError || ''
          }
        ]}
        submitLabel={isSubmitted ? "Close" : "Join"}
        submitColor="green"
        onSubmit={isSubmitted ? handleModalClose : handleWaitlistSubmit}
        onCancel={isSubmitted ? handleModalClose : undefined}
        showCancel={false}
        submitDisabled={!isSubmitted && (!email.trim() || !!emailError)}
        showSuccessAnimation={emailSuccess}
        width={548}
      />

      {/* Vercel Analytics */}
      <VercelAnalytics />
    </div>
  )
}

export default LandingPage;

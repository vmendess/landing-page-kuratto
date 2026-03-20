'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { 
  ArrowRight, 
  Zap, 
  Brain, 
  Sparkles, 
  Check, 
  Layers, 
  TrendingUp, 
  Cpu, 
  Building2,
  X
} from 'lucide-react'

// Carousel images data
const carouselImages = [
  { id: "1", src: "https://images.pexels.com/photos/17571899/pexels-photo-17571899.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: -15 },
  { id: "2", src: "https://images.pexels.com/photos/1188751/pexels-photo-1188751.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: -8 },
  { id: "3", src: "https://images.pexels.com/photos/866019/pexels-photo-866019.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: 5 },
  { id: "4", src: "https://images.pexels.com/photos/8721318/pexels-photo-8721318.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: 12 },
  { id: "5", src: "https://images.pexels.com/photos/259620/pexels-photo-259620.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: -12 },
  { id: "6", src: "https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: 8 },
  { id: "7", src: "https://images.pexels.com/photos/3807571/pexels-photo-3807571.jpeg?auto=compress&cs=tinysrgb&w=600", rotation: -5 }
]

// Pricing data
const pricingData = {
  starter: { monthlyFull: 20, name: 'Starter', description: 'FOR SOLO CREATORS', icon: Layers, features: ['Smart Chat', 'Script Pipeline', 'HD Quality', '1 project'] },
  prime: { monthlyFull: 40, name: 'Prime', description: 'FOR GROWING CREATORS', icon: TrendingUp, features: ['Smart Chat', 'Script Pipeline', 'HD Quality', '3 projects'] },
  pro: { monthlyFull: 80, name: 'Pro', description: 'FOR AGENCIES', icon: Cpu, features: ['Smart Chat', 'Script Pipeline', 'Full HD Quality', '5 projects'], recommended: true },
  enterprise: { monthlyFull: 120, name: 'Enterprise', description: 'FOR LARGE TEAMS', icon: Building2, features: ['Everything in Pro', '10 projects', 'Priority support', 'Custom integrations'] }
}

export default function Home() {
  const [navbarScrolled, setNavbarScrolled] = useState(false)
  const [isAnnual, setIsAnnual] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [rotatingAngles, setRotatingAngles] = useState(carouselImages.map((_, i) => i * (360 / carouselImages.length)))
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  const carouselRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<NodeJS.Timeout | null>(null)

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Carousel animation
  useEffect(() => {
    animationRef.current = setInterval(() => {
      setRotatingAngles(prev => prev.map(angle => (angle + 0.3) % 360))
    }, 50)
    return () => {
      if (animationRef.current) clearInterval(animationRef.current)
    }
  }, [])

  // Mouse move handler for carousel
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!carouselRef.current) return
    const rect = carouselRef.current.getBoundingClientRect()
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    })
  }, [])

  // Reveal animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [showModal])

  const getCardPosition = (index: number) => {
    const radius = 200
    const angle = rotatingAngles[index] * (Math.PI / 180)
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius * 0.45
    const perspectiveX = (mousePosition.x - 0.5) * 15
    const perspectiveY = (mousePosition.y - 0.5) * 15
    const rotation = carouselImages[index].rotation
    return { x, y, perspectiveX, perspectiveY, rotation }
  }

  const getPrice = (monthlyFull: number) => {
    if (isAnnual) {
      return { display: monthlyFull * 0.5, annual: monthlyFull * 0.5 * 12 }
    }
    return { display: monthlyFull, annual: null }
  }

  return (
    <div className="bg-[#080808] text-white font-sans min-h-screen">
      {/* NAVBAR */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navbarScrolled ? 'bg-[#080808]/90 backdrop-blur-xl' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#" className="font-bold text-white text-lg tracking-widest">KURATTO</a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="font-mono text-white/50 hover:text-white text-sm transition-colors">How it works</a>
            <a href="#pricing" className="font-mono text-white/50 hover:text-white text-sm transition-colors">Pricing</a>
          </div>
          <button 
            onClick={() => setShowModal(true)} 
            className="rounded-full border border-white/20 text-white text-sm px-4 py-2 hover:bg-white hover:text-black transition-all duration-300"
          >
            Start free
          </button>
        </div>
      </nav>

      {/* SECTION 1 — HERO */}
      <section className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center px-4 pt-20 pb-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[120px]"></div>
        </div>
        
        <div 
          ref={carouselRef}
          className="relative w-full max-w-5xl h-64 sm:h-80 mb-12"
          onMouseMove={handleMouseMove}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {carouselImages.map((image, index) => {
              const pos = getCardPosition(index)
              return (
                <div
                  key={image.id}
                  className="absolute w-28 h-36 sm:w-36 sm:h-44 transition-transform duration-75 ease-out"
                  style={{
                    transform: `translate(${pos.x}px, ${pos.y}px) rotateX(${pos.perspectiveY}deg) rotateY(${pos.perspectiveX}deg) rotateZ(${pos.rotation}deg)`
                  }}
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer group">
                    <img 
                      src={image.src} 
                      alt={`cinematic ${index + 1}`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        
        <div className="text-center max-w-3xl mx-auto space-y-5 reveal-section">
          <p className="font-mono text-white/30 text-xs tracking-widest uppercase">
            THE WORK BEFORE THE WORK
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none whitespace-pre-line">
            Stop searching.{`\n`}Start creating.
          </h1>
          <p className="text-white/50 text-lg">
            Your video in. Every clip out. In order. Instantly.
          </p>
          <button 
            onClick={() => setShowModal(true)} 
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-white font-medium hover:scale-105 hover:shadow-lg transition-all duration-300 group"
          >
            Start free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="font-mono text-white/20 text-xs tracking-wider">
            5 minutes free. No credit card required.
          </p>
        </div>
      </section>

      {/* SECTION 2 — VIDEO PLAYER */}
      <section className="w-full py-24 relative reveal-section">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] bg-[radial-gradient(ellipse_at_center_top,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
        </div>
        <div className="max-w-[900px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight whitespace-pre-line">
              Tab after tab.{`\n`}Search after search.
            </h2>
          </div>
          
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/20">
            <div className="aspect-video w-full">
              <iframe 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Kuratto Demo" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — HOW IT WORKS */}
      <section id="how-it-works" className="w-full py-32 relative reveal-section">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] bg-[radial-gradient(ellipse_at_center_top,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
        </div>
        <div className="max-w-5xl mx-auto px-4">
          <p className="font-mono text-white/30 text-xs tracking-widest uppercase text-center mb-4">
            THEN EVERYTHING CHANGED
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight text-center mb-16 whitespace-pre-line">
            You paste.{`\n`}We think.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Paste your VSL', desc: 'The whole script. Every scene.' },
              { step: '02', title: 'AI reads every scene', desc: 'Context. Emotion. Narrative rhythm.', offset: true },
              { step: '03', title: 'Get the full sequence', desc: 'Every clip. Right order. Done.' }
            ].map((item) => (
              <div 
                key={item.step} 
                className={`bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 shadow-[0_0_40px_rgba(255,255,255,0.02)] ${item.offset ? 'md:-translate-y-3' : ''}`}
              >
                <span className="font-mono text-xs text-white/20 tracking-widest mb-6 block">{item.step}</span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/40">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FEATURES */}
      <section className="w-full py-32 relative reveal-section">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] bg-[radial-gradient(ellipse_at_center_top,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
        </div>
        <div className="max-w-5xl mx-auto px-4">
          <p className="font-mono text-white/30 text-xs tracking-widest uppercase text-center mb-16">
            WHAT IS WORKING FOR YOU
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/5 rounded-2xl overflow-hidden">
            {[
              { icon: Zap, title: 'Quick Search', desc: 'One scene. One search. The right clip in seconds.', gradient: 'from-primary/5' },
              { icon: Brain, title: 'Deep Search', desc: 'Paste the full script. Every clip back — sequenced.', gradient: 'from-purple-500/5' },
              { icon: Sparkles, title: 'Curator Agent', desc: 'Reads your narrative. Understands your story.', gradient: 'from-emerald-500/5' }
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className={`relative overflow-hidden p-8 border-white/5 group hover:bg-white/[0.03] transition-all duration-500 ${
                  index < 2 ? 'border-r-0 md:border-r border-b md:border-b-0' : ''
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <feature.icon className="text-white/40 w-5 h-5 relative z-10" strokeWidth={1} />
                <h3 className="mt-8 text-base font-semibold text-white relative z-10">{feature.title}</h3>
                <p className="text-white/40 relative z-10 mt-2 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — PRICING */}
      <section id="pricing" className="w-full py-32 relative reveal-section">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] bg-[radial-gradient(ellipse_at_center_top,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 space-y-4">
            <p className="font-mono text-white/30 text-xs tracking-widest uppercase">YOUR TIME IS WORTH MORE</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight whitespace-pre-line">
              One tool.{`\n`}Zero wasted hours.
            </h2>
            <p className="text-white/40 text-base">
              What used to consume your week now takes a coffee break.
            </p>
            
            <div className="flex items-center justify-center gap-3 pt-4">
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${isAnnual ? 'bg-primary' : 'bg-white/10'}`}
              >
                <div className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform duration-300 ${isAnnual ? 'translate-x-5' : ''}`}></div>
              </button>
              <label 
                onClick={() => setIsAnnual(!isAnnual)}
                className="font-mono text-white/40 text-xs tracking-wider cursor-pointer"
              >
                PAY ANNUALLY — SAVE 50%
              </label>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(pricingData).map(([key, plan]) => {
              const price = getPrice(plan.monthlyFull)
              return (
                <div 
                  key={key}
                  className={`relative rounded-xl p-6 hover:border-white/10 transition-all duration-500 ${
                    plan.recommended 
                      ? 'bg-gradient-to-b from-white/[0.03] to-transparent backdrop-blur-sm border border-primary/30 ring-1 ring-primary/20' 
                      : 'bg-gradient-to-b from-white/[0.03] to-transparent backdrop-blur-sm border border-white/5'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-3 left-0 right-0 mx-auto w-fit bg-primary text-white font-mono text-xs px-3 py-1 rounded-full tracking-wider">
                      RECOMMENDED
                    </div>
                  )}
                  <div className="mb-4 text-white/40">
                    <plan.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-white text-xl font-semibold">{plan.name}</h3>
                  <p className="text-white/40 text-xs font-mono tracking-wide mt-1">{plan.description}</p>
                  <div className="my-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">${price.display}</span>
                      <span className="text-white/30 text-sm font-mono">/mo</span>
                    </div>
                    {price.annual && (
                      <p className="text-white/30 text-xs font-mono mt-1">
                        Billed <span>${price.annual}</span>/yr
                      </p>
                    )}
                  </div>
                  <button 
                    onClick={() => setShowModal(true)}
                    className={`w-full mb-6 rounded-full font-mono text-xs tracking-wider py-3 transition-all duration-300 hover:scale-[1.03] ${
                      plan.recommended 
                        ? 'bg-primary text-white hover:bg-primary/90' 
                        : 'border border-white/20 text-white hover:bg-white hover:text-black'
                    }`}
                  >
                    GET STARTED
                  </button>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <Check className="w-3 h-3 text-primary shrink-0" />
                        <span className="text-white/60">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — FINAL CTA */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] bg-[radial-gradient(ellipse_at_center_top,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center py-40 px-8 gap-8 reveal-section">
          <p className="font-mono text-white/30 text-xs tracking-widest uppercase">YOU ALREADY KNOW</p>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-none whitespace-pre-line">
            The boring part{`\n`}is over.
          </h2>
          <p className="text-white/40 text-base font-sans">The next project starts differently.</p>
          <button 
            onClick={() => setShowModal(true)} 
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-white font-medium text-base hover:scale-105 hover:shadow-lg transition-all duration-300 group"
          >
            Start free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="font-mono text-white/20 text-xs tracking-wider">5 minutes free. No credit card required.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-bold text-white text-lg tracking-widest">KURATTO</span>
          <p className="font-mono text-white/30 text-xs tracking-wider">© 2024 Kuratto. All rights reserved.</p>
        </div>
      </footer>

      {/* AUTH MODAL */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-100 flex items-center justify-center opacity-100 visible transition-all duration-300"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-[#0f0f11] border border-white/10 rounded-2xl p-8 w-full max-w-[400px] transform scale-100 translate-y-0 transition-transform duration-300 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-md flex items-center justify-center">
                <span className="text-white text-2xl font-bold">K</span>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-center text-white mb-2">Welcome Back</h2>
            <p className="text-center text-white/50 text-sm mb-8">Enter your credentials to access your account.</p>

            <div className="space-y-3">
              {/* Google Button */}
              <button className="w-full flex items-center justify-center gap-3 bg-white text-black font-medium py-3 rounded-lg hover:bg-gray-100 transition-colors hover:scale-[1.03] duration-200">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.386-7.439-7.574s3.344-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.85l3.25-3.138C18.189 1.186 15.479 0 12.24 0 5.48 0 0 5.48 0 12.24s5.48 12.24 12.24 12.24c6.885 0 11.954-4.823 11.954-12.015 0-.795-.084-1.588-.239-2.356H12.24z"/>
                </svg>
                Continue with Google
              </button>

              {/* Divider */}
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#0f0f11] px-2 text-white/30">or</span>
                </div>
              </div>

              {/* Email Button */}
              <button className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white font-medium py-3 rounded-lg hover:bg-white/10 transition-colors hover:scale-[1.03] duration-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Continue with Email
              </button>
            </div>

            {/* Footer */}
            <p className="text-center text-white/30 text-xs mt-8">
              By logging in, you agree to our <u className="cursor-pointer hover:text-white/50">Terms of Service</u> and <u className="cursor-pointer hover:text-white/50">Privacy Policy</u>.
            </p>

            {/* Close button */}
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Global Styles */}
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        
        .reveal-section {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .reveal-section.visible { 
          opacity: 1; 
          transform: translateY(0); 
        }
        
        @media (prefers-reduced-motion: reduce) {
          .reveal-section {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  )
}

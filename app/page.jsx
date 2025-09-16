import { ArrowRight, CheckCircle, Zap, Shield, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'
import CosmicBackground from '../components/SimpleCosmicBackground'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ClientLogoMarquee from '../components/ClientLogoMarquee'
import CaseStudyCard from '../components/CaseStudyCard'
import { caseStudies } from '../data/caseStudies'

// Hero Section Component
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <CosmicBackground />
      
      <div className="relative z-10 container-custom text-center px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight">
            <span className="block text-text-primary">Beyond Code.</span>
            <span className="block text-text-primary">Beyond Custom.</span>
            <span className="block cosmic-text">We Engineer Your Digital DNA.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-text-secondary max-w-4xl mx-auto mb-12 leading-relaxed">
            Klocrix doesn't just build software; we architect the foundational systems that transform ambitious companies into market leaders. We fuse 25 years of mastery with cutting-edge innovation to deliver bespoke solutions that are as unique as your ambition.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="btn-primary text-lg px-10 py-4">
              Architect Your Dominance
            </Link>
            <Link href="/work" className="btn-secondary text-lg px-10 py-4">
              Witness Our Proof
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// Trusted By Section
function TrustedBySection() {
  return (
    <section className="section-padding bg-surface/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6">
            The Proof is in the Performance: <br />
            <span className="cosmic-text">Partnering with Global Innovators</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Trusted by forward-thinking companies to deliver transformational results
          </p>
        </div>
        
        <ClientLogoMarquee />
      </div>
    </section>
  )
}

// The Klocrix Difference Section
function KlocrixDifferenceSection() {
  const differences = [
    {
      icon: Zap,
      title: "Bespoke Architecture",
      description: "Your business processes are a fingerprint—utterly unique. We deconstruct your operations and engineer a perfect digital counterpart, ensuring flawless workflow integration and unleashing productivity you didn't know was possible.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Full-Funnel Ownership",
      description: "Klocrix provides elite-level strategy, design, development, and data science under one roof. This seamless integration eliminates miscommunication, accelerates timelines, and ensures every dollar you invest works in concert.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield,
      title: "25+ Years of Mastery",
      description: "Our experience is your insurance policy. We've navigated every technological shift and solved every complex business problem. This isn't just technical skill; it's strategic foresight.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "ROI Obsessed",
      description: "We are ruthlessly focused on your bottom line. Every feature is scrutinized against one metric: Will this drive value for your business? We build for efficiency, revenue growth, and market expansion.",
      gradient: "from-green-500 to-emerald-500"
    }
  ]

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6">
            Why You're Still Feeling the Gap <br />
            <span className="cosmic-text">Between Your Vision and Your Technology</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {differences.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="card group hover:cosmic-glow transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4 text-text-primary group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Featured Work Section
function FeaturedWorkSection() {
  const featuredProjects = [
    caseStudies.baresght,
    caseStudies.savvyApp,
    caseStudies.splore
  ]

  return (
    <section className="section-padding bg-surface/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6">
            From Vision to Reality: <br />
            <span className="cosmic-text">A Glimpse at Engineered Excellence</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Explore how we've transformed ambitious visions into market-leading realities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <CaseStudyCard key={index} {...project} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/work" className="btn-primary">
            Explore All Case Studies
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// Stats Section
function StatsSection() {
  const stats = [
    { number: "25+", label: "Years of Excellence", description: "Engineering digital solutions since 1999" },
    { number: "500+", label: "Projects Delivered", description: "Successful transformations across industries" },
    { number: "98%", label: "Client Satisfaction", description: "Building lasting partnerships" },
    { number: "$50M+", label: "Value Generated", description: "Measurable business impact for our clients" }
  ]

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="card group-hover:cosmic-glow transition-all duration-300">
                <div className="text-4xl md:text-5xl font-bold font-heading cosmic-text mb-2">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-text-primary mb-2">
                  {stat.label}
                </div>
                <div className="text-text-secondary text-sm">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="card text-center cosmic-glow max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6">
            Ready to <span className="cosmic-text">Engineer Your Evolution?</span>
          </h2>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Don't let technology be the bottleneck in your growth story. Let's architect the digital future your business deserves.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="btn-primary text-lg px-10 py-4">
              Start Your Transformation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link href="/services" className="btn-secondary text-lg px-10 py-4">
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// Main Homepage Component
export default function HomePage() {
  return (
    <main className="relative">
      <Header />
      <HeroSection />
      <TrustedBySection />
      <KlocrixDifferenceSection />
      <StatsSection />
      <FeaturedWorkSection />
      <CTASection />
      <Footer />
    </main>
  )
}

export const metadata = {
  title: 'Klocrix Business Solutions - Engineering Digital Evolution',
  description: 'Transform your business with bespoke software solutions. 25+ years of technical mastery, delivering custom systems that drive measurable growth.',
}
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar/Navbar'
import MotionDiv from '@/components/MotionDiv'
import HeroSection from '@/components/Hero/HeroSection'
import Footer from '@/components/Footer'

// Dynamic imports for sections below the fold
const AboutSection = dynamic(() => import('@/components/About/AboutSection'))
const EducationSection = dynamic(() => import('@/components/Education/EducationSection'))
const SkillsSection = dynamic(() => import('@/components/Skills/SkillsSection'))
const ProjectsSection = dynamic(() => import('@/components/Projects/ProjectsSection'))
const ProblemSolvingSection = dynamic(() => import('@/components/ProblemSolving/ProblemSolvingSection'))
const AdditionalInfoSection = dynamic(() => import('@/components/AdditionalInfo/AdditionalInfoSection'))
const CertificationsSection = dynamic(() => import('@/components/Certifications/CertificationsSection'))
const ResearchSection = dynamic(() => import('@/components/Research/ResearchSection'))
const ContactSection = dynamic(() => import('@/components/Contact/ContactSection'))
const BackToTop = dynamic(() => import('@/components/BackToTop'))

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <main>
        <MotionDiv>
          <AboutSection />
        </MotionDiv>
        <MotionDiv>
          <EducationSection />
        </MotionDiv>
        <MotionDiv>
          <SkillsSection />
        </MotionDiv>
        <MotionDiv>
          <ProblemSolvingSection />
        </MotionDiv>
        <MotionDiv>
          <ProjectsSection />
        </MotionDiv>
        <MotionDiv>
          <ResearchSection />
        </MotionDiv>
        <MotionDiv>
          <CertificationsSection />
        </MotionDiv>
        <MotionDiv>
          <AdditionalInfoSection />
        </MotionDiv>
        <MotionDiv>
          <ContactSection />
        </MotionDiv>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

import React from 'react'
import HowHero from '../ui/howAbroviaWorks/howHero'
import HowSteps from '../ui/howAbroviaWorks/howSteps'
import HowRoles from '../ui/howAbroviaWorks/howRoles'
import { CtaBanner } from '../ui/home/homeLayout'
import Footer from '../constants/footer'

const HowAbroviaWorks = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <HowHero />
      <HowSteps />
      <HowRoles />
      <CtaBanner />
      <Footer />
    </div>
  )
}

export default HowAbroviaWorks

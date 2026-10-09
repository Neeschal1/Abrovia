import React from 'react'
import TermsHero from '../ui/terms/termsHero'
import TermsSections from '../ui/terms/termsSections'
import { CtaBanner } from '../ui/home/homeLayout'
import Footer from '../constants/footer'

const TermsAndConditions = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <TermsHero />
      <TermsSections />
      <CtaBanner />
      <Footer />
    </div>
  )
}

export default TermsAndConditions

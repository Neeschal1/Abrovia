import React from 'react'
import TermsHero from '../ui/terms/termsHero'
import TermsSections from '../ui/terms/termsSections'
import { CtaBanner, Footer } from '../ui/home/homeLayout'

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

import React from 'react'
import PrivacyHero from '../ui/privacy/privacyHero'
import PrivacySections from '../ui/privacy/privacySections'
import { CtaBanner } from '../ui/home/homeLayout'
import Footer from '../constants/footer'

const Policies = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <PrivacyHero />
      <PrivacySections />
      <CtaBanner />
      <Footer />
    </div>
  )
}

export default Policies

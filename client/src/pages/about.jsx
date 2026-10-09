import React from 'react'
import AboutHero from '../ui/about/aboutHero'
import AboutStory from '../ui/about/aboutStory'
import AboutValues from '../ui/about/aboutValues'
import AboutTimeline from '../ui/about/aboutTimeline'
import { CtaBanner, Footer } from '../ui/home/homeLayout'

const About = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutTimeline />
      <CtaBanner />
      <Footer />
    </div>
  )
}

export default About

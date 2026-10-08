import React from 'react'
import Review from '../constants/review'
import ResearchHome from '../ui/dashboard/research/researchHome'

const Research = () => {
  return (
    <div className="flex flex-col gap-10">
      <ResearchHome />
      <Review />
    </div>
  )
}

export default Research

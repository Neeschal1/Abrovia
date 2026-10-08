import React from 'react'
import Review from '../constants/review'
import ServicesHome from '../ui/dashboard/services/servicesHome'

const Services = () => {
  return (
    <div className="flex flex-col gap-10">
      <ServicesHome />
      <Review />
    </div>
  )
}

export default Services

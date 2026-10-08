import React from 'react'
import Review from '../constants/review'
import ApplicationsHome from '../ui/dashboard/applications/applicationsHome'

const Applications = () => {
  return (
    <div className="flex flex-col gap-10">
      <ApplicationsHome />
      <Review />
    </div>
  )
}

export default Applications

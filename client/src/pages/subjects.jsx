import React from 'react'
import Review from '../constants/review'
import SubjectsHome from '../ui/dashboard/subjects/subjectsHome'

const Subjects = () => {
  return (
    <div className="flex flex-col gap-10">
      <SubjectsHome />
      <Review />
    </div>
  )
}

export default Subjects

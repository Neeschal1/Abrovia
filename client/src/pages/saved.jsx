import React from 'react'
import SavedHome from '../ui/dashboard/saved/savedHome'
import Review from '../constants/review'

const Saved = () => {
  return (
    <div className="flex flex-col gap-10">
      <SavedHome />
      <Review />
    </div>
  )
}

export default Saved

import React from 'react'
import Review from '../constants/review'
import SettingsHome from '../ui/dashboard/settings/settingsHome'

const Settings = () => {
  return (
    <div className="flex flex-col gap-10">
      <SettingsHome />
      {/* <Review /> */}
    </div>
  )
}

export default Settings

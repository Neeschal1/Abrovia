import React from 'react'
import { BlackHeading, Description } from '../components/texts'
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-5 flex cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
      >
        <ArrowLeft size={15} />
        <Description text="Back to Dashboard" />
      </button>
      <BlackHeading text="Profile" />
    </div>
  )
}

export default Profile
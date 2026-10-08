import React from 'react'
import { ArrowLeft } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { Description } from '../components/texts'
import ProfileHome from '../ui/dashboard/profile/profileHome';

const Profile = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen w-full bg-background px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 flex cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
        >
          <ArrowLeft size={15} />
          <Description text="Back to Dashboard" />
        </button>
        <ProfileHome />
      </div>
    </div>
  )
}

export default Profile

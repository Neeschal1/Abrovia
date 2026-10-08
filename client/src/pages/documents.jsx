import React from 'react'
import Review from '../constants/review'
import DocumentsHome from '../ui/dashboard/documents/documentsHome'

const Documents = () => {
  return (
    <div className="flex flex-col gap-10">
      <DocumentsHome />
      <Review />
    </div>
  )
}

export default Documents

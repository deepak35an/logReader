import React from 'react'

export default function Toast({ children }) {
  return (
    <div className="fixed right-4 bottom-4 z-50">
      <div className="bg-gray-900 text-white px-4 py-2 rounded shadow">{children}</div>
    </div>
  )
}

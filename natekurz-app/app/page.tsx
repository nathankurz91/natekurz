"use client"

import TutorForm from "../components/TutorForm"

export default function Home() {

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Spanish tutor</h1>

        <p className="mb-6 text-gray-700">
          This app provides a free-to-use Spanish tutor. Enter a sentence, question, or topic below and click
          "Submit" to get help. (Currently returns a default response.)
        </p>

        <TutorForm />
      </div>
    </div>
  )
}

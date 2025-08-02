import { FileText, Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const ReviewResume = () => {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('resume', input)

      const { data } = await axios.post('/api/ai/resume-review', formData, {
        headers: {
          Authorization: `Bearer ${await getToken()}`,
        }
      });
      if (data.success) {
        setContent(data.content)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  return (
     <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 sm:p-6 lg:p-10 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* Left Column: Upload Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col space-y-5"
      >
        <div className="flex items-center gap-3">
          <Sparkle className="w-6 h-6 text-[#00DA83]" />
          <h1 className="text-xl font-semibold text-gray-800">Resume Review</h1>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Upload Resume (PDF only)</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setInput(e.target.files[0])}
            className="w-full p-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-700"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Only PDF format supported</p>
        </div>

        <button
          disabled={loading}
          type="submit"
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#00DA83] to-[#009BB3] text-white py-2.5 px-4 rounded-lg font-medium hover:opacity-90 transition duration-150 disabled:opacity-60"
        >
          {loading
            ? <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
            : <FileText className="w-5 h-5" />
          }
          Review Resume
        </button>
      </form>

      {/* Right Column: Output */}
      <div className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col min-h-[24rem] max-h-[80vh] overflow-y-auto">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-[#00DA83]" />
          <h1 className="text-xl font-semibold text-gray-800">Analysis Results</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex flex-col justify-center items-center text-gray-400 text-sm text-center gap-3 py-6">
            <FileText className="w-6 h-6" />
            <p className="max-w-xs">Upload a resume and click "Review Resume" to get started.</p>
          </div>
        ) : (
          <div className="flex-1 bg-gray-50 rounded-md p-4 text-sm text-gray-700 leading-relaxed overflow-y-auto prose max-w-none prose-slate reset-tw">
            <p className="mb-2 text-green-600 font-medium">✅ Resume analyzed successfully!</p>
            <Markdown>{content}</Markdown>
          </div>
        )}
      </div>
    </div>
  );
};
  

export default ReviewResume

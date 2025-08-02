import { Scissors, Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL
const RemoveObject = () => {
  const [input, setInput] = useState('')
  const [object, setObject] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      if (object.split(' ').length > 1) {
        return toast('Please enter only one object name')
      }

      const formData = new FormData()
      formData.append('image', input)
      formData.append('object', object)

      const { data } = await axios.post('/api/ai/remove-object', formData, {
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
    <div className="h-[calc(100vh-64px)] bg-gray-50 p-6 flex flex-col lg:flex-row gap-6 text-slate-700 overflow-y-auto">

      {/* Left Column: Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkle className="w-6 h-6 text-[#4A7AFF]" />
          <h1 className="text-2xl font-semibold">Object Removal</h1>
        </div>

        {/* Upload Image */}
        <label className="text-sm font-medium text-gray-600 mt-2 mb-1">Upload Image</label>
        <input
          onChange={(e) => setInput(e.target.files[0])}
          type="file"
          accept="image/*"
          className="w-full p-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        {/* Object Name */}
        <label className="text-sm font-medium text-gray-600 mt-6 mb-1">Describe Object to Remove</label>
        <textarea
          value={object}
          onChange={(e) => setObject(e.target.value)}
          rows={4}
          placeholder="e.g., watch or spoon (only one object)"
          className="w-full p-3 text-sm border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />

        {/* Submit Button */}
        <button disabled={loading}
          type="submit"
          className="w-full mt-6 py-2 px-4 flex items-center justify-center gap-2 bg-gradient-to-r from-[#417DF6] to-[#8E37EB] text-white rounded-lg shadow hover:opacity-90 transition"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Scissors className="w-5 h-5" />
          }

          Remove Object
        </button>
      </form>

      {/* Right Column: Result Preview */}
      <div className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col min-h-[24rem] max-h-[600px]">
        <div className="flex items-center gap-3 mb-4">
          <Scissors className="w-5 h-5 text-[#4A7AFF]" />
          <h1 className="text-2xl font-semibold">Processed Image</h1>
        </div>
        {
          !content ? (
            <div className="flex-1 flex flex-col justify-center items-center text-gray-400 text-sm text-center gap-4">
              <Scissors className="w-6 h-6" />
              <p>Upload an image and click "Remove Object" to get started.</p>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center overflow-hidden">
              <img
                src={content}
                alt="image"
                className="max-w-full max-h-full object-contain"
              />
            </div>

          )
        }

      </div>
    </div>
  )
}

export default RemoveObject

import React, { useState } from 'react'
import { Image, Sparkles } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const GenarateImages = () => {
  const imageStyle = [
    'Realistic', 'Ghibli style', 'Anime style', 'Cartoon style',
    'Fantasy style', '3D style', 'Portrait style'
  ]

  const [selectedStyle, setSelectedStyle] = useState('Realistic')
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt = `Generate an image of ${input} in the style ${selectedStyle}`

      const { data } = await axios.post('/api/ai/generate-image', { prompt, publish }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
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
    <div className="h-[calc(100vh-64px)] p-6 bg-gray-50 flex flex-col lg:flex-row gap-6 text-slate-700 overflow-y-auto">

      {/* Form Section */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-[#00AD25]" />
          <h1 className="text-2xl font-semibold">AI Image Generator</h1>
        </div>

        {/* Textarea */}
        <label className="text-sm font-medium text-gray-600 mt-4 mb-2">Describe Your Image</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          required
          className="w-full p-3 text-sm border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Describe what you want to see in the image..."
        />

        {/* Style Picker */}
        <label className="text-sm font-medium text-gray-600 mt-6 mb-2">Style</label>
        <div className="flex flex-wrap gap-3">
          {imageStyle.map((style) => (
            <span
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`text-xs px-4 py-1 rounded-full cursor-pointer transition border ${selectedStyle === style
                  ? 'bg-green-100 text-green-700 border-green-300 font-medium'
                  : 'text-gray-500 border-gray-300 hover:bg-gray-100'
                }`}
            >
              {style}
            </span>
          ))}
        </div>

        {/* Toggle */}
        <div className="flex items-center gap-3 mt-6">
          <label className="relative inline-block w-10 h-5">
            <input
              type="checkbox"
              checked={publish}
              onChange={(e) => setPublish(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-full h-full bg-gray-300 rounded-full peer-checked:bg-green-500 transition" />
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-5" />
          </label>
          <p className="text-sm text-gray-600">Make this image public</p>
        </div>

        {/* Submit Button */}
        <button disabled={loading}
          type="submit"
          className="mt-6 py-2 px-4 flex items-center justify-center gap-2 bg-gradient-to-r from-[#00AD25] to-[#04FF50] text-white rounded-lg shadow hover:opacity-90 transition"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Image className="w-5 h-5" />
          }

          Generate Image
        </button>
      </form>

      {/* Result Section */}
      <div className="w-full lg:w-1/2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col min-h-[24rem]">
        <div className="flex items-center gap-3 mb-4">
          <Image className="w-5 h-5 text-[#00AD25]" />
          <h1 className="text-2xl font-semibold">Generated Image</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex flex-col justify-center items-center text-gray-400 text-sm text-center gap-4">
            <Image className="w-6 h-6" />
            <p>Enter a description and click "Generate image" to get started.</p>
          </div>
        ) : (
          <div className="mt-3 w-full overflow-x-auto">
            <img
              src={content}
              alt="Generated"
              className="max-w-full h-auto rounded"
            />
          </div>

        )}
      </div>
    </div>
  )
}

export default GenarateImages

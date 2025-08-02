import React, { useState } from 'react'
import { Hash, Sparkles } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL
const BlogTitles = () => {
  const blogCategories = [
    'General', 'Technology', 'Business', 'Health', 'Lifestyle',
    'Education', 'Travel', 'Food'
  ]

  const [selectedCategory, setSelectedCategory] = useState('General')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt = `Generate a blog title for the keyword ${input} in the category ${selectedCategory}`

      const { data } = await axios.post('/api/ai/generate-blog-title', { prompt }, {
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
    <div className="h-[calc(100vh-64px)] bg-gray-50 p-6 flex flex-col lg:flex-row gap-6 text-slate-700 overflow-y-auto">

      {/* Left Column: Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-[#8E37EB]" />
          <h1 className="text-2xl font-semibold">AI Title Generator</h1>
        </div>

        {/* Input */}
        <label className="text-sm font-medium text-gray-600 mt-2 mb-1">Keyword</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. The future of artificial intelligence..."
          required
          className="w-full p-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        {/* Category Picker */}
        <label className="text-sm font-medium text-gray-600 mt-6 mb-2">Category</label>
        <div className="flex flex-wrap gap-3">
          {blogCategories.map((item) => (
            <span
              key={item}
              onClick={() => setSelectedCategory(item)}
              className={`text-xs px-4 py-1 rounded-full cursor-pointer border transition ${selectedCategory === item
                ? 'bg-purple-100 text-purple-700 border-purple-300 font-medium'
                : 'text-gray-500 border-gray-300 hover:bg-gray-100'
                }`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Submit Button */}
        <button disabled={loading}
          type="submit"
          className="w-full mt-6 py-2 px-4 flex items-center justify-center gap-2 bg-gradient-to-r from-[#C341F6] to-[#8E37EB] text-white rounded-lg shadow hover:opacity-90 transition"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Hash className="w-5 h-5" />
          }

          Generate Title
        </button>
      </form>

      {/* Right Column: Output */}
      <div className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col min-h-[24rem]">
        <div className="flex items-center gap-3 mb-4">
          <Hash className="w-5 h-5 text-[#8E37EB]" />
          <h1 className="text-2xl font-semibold">Generated Titles</h1>
        </div>
        {
          !content ? (
            /* Output Placeholder */
            <div className="flex-1 flex flex-col justify-center items-center text-gray-400 text-sm text-center gap-4">
              <Hash className="w-6 h-6" />
              <p>Enter a keyword and click "Generate Title" to get started.</p>
            </div>
          ) : (
            <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-600'>
              <div className='reset-tw'>
                <Markdown>
                  {content}
                </Markdown>
              </div>
            </div>
          )
        }


      </div>
    </div>
  )
}

export default BlogTitles; 

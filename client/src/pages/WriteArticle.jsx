import React, { useState } from 'react'
import { Edit, Sparkles } from 'lucide-react'
import axios from 'axios'
import {useAuth} from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const WriteArticle = () => {
  const articleLength = [
    { length: 800, text: 'Short (500–800 words)' },
    { length: 1200, text: 'Medium (800–1200 words)' },
    { length: 1600, text: 'Long (1200+ words)' },
  ]

  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const {getToken} = useAuth()


  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt = `Write an article about ${input} in ${selectedLength.text}}`

      const {data} = await axios.post('/api/ai/generate-article',{prompt,length:selectedLength.length},{
        headers:{Authorization:`Bearer ${await getToken()}`}
      })
      if (data.success) {
        setContent(data.content)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  return (
    <div className="h-[calc(100vh-64px)] bg-gray-50 p-6 flex flex-col lg:flex-row gap-6 text-slate-700 overflow-y-auto">

      {/* Left: Configuration Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-[#4A7AFF]" />
          <h1 className="text-2xl font-semibold">Article Configuration</h1>
        </div>

        {/* Topic Input */}
        <label className="text-sm font-medium mt-2 mb-1">Article Topic</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. The future of artificial intelligence..."
          required
          className="w-full p-3 border border-gray-300 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Article Length Picker */}
        <label className="text-sm font-medium mt-6 mb-2">Article Length</label>
        <div className="flex flex-wrap gap-3">
          {articleLength.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedLength(item)}
              className={`text-xs px-4 py-1 rounded-full cursor-pointer border transition ${
                selectedLength.text === item.text
                  ? 'bg-blue-100 text-blue-700 border-blue-300 font-medium'
                  : 'text-gray-500 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {item.text}
            </span>
          ))}
        </div>

        <button disabled = {loading}
          type="submit"
          className="w-full mt-6 py-2 px-4 flex items-center justify-center gap-2 bg-gradient-to-r from-[#226BFF] to-[#65ADFF] text-white rounded-lg shadow hover:opacity-90 transition"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Edit className="w-5 h-5" />
          }
          
          Generate Article
        </button>
      </form>

      {/* Right: Generated Output */}
      <div className="w-full lg:w-1/2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col min-h-[24rem] max-h-[600px]">
        <div className="flex items-center gap-3 mb-4">
          <Edit className="w-5 h-5 text-[#4A7AFF]" />
          <h1 className="text-2xl font-semibold">Generated Article</h1>
        </div>
        {
          !content ? (
            <div className="flex-1 flex flex-col justify-center items-center text-gray-400 text-sm text-center gap-4">
          <Edit className="w-6 h-6" />
          <p>Enter a topic and click "Generate Article" to get started.</p>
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

export default WriteArticle

import { Eraser, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL
const RemoveBackground = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth()

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      
      const formData = new FormData()
      formData.append('image',input)

      const { data } = await axios.post('/api/ai/remove-background', formData, {
        headers: { Authorization: `Bearer ${await getToken()}`,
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
  };

  return (
    <div className="h-[calc(100vh-64px)] px-4 sm:px-8 py-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-6 text-slate-700 bg-[#f9fafb]">
      {/* Left column */}
      <form
        onSubmit={onSubmitHandler}
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col gap-4"
      >
        {/* Header */}
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#FF4938]" />
          <h1 className="text-xl font-semibold">Background Removal</h1>
        </div>

        <div>
          <p className="text-sm font-medium mt-4">Upload image</p>
          <input
            onChange={(e) => setInput(e.target.files[0])}
            type="file"
            accept="image/*"
            className="w-full mt-2 p-2 px-3 text-sm rounded-md border border-gray-300 outline-none text-gray-600"
            required
          />
          <p className="text-xs text-gray-500 font-light mt-1">
            Supports JPG, PNG, and other image formats
          </p>
        </div>

        {/* Submit Button */}
        <button disabled={loading}
          type="submit"
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#F6AB41] to-[#FF4938] text-white px-4 py-2 mt-4 text-sm rounded-lg hover:opacity-90 transition-opacity duration-150"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> : <Eraser className="w-5 h-5" />
          }
          
          Remove Background
        </button>
      </form>

      {/* Right column */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col min-h-[24rem] max-h-[600px]">
  {/* Header */}
  <div className="flex items-center gap-3 mb-4">
    <Eraser className="w-5 h-5 text-[#FF4938]" />
    <h1 className="text-xl font-semibold">Processed Image</h1>
  </div>

  {!content ? (
    <div className="flex-1 flex flex-col justify-center items-center text-gray-400 text-sm gap-4 text-center">
      <Eraser className="w-6 h-6" />
      <p>Upload an image and click "Remove Background" to get started.</p>
    </div>
  ) : (
    <div className="flex-1 flex items-center justify-center overflow-hidden">
      <img
        src={content}
        alt="image"
        className="max-w-full max-h-full object-contain"
      />
    </div>
  )}
</div>

    </div>
  );
};

export default RemoveBackground;

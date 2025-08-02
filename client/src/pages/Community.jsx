import React, { useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { dummyPublishedCreationData } from '../assets/assets';
import { Heart } from 'lucide-react';
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(true)
  const { getToken } = useAuth()

  const fetchCreations = async () => {
    try {
      const { data } = await axios.get('/api/user/get-published-creations', {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
      if (data.success) {
        console.log(creations);

        setCreations(data.creations)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post('/api/user/toggle-like-creations', { id }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
      if (data.success) {
        toast.success(data.message)
        await fetchCreations()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  return !loading ? (
    <div className='flex-1 h-full flex flex-col gap-6 p-6 bg-gray-50'>
      <h1 className='text-2xl font-semibold text-gray-800'>Community Creations</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 overflow-y-auto pr-1 max-h-[80vh]'>
        {Array.isArray(creations) && creations.map((creation, index) => (
          <div
            key={index}
            className='relative group rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md bg-white transition-all duration-300'
          >
            <img
              src={creation.content}
              alt={`Creation ${index}`}
              className='w-full h-60 object-cover'
            />

            {/* Overlay on Hover */}
            <div className='absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white'>
              <p className='text-sm mb-2 line-clamp-2'>{creation.prompt}</p>
              <div className='flex justify-between items-center text-sm'>
                <div className='flex items-center gap-1'>
                  <Heart onClick={() => imageLikeToggle(creation.id)}
                    className={`w-5 h-5 cursor-pointer transition-transform duration-150 hover:scale-110 ${creation.likes?.includes(user.id)
                        ? 'fill-red-500 text-red-500'
                        : 'text-white'
                      }`}
                  />
                  <span>{creation.likes.length}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="flex justify-center items-center h-full">
      <div className="w-12 h-12 rounded-full animate-spin bg-gradient-to-tr from-purple-500 via-blue-500 to-green-400 p-[3px]">
        <div className="bg-white w-full h-full rounded-full"></div>
      </div>
    </div>

  )
};

export default Community;

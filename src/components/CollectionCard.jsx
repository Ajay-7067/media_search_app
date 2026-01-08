



import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

function CollectionCard({ item }) {
  const dispatch = useDispatch()

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id))
    dispatch(removeToast())
  }

  return (
    <div className="group w-[18rem] h-80 bg-white rounded-xl relative overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      
      
      <a href={item.url} target="_blank" rel="noreferrer">
        {item.type === 'photo' && (
          <img
            src={item.src}
            alt={item.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {item.type === 'video' && (
          <video
            src={item.src}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {item.type === 'gif' && (
          <img
            src={item.src}
            alt={item.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </a>

    
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300" />

      
      <div className="absolute bottom-0 w-full px-4 py-3 flex justify-between items-center
                      bg-white/90 backdrop-blur-md">
        <h2 className="text-sm font-semibold text-gray-900 truncate w-[70%]">
          {item.title}
        </h2>

        <button
          onClick={() => removeFromCollection(item)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-sm
                     font-medium rounded-md transition-all duration-200
                     active:scale-95"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CollectionCard



import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice';

function CollectionPage() {
    
  const collection = useSelector(state =>state.collection.items)

  const dispatch = useDispatch();

  const clearAll = ()=>{
    dispatch(clearCollection())
  }

  return (
    <div  className='overflow-auto px-10 py-6'>
      
        {
             collection.length>0? <div className='flex justify-between mb-6'>
              <h2 className='text-2xl font-medium'>
               Your Collection
          </h2>
        <button onClick={()=>{
           clearAll()
        }} className='bg-red-600 px-5 py-2 text-lg font-medium rounded active:scale-95 transition cursor-pointer'>Clear All</button>
      </div>: <h2 className='text-2xl font-medium'>
          No items in Collection
      </h2>}

      <div className='flex justify-start w-full flex-wrap gap-6'>
       {collection.map((item, index)=>{
        return <div key={index}>
          <CollectionCard item={item}/>
        </div>
       })}
       </div>
    </div>
  )
}

export default CollectionPage

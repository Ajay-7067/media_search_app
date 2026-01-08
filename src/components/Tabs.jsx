


import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveTabs } from '../redux/features/searchSlice';

function Tabs() {
  const tabs = ['photos', 'videos', 'gif'];

  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex gap-4 p-8 bg-gray-900 rounded-xl shadow-lg w-fit">
      {tabs.map((ele, index) => {
        const isActive = activeTab === ele;

        return (
          <button
            key={index}
            onClick={() => dispatch(setActiveTabs(ele))}
            className={`
              relative px-6 py-2 rounded-full uppercase text-sm font-semibold tracking-wide
              transition-all duration-300 ease-in-out
              ${
                isActive
                  ? 'bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
              }
              active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500
            `}
          >
            {ele}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;

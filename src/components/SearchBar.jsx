

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

function SearchBar() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText('');
  };

  return (
    <div className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-10">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent mb-3">
            Discover Amazing Content
          </h1>
          <p className="text-slate-400 text-lg">
            Search through millions of photos, videos, and GIFs
          </p>
        </div>

       
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="relative"
        >
          <div className="relative group">
            
            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
            
           
            <div className="relative flex items-center bg-slate-800 rounded-2xl border border-slate-700 group-hover:border-cyan-500/50 transition-all duration-300 overflow-hidden">
             
              <div className="pl-6 pr-3">
                <svg
                  className="w-6 h-6 text-slate-500 group-hover:text-cyan-400 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

            
              <input
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                }}
                className="flex-1 bg-transparent px-2 py-5 text-xl text-white placeholder-slate-500 outline-none"
                required
                type="text"
                placeholder="Search for photos, videos, GIFs..."
              />

              
              <button
                type="submit"
                className="m-2 px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-500 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-cyan-500/50 flex items-center space-x-2 group/btn"
              >
                <span>Search</span>
                <svg
                  className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>
            </div>
          </div>

          
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <span className="text-slate-500 text-sm">Try:</span>
            {['Nature', 'Technology', 'Animals', 'Space', 'Abstract'].map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setText(suggestion);
                  dispatch(setQuery(suggestion));
                  setText('');
                }}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 rounded-full text-sm border border-slate-700 hover:border-cyan-500/50 transition-all duration-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
}

export default SearchBar;
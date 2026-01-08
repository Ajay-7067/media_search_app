


import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos, fetchVideos, fetchGIF } from '../api/mediaApi';
import { setLoading, setError, setResults } from '../redux/features/searchSlice';
import React, { useEffect } from 'react';
import Resultcard from './Resultcard';

function ResultGrid() {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector((store) => store.search);

  useEffect(
    function () {
      if (!query) return;
      const getData = async () => {
        try {
          dispatch(setLoading(true));
          let data = [];

          if (activeTab == 'photos') {
            let response = await fetchPhotos(query);
            data = response.results.map((item) => ({
              id: item.id,
              type: 'photo',
              title: item.alt_description,
              thumbnail: item.urls.small,
              src: item.urls.full,
              url: item.links.html,
            }));
          }
          if (activeTab == 'videos') {
            let response = await fetchVideos(query);
            data = response.videos.map((item) => ({
              id: item.id,
              type: 'video',
              title: item.user.name || 'video',
              thumbnail: item.image,
              src: item.video_files[0].link,
              url: item.url,
            }));
          }
          if (activeTab == 'gif') {
            let response = await fetchGIF(query);
            data = response.results.map((item) => ({
              id: item.id,
              type: 'gif',
              title: item.title || 'gif',
              thumbnail: item.media_formats.tinygif.url,
              src: item.media_formats.gif.url,
              url: item.url,
            }));
          }

          dispatch(setResults(data));
        } catch (error) {
          dispatch(setError(error.message || 'Something went wrong!'));
        }
      };

      getData();
    },
    [query, activeTab, dispatch]
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center w-full min-h-[60vh] px-10">
        <div className="flex flex-col items-center space-y-6">
         
          <div className="relative">
            <div className="w-20 h-20 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-blue-500 rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
          </div>
          
        
          <div className="text-center">
            <h2 className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              Searching {activeTab}...
            </h2>
            <p className="text-slate-400 text-sm">Please wait while we fetch amazing content</p>
          </div>

          
          <div className="flex gap-6 mt-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-[18rem] h-80 bg-slate-800 rounded-2xl animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-slate-700/50 to-transparent animate-shimmer"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="flex justify-center items-center w-full min-h-[60vh] px-10">
        <div className="max-w-md w-full bg-slate-900 rounded-2xl border border-red-500/30 p-8 text-center shadow-2xl">
          
          <div className="mx-auto w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>

       
          <h2 className="text-2xl font-bold text-white mb-3">Oops! Something went wrong</h2>
          <p className="text-slate-400 mb-6">{error}</p>

          
          <button
            onClick={() => window.location.reload()}
            className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 shadow-lg hover:shadow-cyan-500/50 flex items-center space-x-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

 
  if (!results || results.length === 0) {
    return (
      <div className="flex justify-center items-center w-full min-h-[60vh] px-10">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">No results found</h2>
          <p className="text-slate-400">Try searching for something else</p>
        </div>
      </div>
    );
  }


  return (
    <div className="w-full px-10 py-8">
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">
            Search Results
          </h2>
          <p className="text-slate-400 text-sm">
            Found {results.length} {activeTab} for "{query}"
          </p>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {results.map((item, index) => (
          <div
            key={item.id || index}
            className="animate-fadeIn"
            style={{
              animationDelay: `${index * 50}ms`,
              animationFillMode: 'backwards'
            }}
          >
            <Resultcard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultGrid;
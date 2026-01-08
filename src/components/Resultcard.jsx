


import { useDispatch } from "react-redux";
import { addCollection } from "../redux/features/collectionSlice";
import { addedToast } from "../redux/features/collectionSlice";

function Resultcard({ item }) {
  const dispatch = useDispatch();

  const addToCollection = () => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };

  return (
    <div className="w-[18rem] h-80 bg-slate-900 rounded-2xl relative overflow-hidden group shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 border border-slate-800 hover:border-cyan-500/50">
      <a href={item.url} target="_blank" rel="noopener noreferrer">
      
        <div className="relative h-full w-full overflow-hidden">
          {item.type === "photo" && (
            <img
              src={item.src}
              alt={item.title}
              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}

          {item.type === "video" && (
            <video
              src={item.src}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}

          {item.type === "gif" && (
            <img
              src={item.src}
              alt={item.title}
              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}

     
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">
            {item.type === "photo" && (
              <span className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
                <span>Photo</span>
              </span>
            )}
            {item.type === "video" && (
              <span className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
                <span>Video</span>
              </span>
            )}
            {item.type === "gif" && (
              <span className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zm1-4V5h-1v2h1zM5 5v2H4V5h1zm0 4H4v2h1V9zm-1 4h1v2H4v-2z" clipRule="evenodd" />
                </svg>
                <span>GIF</span>
              </span>
            )}
          </div>
        </div>
      </a>

      <div className="absolute bottom-0 w-full bg-linear-to-t from-slate-900 via-slate-900/95 to-transparent backdrop-blur-md px-4 py-3 flex justify-between items-center border-t border-slate-700/50">
        <h2 className="text-sm text-white font-semibold truncate pr-2 flex-1">
          {item.title}
        </h2>
        <button
          onClick={() => {
            addToCollection(item);
          }}
          className="relative bg-linear-to-r from-cyan-500 to-blue-600 text-white px-4 font-semibold py-1.5 rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all duration-200 shadow-lg hover:shadow-cyan-500/50 flex items-center space-x-1 group/btn"
        >
          <svg
            className="w-4 h-4 group-hover/btn:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
          <span>Save</span>
        </button>
      </div>
    </div>
  );
}

export default Resultcard;
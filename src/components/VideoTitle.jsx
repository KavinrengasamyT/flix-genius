const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute top-[25%] left-10 z-10 text-white max-w-[50%] space-y-6 p-6 rounded-lg bg-gradient-to-r from-black/70 to-transparent animate-fadeIn">
      <h1 className="text-6xl font-extrabold drop-shadow-2xl leading-tight">
        {title}
      </h1>
      <p className="text-xl font-light drop-shadow-lg leading-relaxed">
        {overview}
      </p>
      <div className="space-x-4 mt-4">
        <button className="bg-white bg-opacity-70 text-black px-6 py-2 text-lg font-semibold rounded hover:bg-red-600 hover:text-white hover:scale-105 hover:shadow-md transition-all duration-300 ease-in-out">
          ▶️ Play
        </button>
        <button className="bg-gray-700 bg-opacity-70 text-white px-6 py-2 text-lg font-semibold rounded hover:bg-red-600 hover:text-white hover:scale-105 hover:shadow-md transition-all duration-300 ease-in-out">
          ℹ️ More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;

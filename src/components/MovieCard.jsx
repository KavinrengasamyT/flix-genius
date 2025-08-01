const MovieCard = ({ post }) => {
  if (!post) return null;

  return (
    <div className="min-w-[200px] w-[200px] h-[260px] transition-transform duration-300 hover:scale-105 cursor-pointer">
      <img
        src={`https://image.tmdb.org/t/p/w500${post}`}
        alt="movie"
        className="w-full h-full object-cover rounded-md shadow-md"
      />
    </div>
  );
};

export default MovieCard;

const PostCard = ({ post, onLike, onBookmark }) => {
  console.log(post);
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 mb-5">
      <h2 className="text-xl font-bold">
        {post.name}
      </h2>

      <p className="text-sm text-gray-500 dark:text-gray-300">
        {post.role}
      </p>

      <p className="mt-4">
        {post.content}
      </p>

      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg" onClick={() => onLike(post.id)}>
        ❤️ {post.likes}
      </button>
      <button
  onClick={() => onBookmark(post.id)}
  className={`mt-4 ml-3 px-4 py-2 rounded-lg text-white transition-all duration-300 ${
    post.bookmarked
      ? "bg-green-600 hover:bg-green-700"
      : "bg-gray-700 hover:bg-gray-800"
  }`}
>
  {post.bookmarked
    ? "✅ Bookmarked"
    : "🔖 Bookmark"}
</button>
    </div>
  );
};

export default PostCard;
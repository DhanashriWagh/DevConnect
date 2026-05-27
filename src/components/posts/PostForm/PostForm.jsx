import { useState } from "react";

const PostForm = ({onAddPost}) => {
const [content, setContent] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    const newPost = {
      id: Date.now(),
      name: "Dhanashri Wagh",
      role: "Frontend Developer",
      content,
      likes: 0,
      bookmarked: false,
    };
    onAddPost(newPost);
    setContent("");
}
  return (
      <form onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md mb-6">
     <textarea
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="w-full p-3 rounded-lg border dark:bg-gray-900"
        rows="4"
      />

      <button
        type="submit"
        className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg"
      >
        Publish Post
      </button>
    </form>
  )
}

export default PostForm

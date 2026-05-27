import { useEffect, useState } from "react";
import SearchBar from "../components/common/SearchBar/SearchBar";
import MainLayout from "../layouts/MainLayout";
import PostCard from "../components/posts/PostCard/PostCard";
import PostForm from "../components/posts/PostForm/PostForm";
import { getPosts } from "../services/postService";

const Home = () => {
  const [posts, setPosts] = useState(() => {
      // Try to load posts from localStorage
      const savedPosts = localStorage.getItem("devconnect_posts");
      return savedPosts ? JSON.parse(savedPosts) : [];
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
      const fetchPosts = async () => {
         try {
          const savedPosts = localStorage.getItem("devconnect_posts");
          if (savedPosts) {
            setPosts(JSON.parse(savedPosts));

          } else {
            const data = await getPosts();
            setPosts(data);
            localStorage.setItem(
            "devconnect_posts",
            JSON.stringify(data)
          );
          }
         } catch (error){
          console.log(error);
         } finally{
          setLoading(false)
         }
      }
        fetchPosts();
  }, []);

  const handleLikes = (id) => {
    const updatedPosts = posts.map((post) => 
      post.id === id ? {...post, likes: post.likes + 1} : post);
      setPosts(updatedPosts);
      // Save updated posts to localStorage

      localStorage.setItem(
      "devconnect_posts",
      JSON.stringify(updatedPosts)
    );
  }

 const handleBookmark = (id) => {
  const updatedPosts = posts.map((post) => 
     post.id === id ? {...post, bookmarked: !post.bookmarked } : post
  );
  setPosts(updatedPosts);
  // Save updated posts to localStorage

  localStorage.setItem(
    "devconnect_posts",
    JSON.stringify(updatedPosts)
  );
 };

 //search filter 
 const filteredPosts = posts.filter(
  (post) =>
    post.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    post.role
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    post.content
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
);
 
//Add Post
const handleAddPost = (newPost) => {
  const updatedPosts = [
    newPost,
    ...posts,
  ];
  setPosts(updatedPosts);
  localStorage.setItem(
    "devconnect_posts",
    JSON.stringify(updatedPosts)
  );
}
  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Developer Feed
      </h1>
      <SearchBar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    />
    <PostForm onAddPost={handleAddPost} />

      {loading ? (
        <h2>Loading posts...</h2>
      ) : (
        filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLikes}
            onBookmark={handleBookmark}
            onPost={handleAddPost}
          />
        ))
      )}
    </MainLayout>
  );
};

export default Home;
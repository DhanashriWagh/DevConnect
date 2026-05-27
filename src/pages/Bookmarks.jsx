import { useEffect, useState } from "react";

import MainLayout from "../layouts/MainLayout";
import PostCard from "../components/posts/PostCard/PostCard";

const Bookmarks = () => {
  const [bookmarkedPosts, setBookmarkedPosts] =
    useState([]);

  useEffect(() => {
    const postsData = JSON.parse(
      localStorage.getItem("devconnect_posts")
    ) || [];

    const filteredPosts = postsData.filter(
      (post) => post.bookmarked
    );

    setBookmarkedPosts(filteredPosts);
  }, []);

  // REMOVE bookmark directly from this page
  const handleBookmark = (id) => {
    const postsData = JSON.parse(
      localStorage.getItem("devconnect_posts")
    ) || [];

    const updatedPosts = postsData.map((post) =>
      post.id === id
        ? {
            ...post,
            bookmarked: false,
          }
        : post
    );

    // Update localStorage
    localStorage.setItem(
      "devconnect_posts",
      JSON.stringify(updatedPosts)
    );

    // Update UI immediately
    const filteredPosts = updatedPosts.filter(
      (post) => post.bookmarked
    );

    setBookmarkedPosts(filteredPosts);
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        Bookmarks
      </h1>

      {bookmarkedPosts.length === 0 ? (
        <p>No bookmarked posts yet.</p>
      ) : (
        bookmarkedPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={() => {}}
            onBookmark={handleBookmark}
          />
        ))
      )}
    </MainLayout>
  );
};

export default Bookmarks;
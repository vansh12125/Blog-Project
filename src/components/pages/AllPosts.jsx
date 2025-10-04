import React, { useState, useEffect } from "react";
import { Container, Postcard } from "../index";
import appWriterService from "../../appwriter/appwriter_configs";

const AllPosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appWriterService.getAllPost().then((post) => {
      if (post) {
        setPosts(post.documents);
      }
    });
  }, []);

  return (
    <div className="w-full py-12 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <Container>
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          📚 All Posts
        </h1>

        {posts.length === 0 ? (
          <p className="text-center text-gray-500 text-lg animate-pulse">
            No posts available
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => (
              <Postcard
                key={post.$id}
                {...post}
              />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
};

export default AllPosts;


import React, { useEffect, useState } from "react";
import appWriterService from "../../appwriter/appwriter_configs";
import { Container, Postcard } from "../index";
import authService from "../../appwriter/auth"

function Home() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    authService.getCurrentUser()
      .then((u) => setUser(u))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));


    appWriterService.getAllPost().then((res) => {
      if (res) {
        setPosts(res.documents);
      }
    });
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">Loading...</div>
    );
  }

  
  if (!user) {
    return (
      <div className="w-full py-12 mt-6 text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg shadow-inner">
        <Container>
          <div className="flex flex-col items-center justify-center space-y-4">
            <h1 className="text-3xl font-bold text-gray-800">
              Login to read posts
            </h1>
            <p className="text-gray-500 text-base">
              You need to be signed in to view the latest content.
            </p>
          </div>
        </Container>
      </div>
    );
  }

  
  if (posts.length === 0) {
    return (
      <div className="w-full py-12 mt-6 text-center">
        <Container>
          <h2 className="text-xl font-semibold text-gray-600">
            No posts available yet.
          </h2>
        </Container>
      </div>
    );
  }

  
  return (
    <div className="w-full py-10 bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen">
      <Container>
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Latest Posts
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((post) => (
            <Postcard key={post.$id} {...post} />
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;


import React, { useEffect, useState } from "react";
import { Container, PostForm } from "../index";
import appWriterService from "../../appwriter/appwriter_configs";
import { useNavigate, useParams } from "react-router";

const EditPost = () => {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (slug) {
      appWriterService.getPost(slug).then((post) => {
        if (post) {
          setPost(post);
        }
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  return post ? (
    <div className="py-12 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <Container>
        <div className="bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            ✏️ Edit Post
          </h1>
          <PostForm post={post} />
        </div>
      </Container>
    </div>
  ) : (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-gray-500 text-lg animate-pulse">Loading post...</p>
    </div>
  );
};

export default EditPost;


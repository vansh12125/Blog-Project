import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../../appwriter/appwriter_configs";
import { Button, Container } from "../index";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        if (post.image) {
          appwriteService.deleteFile(post.image);
        }
        navigate("/");
      }
    });
  };

  return post ? (
    <div className="py-10 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <Container>
       
        {isAuthor && (
          <div className="flex justify-end mb-6 space-x-3">
            <Link to={`/edit-post/${post.$id}`}>
              <Button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow">
                Edit
              </Button>
            </Link>
            <Button
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
              onClick={deletePost}
            >
              Delete
            </Button>
          </div>
        )}

       
        <div className="w-full mb-6 text-center">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
            {post.title}
          </h1>
        </div>

 
        <div className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-p:text-gray-600 prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline">
          {parse(post.content)}
        </div>
      </Container>
    </div>
  ) : null;
}

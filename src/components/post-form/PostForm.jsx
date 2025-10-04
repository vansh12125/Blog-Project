import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE } from "../index";
import appWriterService from "../../appwriter/appwriter_configs";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const PostForm = ({ post }) => {
  const { register, handleSubmit, watch, setValue, getValues, control } =
    useForm({
      defaultValues: {
        title: post ? post.title : "",
        slug: post ? post.slug : "",
        content: post ? post.content : "",
        status: post ? post.status : "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const authStatus = useSelector((state) => state.auth.status); 

  
  console.log('PostForm - userData:', userData);
  console.log('PostForm - authStatus:', authStatus);

  const submit = async (data) => {
    try {
      if (post) {
        
        let file = null;
        if (data.image?.[0]) {
          file = await appWriterService.uploadFile(data.image[0]);
          if (file) {
            await appWriterService.deleteFile(post.image);
          }
        }

        const updatedData = {
          ...data,
          image: file ? file.$id : post.image,
        };

        const dbPost = await appWriterService.updatePost(post.$id, updatedData);
        console.log('Update response:', dbPost);

        if (!dbPost || !dbPost.$id) {
          throw new Error('Update failed: No post ID returned from server');
        }

        navigate(`/post/${dbPost.$id}`);
      } else {
        
        console.log('Create attempt - userData.$id:', userData?.$id); 
        if (!authStatus || !userData?.$id) {
          alert('Session expired. Please log in again.');
          navigate('/login'); 
          return;
        }

        let imageId = null;
        if (data.image?.[0]) {
          const file = await appWriterService.uploadFile(data.image[0]);
          if (file?.$id) {
            imageId = file.$id;
          } else {
            console.warn('Image upload succeeded but no ID returned; creating without image');
          }
        }

        const createData = {
          ...data,
          userId: userData.$id,
          image: imageId,
        };

        const dbPost = await appWriterService.createPost(createData);
        console.log('Create response:', dbPost);

        if (!dbPost || !dbPost.$id) {
          throw new Error('Creation failed: No post ID returned from server');
        }

        navigate(`/post/${dbPost.$id}`);
      }
    } catch (error) {
      console.error('Post submission error:', error);
      alert(`Failed to ${post ? 'update' : 'create'} post: ${error.message}`);
    }
  };

  const slugCreate = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
    }
    return "";
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugCreate(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugCreate, setValue]);

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="flex flex-wrap gap-6 bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
    >
      <div className="w-2/3 px-2">
        <Input
          label="Title:"
          placeholder="Enter post title"
          className="mb-5 border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug:"
          placeholder="Auto-generated slug"
          className="mb-5 border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200"
          {...register("slug", { required: true })}
          onInput={(e) =>
            setValue("slug", slugCreate(e.currentTarget.value), {
              shouldValidate: true,
            })
          }
        />
        <RTE
          label="Content:"
          name="content"
          control={control}
          defaultValue={getValues("content")}
          className="mb-5 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div className="w-1/3 px-2 flex flex-col">
        <Input
          label="Featured Image:"
          type="file"
          className="mb-5"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="w-full mb-5">
            <img
              src={appWriterService.getFilePreview(post.image)}
              alt={post.title}
              className="rounded-lg border border-gray-200 shadow-sm"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-5 border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-green-500 hover:bg-green-600" : "bg-indigo-500 hover:bg-indigo-600"}
          className="w-full py-3 text-white font-semibold rounded-lg shadow-md transition-all duration-200"
          onSubmit={handleSubmit(submit)}
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
};

export default PostForm;
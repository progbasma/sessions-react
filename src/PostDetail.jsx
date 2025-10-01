import React  from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'

const PostDetail = () => {
    const params = useParams();
    const [post, setPost] = useState({});
    useEffect(() => {
      axios
        .get(`http://localhost:3000/posts/${params.id}`)
        .then((res) => {
          setPost(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    })
  return (
    <>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    
    </>
  )
}

export default PostDetail
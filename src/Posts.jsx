import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { NavLink } from 'react-router'
import axios from 'axios'

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    axios.get(
      "http://localhost:3000/posts"
    ).then((res)=>{
      setPosts(res.data);
      setLoading(false);
    }).catch((err)=>{
      console.log(err);
      setLoading(false);

    });
  },[]);
  return (
    <>
     <h1>Posts</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <NavLink to={`/posts/${post.id}`}><h2>{post.title}</h2></NavLink>
              
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    
    </>
  )
}

export default Posts
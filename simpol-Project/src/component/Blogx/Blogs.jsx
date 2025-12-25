
// import { useState } from 'react';
import React, { useEffect, useState } from 'react';
import Blog from '../Blog/blog';
 
const Blogs = () => {
 const [blogs, setBlogs] = useState([])
    useEffect(() =>{
        fetch('blogs.json')
        .then(res =>res.json())
        .then(data=>setBlogs(data))
    }, [])
    // console.log(blogs);
    return (
        <div>
           <h1 className='text-3xl font-bold'>blogs length : {blogs.length}</h1>
<div className="all-blogs">
  {
    blogs.map(blog => <Blog key={blog.id} blog={blog} />)
  }
</div>

        </div>
    );
};

export default Blogs;
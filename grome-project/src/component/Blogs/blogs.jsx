

import React, {  useEffect, useState } from 'react';
import Blog from './blog/Blog';

const Blogs = ({handelBlogs , handelItem , handelTime}) => {
    const [blogs, setBlogs] = useState([])
    useEffect(()=>{
    fetch('blogs.json')
    .then(res => res.json())
    .then(data =>setBlogs(data))
    },[])
    return (
        <div>
            <h1>Blogs Length {blogs.length}</h1>
         <div className='grid lg:grid-cols-2 gap-4 justify-center justify-items-center'>
             {
            blogs.map(blogs=><Blog key={blogs.id}
                handelTime = {handelTime} 
                handelBlogs={handelBlogs}
                handelItem = {handelItem}
                blogs ={blogs}></Blog>)
            }
         </div>
             
        </div>
    );
};

export default Blogs;
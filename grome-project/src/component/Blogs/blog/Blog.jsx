
import React from 'react';
import { FaBookmark } from "react-icons/fa6";
const Blog = ({blogs , handelBlogs ,handelItem ,handelTime}) => {
    
    
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img style={{
        height : '300px',
        width : '700px'
    }}
      src={blogs.cover}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{blogs.title}</h2>
    <div className='author_img flex items-center justify-around'>
        <h1 className='text-base-700'>{blogs.author}</h1>
            <img className='h-10' src={blogs.author_img} alt="" />
    </div>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className='flex  justify-between p-10 text-2xl'>
        {
        blogs.hashtags.map((tag)=><h1 key={tag}>{tag}</h1>)
       }
    </div>
    <div className="card-actions flex justify-between items-center">
        

      <button onClick={()=>handelTime(blogs.reading_time , blogs.id)} className="btn btn-primary">mark as read</button>
      <button onClick={()=>handelBlogs(blogs)}> <FaBookmark   size={30} /></button>
       <button onClick={()=>handelItem(blogs)} className='flex items-center'> title <FaBookmark   size={30} /></button>
     
    </div>
  </div>
</div>
        </div>
    );
};

export default Blog;
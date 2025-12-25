import React, { Suspense, useState } from 'react'
import './App.css'
import Blogs from './component/Blogs/blogs'
import Navbar from './component/Blogs/Na/Navbar'
import Hashtags from './component/Blogs/Hashtags'
// import { HiH1 } from 'react-icons/hi2'

function App() {

 

const [blog, setBlogs] = useState([])
const [titleBlogs , setTitle] = useState([])

const [redingTime , setReadingTime] = useState(0)

//  const [hashtags, setHashtags] = useState([])
// const handelHashtags = (tags) => {
//          const newHashtags = ([...hashtags, tags])       
//    setHashtags(newHashtags)
  
// }
const handelItem = (title) =>{
  setTitle([...titleBlogs, title])
}

const handelTime = (time,id)=>{
  const newTime = redingTime + time
  setReadingTime(newTime)
  handelMark(id)
}
const handelMark = (id) =>{
const marksRad = titleBlogs.filter((mark)=>mark.id !== id)
setTitle(marksRad)
}

const handelBlogs = (items) =>{
 setBlogs([...blog, items])
}

  return (
    <>
   <Suspense fallback = {<h1>Lode api /.....</h1>}>
     <Navbar>
      
    </Navbar>

    
     
      <div className="div-container flex text-2xl text-center">
            <div className="left-container w-[70%] border-r-2">

              <Blogs handelBlogs = {handelBlogs}
              handelItem = {handelItem}
              handelTime= {handelTime}
              >
          
              </Blogs>

            </div>
            <div className="right-container w-[30%] border-l-0">
              <h1>reding Time : {redingTime}</h1>
              <h1>bookmark length : {titleBlogs.length}</h1>
                {
                  blog.map((item)=><p key={item.id}>{item.id}</p>)

                }
                
                {/* {
                  blog.hashtags.map((hash=><h1>{hash}</h1>))
                } */}

                {
                  titleBlogs.map((name)=> <h1 key={name.id}>{name.title} {name.time}</h1>)
                }
                
            </div>
            <div>
             
               {/* {
                 hashtags.map((tag)=><Hashtags
                key={tag.id}
                handelHashtags={handelHashtags}
                tag={tag}
                ></Hashtags>)
               } */}
           
            </div>
          </div>
   </Suspense>
    </>
  )
}

export default App

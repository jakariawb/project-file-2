
import { Suspense } from 'react';
import './App.css'
import Navbar from './component/Naber.jsx';
import Blogs from './component/Blogx/Blogs.jsx';
function App() {


  return (
    <>
     <div>
      <Suspense fallback = {<h1>lod random data.....</h1>}>
        <Navbar>

        </Navbar>
        
       
      </Suspense>

      <div className='divContainer flex text-center'>
        <div className='left-container w-[70%] '>
            <Blogs>

        </Blogs>
        </div>
        <div className='right-container text-center w-[30%]'>
            <h1>Reading Time : </h1>
            <h1>book mark red : </h1>
        </div>
      </div>
     </div>
    </>
  )
}

export default App


import { useState } from 'react'
import './App.css'
import DataLod from './assets/component/DataLod'
import { ToastContainer, toast } from 'react-toastify';
import Nave from './assets/component/nav/Nave';
import { IoMdClose } from "react-icons/io";
import { FiAlignJustify } from "react-icons/fi";



const navData = [
  { id: 1, name: "Home" },
  { id: 2, name: "About" },
  { id: 3, name: "Services" },
  { id: 4, name: "Blog" },
  { id: 5, name: "Contact" }
];

function App() {
  const [amount, setAmount] = useState(0)

  const rename = (price) => {
    setAmount(prev => prev + price)
    toast.success('Item added successfully')
  }

  const handelTost = () => {
    toast.success('success full your add many')
  }

  // const handelMony = ()=>{
  //   toast.success('add amount')
  // }

  const [code, setCode] = useState([])

  const handelCode = (codeNumber) => {
    const newArray = ([...code, codeNumber])
    setCode(newArray)
  }
 
  const handelRemove = (id) =>{
    const  newItem = (code.filter(item=>item.id !== id))
    setCode(newItem)
    }
  const handelRemoveTost = ()=>{
    toast.success('remove Done')
  }
  const [nevBtn , setNaveBtn] = useState(false)
  
  const naveLink =  navData.map(item=> <Nave key={item.id} item={item}></Nave>)
  return (
    <>
    <nav className='flex justify-between items-center m-8 bg-amber-500   text-3xl font-bold p-2 '>
      <div className='flex items-center'>
        <button className='btn md:block hidden' >login</button>
       
        <span className='flex justify-between relative' onClick={()=>setNaveBtn(!nevBtn)}>
        {
          
          nevBtn?<FiAlignJustify className='md:hidden m-3'/> : <IoMdClose className='m-3 md:hidden'/>
          
        }
   
     <ul className={`md:hidden absolute  bg-amber-100 p-2 ml-10 duration-1000 mt-10
      ${nevBtn ? 'left-0' : '-left-100'}`}>
       {
      naveLink 
      }
     </ul>
    
        </span>
      </div>
    <ul className='md:flex hidden'>
      {
      naveLink
    }
    </ul>
         <button className='btn'>signing</button>
    </nav>


      <div className='border-2 grid md:grid-cols-1 lg:grid-cols-2 justify-center gap-2 '>
        <div>
       

          <DataLod

              handelCode={handelCode} 
            handelTost={handelTost}
            rename={rename}
          >

          </DataLod>
        </div>

       
        <div className='div'>
          {
          code.length === 0?(
            <h1 className='mt-4 bg-amber-100'>no book mark added</h1>
          ):(
            code.map(itemCode=>(
              <div className='mark flex items-center gap-2' key={itemCode.id}><h1 className='text-2xl'>code : {itemCode.productCode}</h1>
              <button className='btn' onClick={() =>{
                 handelRemoveTost()
                handelRemove(itemCode.id)
              }}>Remove</button>
              </div>
            ))
          )
          }
           <h1>amount : {amount ? amount : 'no Add No Amount'}</h1>

        </div>

      </div>


 <ToastContainer
          position="top-right"
          autoClose={2000}
          backgroundColor="red"
        />


    </>
  )
}

export default App

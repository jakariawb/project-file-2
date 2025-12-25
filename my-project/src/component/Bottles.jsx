import { use, useEffect, useState } from 'react';
import SingleBottles from './singleBottles';
import { addItemLocalStorage, localStorage1 } from './localStorage';
import Cart from './cart/cart';

const Bottles = ({bottlesPromise}) => {
    
    const bottles = use (bottlesPromise)
   
      useEffect(()=>{
        const storedCartIds = localStorage1()
        
        // console.log(storedCartIds, bottles)
        for (const id of storedCartIds) {
            console.log(id);
            const visitedBottles = bottles.find(bottles =>bottles.id === id)
            if(visitedBottles){
                storedCartIds.push(visitedBottles)
            }
        }
        setVisited1(storedCartIds)
    },[bottles]) 

    const [visited , setVisited] = useState([])
const [visited1 , setVisited1] = useState([])
     
    const handelVisited =(bottles)=>{
        const newVisitor = [...visited , bottles]
        setVisited(newVisitor)
        // addItemLocalStorage(bottles.id)
        
    }
  const handelRemoveCard = id => {
    const remainingCord = visited1.filter(bottles => bottles.id !== id)
    setVisited1(remainingCord)
  }

    const handelVisited2=(bottles)=>{ 
        
        const newVisited2 = [...visited1 , bottles]
        
        setVisited1(newVisited2)
        addItemLocalStorage(bottles.id)
    }
    return ( 
    <div> 
        <h1>bottles Length: {bottles.length} </h1> 
        <h1>newVisitor :{visited.length}</h1>
         <h1>newVisitor :{visited1.length}</h1>
         <Cart 
         handelRemoveCard={handelRemoveCard}
         visited1 = {visited1}></Cart>

{
    bottles.map(bottles=> <SingleBottles
    // handelRemoveCard = {handelRemoveCard}
        handelVisited2 = {handelVisited2} 
    handelVisited = {handelVisited}
    bottles={bottles}></SingleBottles>)
}
    </div> 
    

    ); };
    
    export default Bottles;
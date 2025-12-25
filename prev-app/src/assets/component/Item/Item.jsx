
import React from 'react';

const Item = ({item ,rename ,handelCode ,handelTost}) => {
  
    
    return (
        <div className='border-2'>
            <h1 className='font-black text-3xl p-3 m-4 ' >price : {item.price}</h1>
            <button className='btn m-2' onClick={()=>
            
                rename(item.price)}
                handelTost={item.handelTost}                                                    
                
                >By Now</button>
                 <button className='btn' onClick={()=>{
                    handelTost()
                    handelCode(item)
                 }}>book Mark </button>  
        </div>
    );
};

export default Item;
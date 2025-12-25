




import React, { useEffect, useState } from 'react';
import Item from './Item/Item';

const DataLod = ({rename, handelTost , handelCode}) => {
const [item , setItem] = useState([])
    useEffect(()=>{
        fetch('app.json')
        .then(res=>res.json())
        .then(data=>setItem(data))
    } , [])
    
    return (

        <div>
            <h1 style={{
                textAlign:'center'
            }}>item : {item.length}</h1>
           {
            item.map((item=><Item key={item.id}
                handelCode={handelCode}
                handelTost={handelTost}
            rename={rename}
            item={item}
            ></Item>))
           }
           
        </div>
    );
};

export default DataLod;


// import React, { use } from 'react';
// import { FiAlignJustify } from "react-icons/fi";
const Nave = ({item}) => {
    console.log(item)
    
    return (
        <div>
            <div className="">
                 <ul  className="NaveStyle flex md:hidden hover:bg-amber-200 hover:m-2 text-2xl">
                <li className="p-2 ">{item.name}</li> 
            </ul>
            </div>
        </div>
    );
};

export default Nave;
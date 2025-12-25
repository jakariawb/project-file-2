import {  useState } from "react";
// import { addItemLocalStorage } from "./localStorage";



const SingleBottles = ({bottles , handelVisited , handelVisited2} ) => {
    const [visited , setVisited] = useState(false)
    const btnHandel = () =>{
        setVisited(!visited)
        handelVisited()
        // addItemLocalStorage(bottles.id)
    }

    return (
        <div style={{
            border : '2px solid',
            padding: '20px',
            margin: '30px'

        }}>
            <h1>name : {bottles.name}</h1>
            <h2>capacity : {bottles.capacity}</h2>
            <h3>color : {bottles.color}</h3>
            {/* <img src={image} alt="" /> <br/> */}
            <button onClick={btnHandel}>
                {visited?'visited' : 'Not visited'}
            </button>
            <button  onClick ={() =>handelVisited2(bottles)}>visited 2</button>
        </div>
    );
};

export default SingleBottles
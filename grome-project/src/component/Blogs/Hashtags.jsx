
// import React, { use } from 'react';

const Hashtags = ({handelHashtags}) => {
     console.log(handelHashtags.tag)
    return (
        <div>
             
            <button className='btn' onClick={handelHashtags}>Hashtags</button>
           
        </div>
    );
};

export default Hashtags;
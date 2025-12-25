
import React from 'react';

const Cart = ({visited1 , handelRemoveCard}) => {
    return (
        <div>
          {
              visited1.map(bottles  => <div key={bottles.id}>
                    <h2>{bottles.name}</h2>
                    <h2>{bottles.color}</h2>

                    <button onClick={()=>handelRemoveCard(bottles.id)}>Remove</button>
              </div>)
          }
        </div>
    );
};

export default Cart;
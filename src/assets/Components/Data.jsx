import React from 'react';

const Data = ({ data }) => {
    // console.log(data.image);
    const {
      rating: { rate,count },
    } = data

  return (
    <div className="ima">
      <img className="width_1" src={data.image} alt="" />
      <h1 className="">{data.title}</h1>
      <p className="">{data.description}</p>
      <h3>price: {data.price} taka</h3>

      <div className='store_2'>
              <span className="store">store: {count}</span>
              <span className="store">view details</span>

        <span className="store">rating:{rate}</span>
          </div>
          <button className='card'>Add to Cart</button>
    </div>
  )
}

export default Data;
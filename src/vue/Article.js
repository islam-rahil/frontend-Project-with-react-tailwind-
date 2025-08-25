import React from 'react';
import useSize from '../hooks/useSize';

export default function Article({ name, prix, img }) {
  
const quant=useSize(0)
  return (
    <div className='flex flex-col justify-center items-center gap-4 w-96 bg-slate-400 p-9 m-2'>
      <img src={img} alt={name} className='w-96 h-auto' />
      <p>{name}</p>
      <p>{quant.i}</p>
      <p>{prix}</p>

      <button onClick={quant.addput}>Plus</button>
      <button onClick={quant.delput}>Moin</button>
      
    </div>
  );
}
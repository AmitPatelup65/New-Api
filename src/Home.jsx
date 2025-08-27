import axios from 'axios'
import React, { useEffect, useState } from 'react'

function App() {
  const [data, setdata] = useState([])
  const getdata=async ()=>{
      const api=await axios.get('https://api.escuelajs.co/api/v1/products')
      setdata(api.data)
      console.log(api.data)
  }
  useEffect(()=>{
    getdata()
  },[])
  return (
    <div className='flex flex-wrap '>
     {data.map(function(item,idx){
       return <div className='bg-gray-100 items-center ml-5 mb-5 rounded h-[200px] w-[190px] flex] justify-center hover:scale-105 duration-500 '
        key={idx}>
       <img className='h-25 w-30 rounded-lg ml-8' src={item.category.image} alt="" />
       <h1 className='ml-15 mt-4'>{item.category.name}</h1>
       <button className=' border-3 bg-blue-600 active:scale-90 ml-11 mt-5'>Add To Cart</button>
      </div>
     })}
    </div>
  )
}

export default App
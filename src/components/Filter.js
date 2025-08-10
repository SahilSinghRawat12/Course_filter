import React, { useState } from 'react'

export const Filter = (props) => {

   
  let filterData = props.filterData;
  let category = props.category;
  let setCategory = props.setCategory;




  function filterHandler(title)
  {
     setCategory(title);
  }


  return (
    <div className='w-11/12 max-w-max flex items-center justify-center flex-wrap gap-y-4 py-4 mx-auto space-x-4'>
         {
           filterData.map( (filter) => { 
              return (
              <button key={filter.id}
               onClick={()=> filterHandler(filter.title)}
               className={`text-lg py-1 px-2 rounded-md font-medium text-white bg-black hover:bg-blue-950 border-2 transition-all duration-300
              ${category === filter.title ?
                "bg-opacity-60 border-white" :
                "bg-opacity-40 border-transparent"}`}
                >
                {filter.title}
              </button>
              )
           })
         }

         
    </div>
  )
}

import React from 'react';
import {FcLike , FcLikePlaceholder} from "react-icons/fc";
import {toast} from 'react-toastify';

export const Card = (props) => {

  let alldata = props.alldata;
  let likedCourses = props.likedCourses;
  let setLikedCourses = props.setLikedCourses;

  function clickHandler()
  {
     //logic
     if(likedCourses.includes(alldata.id)) {
       //pehle se like hua pada hai
       
       setLikedCourses( (prev) => prev.filter( (cid) => cid !== alldata.id) );
       toast.warning("Like Removed")
     }

     else 
     {
         //pehle se liked nhi hai ye course
         //insert karna hai ye course liked courses me 

         if(likedCourses.length === 0)
         {
           setLikedCourses([alldata.id]);
         }

         else 
         {
           //non-empty pehle se 
           setLikedCourses( (prev) => [...prev , alldata.id] );
         }

         toast.success("Liked Successfully");

     }
    
  }

  return (
  <div className='w-[300px] bg-blue-950 rounded-md overflow-hidden text-white bg-opacity-80 '>
    <div className='relative'>
        <img src={alldata.image.url}/>

         <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px] grid place-items-center'>
            <button onClick={clickHandler}>
              {
                 likedCourses.includes(alldata.id) ?
                  (<FcLike fontSize="1.75rem" />) :
                 (<FcLikePlaceholder fontSize="1.75rem" />) 
                 
              }
            </button>
         </div>
     
    </div>
     
     <div className='p-4'>
        <p className='font-bold text-lg leading-6'>{alldata.title}</p>
        <p className='mt-2'>
          {
            alldata.description.length >100 ? 
            (alldata.description.substr(0,100)) + '....' :
            (alldata.description)
          }
          </p>
     </div>
  </div>  
  )
}

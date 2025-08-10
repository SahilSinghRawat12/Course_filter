import './App.css';
import { Navbar } from './components/Navbar';
import { Filter } from './components/Filter';
import { Cards } from './components/Cards';
import { Spinner } from './components/Spinner';
import { apiUrl , filterData } from './data';
import { Component, useEffect, useState } from 'react';
import {toast} from 'react-toastify';


function App() {

  const [courses , setCourses] = useState([]);
  const [loading , setLoading] = useState(true);
  const [category , setCategory] = useState(filterData[0].title);
  

    async function fetchData()
    {
       setLoading(true)  // jabtak data arha hai to setloading true hai mtlb loading screen dikhegi 
        try {
          const response = await fetch(apiUrl);
          const output = await response.json();
          // output ->

          setCourses(output.data);
        } 
        
        catch (error) {
            toast.error("Network me koi dikkat hai"); 
        }

        setLoading(false); // jaise hi data ajaega vaise hi loading false hojaegi
    }

    useEffect( () => {
           fetchData();
    }, [])


  return (
    <div className='min-h-screen flex flex-col bg-gray-700'>
        <div>
            <Navbar/>
        </div>

<div >
        <div>
            <Filter filterData={filterData} 
            category={category}
            setCategory={setCategory}
            />
        </div>

        <div className='w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h[50vh]'>
           {
              loading? (<Spinner/>) : (<Cards courses = {courses} category={category} />)
           }
        </div>
  </div>

    </div>
  );
}

export default App;

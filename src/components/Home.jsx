import React , {useEffect , useState} from 'react'
import { Button,  } from "flowbite-react";
import Form from './Form';
import EnquiryList from './EnquiryList';
import axios from 'axios';
const Home = () => {

let [userData,setuserList] = useState([]);

let getAllEnquiry = ()=>{
  axios.get('http://localhost:3000/api/enquirySys/list-user').then((res)=>{
    return res.data
  }).then((finalData)=>{
    if(finalData.status){
    setuserList(finalData.enquiryRes)

    }
  })
}

useEffect(()=>{
  getAllEnquiry()
},[])


  return (
    <div className='bg-slate-700 '>
      <h1 className='text-4xl h-[100%] font-bold text-center text-white px-6 mx-5 border-b-2 py-6'>User Enquiry</h1>
        <div className=' flex my-4 mx-5'>
            <div id='form' className='w-[30%] rounded-2xl bg-gray-800 py-4'>
                <h1 className='font-bold text-white text-center'>Enter User</h1>
                <Form  onDataSave={getAllEnquiry}/>
            </div>
            <div id='table' className='w-[70%]  px-4'>

<EnquiryList userList={userData}/>
            </div>

        </div>
    </div>
  )
}

export default Home

import React, { useState } from 'react'
import { Button, Checkbox, Label,Textarea, TextInput } from "flowbite-react";
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const Form = ({onDataSave}) => {

let [formData, setformData] = useState({
  name:"",
  email:"",
  phone:"",
  message:""
}) 



const onsubmit = (e) => {
      e.preventDefault();

axios.post('http://localhost:3000/api/enquirySys/insert-user',formData).then(()=>{
  alert("saved Successfully!!1");
onDataSave();
  setformData({
      name:"",
  email:"",
  phone:"",
  message:""
  })
})

 }


 let valueChange = (e)=>{
  let inputFeild = e.target.name
  let inputVlue = e.target.value

  let oldData = {...formData}
oldData[inputFeild]=inputVlue;
setformData(oldData);

 } 


  return (
    <div>
  <form className="flex   p-4 flex-col gap-4" onSubmit={onsubmit}>
        <div className="mb-2 block">
          <Label htmlFor="name">Your Name</Label>
          <TextInput name='name' value={formData.name} onChange={valueChange} type="text" placeholder="Enter Your Name" required />
        </div>
        <div className="mb-2 block">
          <Label htmlFor="email">Your Email</Label>
        <TextInput name='email' value={formData.email} onChange={valueChange} placeholder='example@gmail.com' type="text" required />
        </div>
         <div className="mb-2 block">
          <Label htmlFor="phone">Your Phone#</Label>
        <TextInput name='phone' value={formData.phone} onChange={valueChange}  type="text" required />
        </div>
         <div className="mb-2 block">
          <Label htmlFor="message">Your Message</Label>
        <Textarea name='message' value={formData.message} onChange={valueChange} type="text" required />
        </div>
    
      <Button type="submit">Save</Button>
    </form>
    </div>
 
  )
}

export default Form

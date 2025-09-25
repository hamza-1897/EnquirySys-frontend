import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";

const EnquiryList = ({userList}) => {



  return (
    <div className="overflow-x-auto">
       <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Sr# </TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Email</TableHeadCell>
            <TableHeadCell>Phone</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>

            <TableHeadCell>
              <span className="sr-only">Edit</span>
            </TableHeadCell>
            <TableHeadCell>
              <span className="sr-only">Delete</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>


        <TableBody className="divide-y">

          {
            userList.length >=1 ?
            userList.map((items,index)=>{
              return(
               <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {index+1}
            </TableCell>
            <TableCell>{items.name}</TableCell>
            <TableCell>{items.email}</TableCell>
            <TableCell>{items.phone}</TableCell>
            <TableCell>{items.message}</TableCell>

            <TableCell>
              <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                Edit
              </a>
            </TableCell>
            <TableCell>
              <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                Delete
              </a> 
            </TableCell>
         
          </TableRow>
              )
            })
            : 
                    <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                  <TableCell colSpan={7} className='text-center'>No Data Found</TableCell>

                        </TableRow>
          }
          
         




        </TableBody>
      </Table>
    </div>
  )
}

export default EnquiryList

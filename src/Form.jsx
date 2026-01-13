import React from 'react'
import { useState } from 'react';
import axios from 'axios'
import { useEffect } from 'react';
export const Form = ({editdata,getfunction}) => {
    const [myname,setMyname] = useState("");
    const [myage,setMyage] = useState("");
    const [myimage,setMyimage] = useState("");


    useEffect(()=>{
        if(editdata){
            setMyname(editdata.myname)
            setMyage(editdata.myage)
            setMyimage(editdata.myimage)
        }
        else{
            setMyname('')
            setMyage('')
            setMyimage('')  
        }
    },[editdata])


    function handlesubmit(e) {
        e.preventDefault();

        if (editdata) {
            axios.put(`https://rohithmern.onrender.com/update/${editdata._id}`,{myname,myage,myimage}).then((res)=>{
                alert(res.data)
                setMyname('')
                setMyage('')
                setMyimage('')
                getfunction()
            
            })
            
        } else {
            axios.post("https://rohithmern.onrender.com/create",{myname,myage,myimage}).then((res)=>{
                alert(res.data)
                setMyname('')
                setMyage('')
                setMyimage('')
                getfunction()
            })
        }
        
    }
  return (
    <div>
        
        <form onSubmit={handlesubmit}>
            <input type="text" placeholder='enter your name' value={myname} onChange={(event)=>setMyname(event.target.value)}/>
            <input type="number" placeholder='enter your age'value={myage}  onChange={(event)=>setMyage(event.target.value)}/>
            <input type="text" placeholder='enter your image'value={myimage}  onChange={(event)=>setMyimage(event.target.value)}/>
            <button type='submit'>Add</button>
        </form>
    </div>
  )
}

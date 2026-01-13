import React,{ useEffect,useState }from 'react'
import { Form } from './Form'
import axios from 'axios';


export const View = () => {

    const [mydbdata,setMydbdata] = useState([])
    const [editdata,setEditdata] = useState(null);
    console.log(editdata);
    



    useEffect(()=>{
        
        axios.get("https://rohithmern.onrender.com/getting").then((res)=>{
            setMydbdata(res.data);                
        })
        
    },[])

    function getdata(){
        axios.get("https://rohithmern.onrender.com/getting").then((res)=>{
            setMydbdata(res.data);                
        })
    }
   


    function deletefunction(params) {
        console.log(params);        
        axios.delete(`https://rohithmern.onrender.com/delete/${params._id}`).then((res)=>{
            alert(res.data);
            getdata()
            
    })
    }
  return (
    <div>View
        <Form editdata={editdata} getfunction={()=> getdata()}></Form>

        {
            mydbdata.map((dd) => 
            <div>
                <h4>Myname: {dd.myname}</h4>
                <p>Myage: {dd.myage}</p>            
                <img src={dd.myimage} alt={dd.myname} width={'200px'}/>
                <button onClick={()=>setEditdata(dd)}>Edit</button>
                <button onClick={()=>deletefunction(dd)}>Delete</button>

                </div>
            )
        }
    </div>
  )
}

import { useState }
from "react";

import api
from "../api/axios";

import { useNavigate }
from "react-router-dom";

export default function Login(){

 const navigate =
 useNavigate();

 const [form,setForm] =
 useState({
  email:"",
  password:""
 });

 const submit =
 async(e)=>{

  e.preventDefault();

  const res =
  await api.post(
   "/auth/login",
   form
  );

  localStorage.setItem(
   "token",
   res.data.token
  );

  localStorage.setItem(
   "user",
   JSON.stringify(
    res.data.user
   )
  );

  navigate("/dashboard");
 };

 return (
  <div className="p-6">

   <form onSubmit={submit}>

    <input
     placeholder="Email"
     onChange={(e)=>
      setForm({
       ...form,
       email:e.target.value
      })
     }
    />

    <input
     type="password"
     placeholder="Password"
     onChange={(e)=>
      setForm({
       ...form,
       password:e.target.value
      })
     }
    />

    <button>
      Login
    </button>

   </form>
  </div>
 );
}
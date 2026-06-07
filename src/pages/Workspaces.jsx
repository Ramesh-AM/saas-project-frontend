import {
 useState,
 useEffect
} from "react";

import api
from "../api/axios";

export default function Workspaces(){

 const [workspaces,
 setWorkspaces] =
 useState([]);

 useEffect(()=>{

  fetchWorkspaces();

 },[]);

 const fetchWorkspaces =
 async()=>{

  const res =
  await api.get(
   "/workspaces"
  );

  setWorkspaces(
   res.data.workspaces
  );
 };

 return (
  <div>

   <h2>
    Workspaces
   </h2>

   {workspaces.map(ws=>(
    <div key={ws._id}>
      {ws.name}
    </div>
   ))}

  </div>
 );
}
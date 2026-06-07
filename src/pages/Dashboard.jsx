import {
 useEffect,
 useState
} from "react";

import api from "../api/axios";

import socket from "../socket";

export default function Dashboard(){

 const [stats,
 setStats] =
 useState({});

 useEffect(()=>{

  api.get(
   "/dashboard/overview/workspaceId"
  ).then(
   res=>
   setStats(
    res.data.overview
   )
  );

 },[]);

useEffect(() => {
  socket.on(
    "dashboardUpdated",
    (stats) => {
      setStats(stats);
    }
  );

  return () => {
    socket.off("dashboardUpdated");
  };
}, []);

 return (

 <div>

  <div>
   Projects:
   {stats.totalProjects}
  </div>

  <div>
   Tasks:
   {stats.totalTasks}
  </div>

  <div>
   Members:
   {stats.totalMembers}
  </div>

 </div>

 );
}
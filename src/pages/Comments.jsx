import {
 useEffect,
 useState
} from "react";

import api from "../api/axios";

import socket from "../socket";

export default function Comments({
 taskId
}){

 const [comments,
 setComments] =
 useState([]);

 useEffect(()=>{

  api.get(
   `/comments/${taskId}`
  ).then(
   res=>
   setComments(
    res.data.comments
   )
  );

 },[taskId]);

useEffect(() => {
  socket.on("commentAdded", (comment) => {
    setComments((prev) => [
      comment,
      ...prev
    ]);
  });

  return () => {
    socket.off("commentAdded");
  };
}, []);

 return (

  <div>

   {comments.map(c=>(

    <div key={c._id}>
      {c.message}
    </div>

   ))}

  </div>

 );
}
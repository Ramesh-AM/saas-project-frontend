import {
 useEffect,
 useState
} from "react";

import api from "../api/axios";

import SearchBar from "../components/SearchBar";

import socket from "../socket";

export default function Tasks(){

 const [tasks,
 setTasks] =
 useState([]);

 const [search, setSearch] = useState("");

 useEffect(()=>{

  loadTasks();

 },[search]);

 const loadTasks =
 async()=>{

  const res =
  await api.get(
   `/tasks?search=${search}`
  );

  setTasks(
   res.data.tasks
  );
 };

useEffect(() => {
    socket.on("taskUpdated", (updatedTask) => {
      setTasks((prev) =>
        prev.map((task) =>
          task._id === updatedTask._id
            ? updatedTask
            : task
        )
      );
    });

    return () => {
      socket.off("taskUpdated");
    };
  }, []);

 const columns = {
  Todo:[],
  "In Progress":[],
  Review:[],
  Done:[]
 };

 tasks.forEach(task=>{
  columns[
   task.status
  ].push(task);
 });

 return (

    

 <div className="
 grid
 grid-cols-4
 gap-4
 ">
<div>
      <SearchBar
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {tasks.map((task) => (
        <div key={task._id}>
          {task.title}
        </div>
      ))}
    </div>
 {Object.keys(columns)
 .map(status=>(

  <div key={status}>

   <h2>
    {status}
   </h2>

   {columns[status]
   .map(task=>(

    <div
     key={task._id}
     className="
     border
     p-2
     mb-2"
    >
      {task.title}
    </div>

   ))}

  </div>

 ))}

 </div>
 );
}
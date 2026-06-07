import {
 useState,
 useEffect
} from "react";

import api
from "../api/axios";

import SearchBar from "../components/SearchBar";

export default function Projects(){

 const [projects,
 setProjects] =
 useState([]);

 const [search, setSearch] = useState("");

 const fetchProjects = async () => {
    const res = await api.get(
      `/projects?search=${search}`
    );

    setProjects(res.data.projects);
  };
 useEffect(()=>{

  fetchProjects();

 },[search]);

 return (
    
  <div>
    <div>
      <SearchBar
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {projects.map((project) => (
        <div key={project._id}>
          <h3>{project.name}</h3>
        </div>
      ))}
    </div>
   {projects.map(
    project=>(
     <div
      key={project._id}
     >
      <h3>
       {project.name}
      </h3>

      <p>
       {project.description}
      </p>
     </div>
    )
   )}

  </div>

 );
}
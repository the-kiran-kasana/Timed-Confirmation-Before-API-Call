import React from "react";
import {useState,useEffect} from "react";
import axios from 'axios';


function Data()
{

  const [data , setData] = useState(null);

   useEffect(() => {
       axios.get("https://jsonplaceholder.typicode.com/posts")
       .then(res => setData(res.data))
       .catch(() => {});
       }, []);

       console.log(data)
       if (!data) return <p>Loading...</p>;


       return (
           <div>
                {data.map(p => (
                    <div key={p.id}  style={{ border:"5 solid black",padding: "30px" }}>
                         <h2 >{p.title}</h2>
                    </div>
                ))}
              </div>
        );

}

export default Data;
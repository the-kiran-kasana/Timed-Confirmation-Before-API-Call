import React from "react"
import {useState} from "react"
import Data from "./Data"
import { useNavigate } from "react-router-dom";

function HomePage()
{
  const [timer, setTimer] = useState(10);
  const navigate = useNavigate();



  const fetchData = () =>{
     document.getElementById("popup").style.display = "block";

     setTimer(10);

     const intervalId = setInterval(() => {
       setTimer(prev => {
          if(prev <= 0){
            clearInterval(intervalId);
            document.getElementById("popup").style.display = "none";
            return 0;
          }


          setTimer(prev-1);
       });
     },1000)
}

const cancelFetch = () =>{
   document.getElementById("popup").style.display = "none";
}

const confirmFetch = () => {
     navigate("/data");
};
//
// if(!timer) return fetchData();

      return (
          <>
              <button type="submit" onClick={fetchData}>fetch Data</button>

              <div id="popup" style={{ display: "none",   padding: "30px" }}>
                <p>Are you sure you want to fetch the data?</p>
                <button id="yesBtn" onClick={confirmFetch} >Yes</button>
                <button id="noBtn"  onClick={cancelFetch}>No</button>
                 <p style={{ color: timer > 5 ? "green" : "red" }}> time : {timer}</p>
              </div>

          </>
      );



}



export default HomePage;
import { useState } from "react";     //Import useState Method (we are going to use this method)

export default function MultiForm() {          //declaring the form function  / creating function called MultiForm
    const [data , setData] = useState({});      //use the useState method and declare the Current State and Update State

    const handleChange = e =>     //store all the 3 data in 1 common name called data
        setData({...data , [e.target.name]: e.target.value });  //instead of storing 3 different variable we give common variable 

    const handleSubmit = e => {      //once the data is submitted we want to print that in the console log page
        e.preventDefault () ;           //to prevent the page reload or refresh automatically 
        console.log(data);            //to receive all the data at a time 
    };

    return(                                  //all the html tags under javascript 
        <form onSubmit={handleSubmit} > 
        <input name = "name" onChange={handleChange}/>
         <input name = "email" onChange={handleChange}/>
         <input name = "password" onChange={handleChange}/>
                <button>Submit</button>
        </form>
    );
}
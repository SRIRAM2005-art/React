import { useState } from "react";
  
function Validation () {
    const [data , setData] = useState ({     //initial value is an empty object
        name: "",
        email: "",
        password: ""
    });

    const [error , setError] = useState("");        //use the useState method to receive the error

    const handleChange = (e) => {
        setData({
            ...data ,                //(spread operator - which stores the data in the single array)  , copies the existing value without it , old values would not be copied 
            [e.target.name]: e.target.value     //represents the user input field 
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();          //stops page refresh.Normally forms reload the page after submit.

        if (!data.name || !data.email || !data.password){
            return setError("All fields are required");
        }
          if (!data.email.includes("@")){
            return setError("Invalid Email");
        }
          if (data.password.length < 6){
            return setError("Password is too short ");
        }

        setError("");
        console.log(data);
        alert("Form is Submitted Successfully!");

    };

    return (
        <>
        <h2>Form Validation </h2>
        
        <form onSubmit={handleSubmit}>
           <h3>Name:</h3> <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={data.name}
            onChange={handleChange} />
            <br></br> <br></br>

             <h3>Email:</h3> <input 
            type="email"
            name="email"
            placeholder="Enter Email"
            value={data.email}
            onChange={handleChange} />
            <br></br> <br></br>

              <h3>Password:</h3><input 
            type="password"
            name="password"
            placeholder="Enter Password"
            value={data.password}
            onChange={handleChange} />
            <br></br> <br></br>

            <button type="submit">Submit</button>
        </form>

        {error && <p style={{color:"red"}}>{error}</p>}
        </>
    );

}

export default Validation;
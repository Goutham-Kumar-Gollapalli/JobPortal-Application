import React from 'react'
import axios from 'axios';
import { useState ,useEffect} from 'react';
import './Register.css';
// const API_URL = import.meta.env.VITE_API_URL_LOCAL;
// const API_URL = import.meta.env.VITE_API_URL;
const API_URL = import.meta.env.VITE_API_URL;
const Register = () => {
  console.log("API URL:", API_URL);
  const response=axios.post()
  const [jobpost,setJobpost]=useState({
    postProfile:"",
    postDesc:"",
    reqExperience:"",
    postTechStack:"",
});

function handleChange(e){
  setJobpost({
    ...jobpost,
    [e.target.name]:e.target.value
  })
  console.log(jobpost);  
}
async function handleSubmit(e) {
  e.preventDefault();

  console.log("Data being sent:", jobpost);

  try {
    const token = sessionStorage.getItem("token");

    const response = await fetch(
      `${API_URL}/views/jobpost/add`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(jobpost)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        `HTTP ${response.status}: ${JSON.stringify(data)}`
      );
    }

    alert("Job post added successfully!");
    console.log(data);

  } catch (error) {
    console.error("Error:", error.message);
  }
}
  // console.log(fromSubmit);
  return (
    <div>
      <form className='register-form' onSubmit={handleSubmit}>
         <fieldset>
            <legend>Registration Form</legend>
              <div className='register'>
                <div>
                  <label>Profile</label>
                  <input name='postProfile' value={jobpost.postProfile} onChange={handleChange}></input>
                </div>
            <div>
              <label >Description</label>
            <input name='postDesc' onChange={handleChange} value={jobpost.postDesc}></input>
            </div>
            <div>
              <label >Required Experince</label>
              <input name='reqExperience' value={jobpost.reqExperience} onChange={handleChange}></input>
            </div>
            <div>
              <label >TechStack</label>
              <input name='postTechStack'value={jobpost.postTechStack}  onChange={handleChange}></input>
            </div>
              <button >Submit</button>
              </div>
          </fieldset>
      </form>
    </div>
  )
}

export default Register

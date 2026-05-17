import { useState } from "react";
import "./Login.css";

function Login(){
    const[isLogin,setLogin]=useState(true);
    const[signUpData,setSignupdata]=useState({
        password:"",
        email:"",
        confirmpassword:""
    }
  );
  const handleChange= (e) =>{
    setSignupdata({...signUpData,[e.target.name]:e.target.value});

  };
  const handleSignUp=(e)=>{
    if(signUpData.password===signUpData.confirmpassword){
        alert("login Successfully")
    }
    else{
        alert("mismatch")
    }
  }
    return(<>
    <div className="container">
        <div className="form-container">
            <button onClick={()=>setLogin(true)}>Login</button>
            <button onClick={()=>setLogin(false)}>Sign Up</button>
            <div>
                {isLogin? <div>
            <h2>LoginForm</h2>
                <input type="text" placeholder="Enter name"/>
                <input type="password" placeholder="Enter password"/>
                    <a href="#" >         Forget Password</a>
                    <p>Not a member   <a href="#" onClick={()=>setLogin(false)}>Sign up</a></p>
                    <input type="submit"></input></div>:
               <div> <h2>SignUpForm</h2>
                <input type="text" placeholder="Enter name"/>
                <input type="email" name="email" placeholder="Enter Email" onChange={handleChange}/>

                <input type="password" name="password" placeholder="Enter password"onChange={handleChange}/>
                <input type="password" name="confirmpassword"placeholder="Enter  confirm password"onChange={handleChange}/>
                
                 <input type="submit" onSubmit={handleSignUp}/></div>
                } 
                               </div>
            </div>
        </div>


    </>)
}
export default Login;
import { useState } from "react";
import { MdOutlineMail } from "react-icons/md";
import "./App.css";
import { FaGoogle } from "react-icons/fa";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container">
        <div className="left">
          <p>
            Start Your <br /> Journey <br /> with Us
          </p>
        </div>

        <div className="right">
          <div className="righ">
            {" "}
            <h1 className="head">Welcome Back</h1>
            <p>Sign in to your account</p>
            <form action="">
              <div className="emai">
                {/* <label htmlFor="email">Email</label> */}
                <div className="wrapper">
                  <MdOutlineMail className="input-icon" />{" "}
                  <input
                    type="text"
                    className="input-field"
                    placeholder="domat@example.com"
                  />
                </div>
              </div>
              <div className="pass">
                <label htmlFor="password">Password</label>

                <input
                  type="password"
                  className="email"
                  placeholder="Enter your password"
                />
              </div>
              <div className="check">
                {" "}
                <div className="che">
                  {" "}
                  <input type="checkbox" className="ch" />
                  <label htmlFor="ch">Remember me</label>
                </div>
                <a href="#">Forgot Password</a>
              </div>
              <button className="sign">Sign in</button>
              <button className="goo">
                {" "}
                <FaGoogle /> Sign in with Google
              </button>
              <p className="pp">
                Don't have an account? <a href="">Sign up</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

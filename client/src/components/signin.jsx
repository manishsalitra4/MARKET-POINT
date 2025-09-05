import React, { useState } from "react"

function Signin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email, "Password:", password);
    };

    return (
        <div className="signin-form">
            <h2>Sign In</h2>
            <form>
                <input
                    type ="email"
                    value = {email}
                    placeholder="Email"
                    onChange={ e => setEmail(e.target.value)}
                    required
                />        
                <input
                    type ="password"
                    value = {password}
                    placeholder="Password"
                    onChange={ e => setPassword(e.target.value)}
                    required
                /> 
                <button type="submit" onClick={handleSubmit}>Sign In</button>
            </form>
        </div>
    )
}

export default Signin;
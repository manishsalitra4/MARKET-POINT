import React, {useState} from "react"

function Signup() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmpassword: ""
    });
    
    const [error, setError] = useState("");

    const handleChange =(e) => {
        const {name, value} = e.target;
        setFormData({ ...formData, [name]: value})
        setError(""); 
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmpassword) {
            setError("Passwords do not match");
        }
    }

    return (
        <div className="signup-form">
            <h2>Sign Up</h2>
            <form onSubmit = {handleSubmit}>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange}  required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                <input type="password" name="confirmpassword" placeholder="Confirm Password" value={formData.confirmpassword} onChange={handleChange} required />
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button type="submit">Sign Up</button>
            </form>
        </div>
    )
}

export default Signup;

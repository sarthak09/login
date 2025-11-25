import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Signup = () => {
    const [credentials, setCredentials] = useState({ email: "", password: "", name: "", address1: "", address2: "", city: "", state: "", zip: "" })
    let navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch(`${API_BASE_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: credentials.email, password: credentials.password, name: credentials.name, address1: credentials.address1, address2: credentials.address2, city: credentials.city, state: credentials.state, zip: credentials.zip })
        });
        const json = await response.json()
        // console.log(json);
        if (json.success) {
            navigate("/login");
        }
        else {
            alert(json.error);
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }


    return (
        <div>
            <form  onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="form-group col-md-6">
                        <label htmlFor="email">Email address</label>
                        <input type="email" className="form-control" value={credentials.email} onChange={onChange} id="email" name="email" />
                    </div>
                    <div className="form-group col-md-6">
                        <label htmlFor="password">Password</label>
                        <input type="password" className="form-control" value={credentials.password} onChange={onChange} id="password" name="password" />
                    </div>
                </div>
                <div className="form-row">
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" className="form-control" value={credentials.name} onChange={onChange} id="name" name="name" />
                </div>
                <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <input type="text" className="form-control" value={credentials.address1} onChange={onChange} id="address1" name="address1" placeholder="1234 Main St" />
                </div>
                <div className="form-group">
                    <label htmlFor="address2">Address 2</label>
                    <input type="text" className="form-control" value={credentials.address2} onChange={onChange} id="address2" name="address2" placeholder="Apartment, studio, or floor" />
                </div>
                <div className="form-row">
                    <div className="form-group col-md-6">
                        <label htmlFor="city">City</label>
                        <input type="text" className="form-control" value={credentials.city} onChange={onChange} id="city" name="city" placeholder="Adelaide"/>
                    </div>
                    <div className="form-group col-md-4">
                        <label htmlFor="state">State</label>
                        <select id="state" className="form-control" value={credentials.state} onChange={onChange} placeholder="SA" name="state">
                            <option >Choose...</option>
                            <option>SA</option>
                            <option>Victoria</option>
                            <option>NSW</option>
                            <option>WA</option>
                        </select>
                    </div>
                    <div className="form-group col-md-2">
                        <label htmlFor="zip">Zip</label>
                        <input type="text" className="form-control" value={credentials.zip} onChange={onChange} id="zip" name="zip" />
                    </div>
                </div>
                </div>
                <button type="submit" className="btn btn-primary">Sign in</button>
            </form>
        </div>
            )
}

export default Signup

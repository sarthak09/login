import {useState, useContext} from 'react'
import loginContext  from '../context/context'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const Home = () => {
    const value = useContext(loginContext)
    return (
        <div> 
            Hello {value.logininfo.name} to this project created by Sarthak for demo purposes
        </div>
    )
}

export default Home;
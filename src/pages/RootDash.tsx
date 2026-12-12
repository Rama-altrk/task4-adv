import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import SideBar from "../components/SideBar/SideBar";

export default function RootDash() {
    const navigate = useNavigate()
    useEffect(()=>{
        if (localStorage.getItem('token') == null) {
            navigate('/')
        }
    } , [])
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    // const logOut = () : void =>{
    //     fetch("https://dashboard-back-api.wasmer.app/api/logout",{
    //         method : 'POST',
    //         headers: {
    //             'Accept' : 'application/json' ,
    //             'Authorization' : localStorage.getItem('token')!
    //         }
    //     })
    //     .then(res => res.json())
    //     .then(res =>{ 
    //         console.log(res)
    //         localStorage.removeItem('token')
    //         navigate('/')
    //     })
    //     .catch(err => console.log(err))
    // }
    return (
        <>
            <SideBar
                name={`${user.first_name} ${user.last_name}`}
                profileImage={user.profile_image}
            />
            {/* <h1>root page</h1>
            <button onClick={logOut}>log out</button>
            <br/>
            <Link to="addItem">add item</Link> 
            <br/>
            <Link to="editItem">edit item</Link>
            <br/>
            <Link to="itemInfo">Item Information</Link> */}
            <Outlet/>
        </>
    )
}

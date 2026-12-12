import { useEffect, useState } from "react";
import Auth from "../components/Auth/Auth";
import FormSignUp from "../components/FormSignUp/FormSignUp";
import type { SignUpInterface } from "../interfaces";
import { useNavigate } from "react-router-dom";

export default function SignUpPage() {
    const [registerData , setRegisterData] = useState<SignUpInterface>({
        first_name : '',
        last_name : '',
        user_name : '',
        email : '',
        password : '',
        password_confirmation : "",
        profile_image : null,
    })

    const navigate = useNavigate()
    useEffect(()=>{
        if(registerData.email != ''){
            const formData = new FormData()
            formData.append('first_name' , registerData.first_name)
            formData.append('last_name' , registerData.last_name)
            formData.append('user_name' , registerData.first_name + '_' + registerData.last_name)
            formData.append('email' , registerData.email)
            formData.append('password' , registerData.password)
            formData.append('password_confirmation' , registerData.password_confirmation)
            formData.append('profile_image' , registerData.profile_image!)
            fetch('https://dashboard-back-api.wasmer.app/api/register' , {
                method : "POST" , 
                headers : {
                    "Accept" : "application/json" ,
                },
                body : formData
            })
            .then(res => res.json())
            .then(res => {
                console.log('Status:', res.status);
                console.log('Response:', res);
                if(res.data.token){
                    localStorage.setItem('token' , `Bearer ${res.data.token}`)
                    navigate('/items')
                }
                console.log('Response body:', res);
                console.log('Token:', res.data.token);
            })
            .catch(err => console.log(err))
        }
    } ,[registerData])
    return (
        <Auth
            nameLogo='logo'
            typeAuth='sign up'
            description='Fill in the following fields to create an account.'
            form= <FormSignUp setRegisterData = {setRegisterData}/>
            desQuestion='Do you have an account? '
            question='Sign in'
            path='/'
        />
    )
}

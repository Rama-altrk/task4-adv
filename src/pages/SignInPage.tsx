import { useEffect, useState } from 'react'
import Auth from '../components/Auth/Auth'
import FormSignIn from '../components/FormSignIn/FormSignIn'
import type { SignInInterface } from '../interfaces'
import { useNavigate } from 'react-router-dom'


export default function SignInPage() {
    const [signInData , setSignInData] = useState<SignInInterface>({
        email : '' ,
        password : ''
    })
    const navigate = useNavigate()

    useEffect(()=>{
        if(signInData.email != ''){
            fetch('https://dashboard-back-api.wasmer.app/api/login' , {
                method : "POST" , 
                headers : {
                    "Accept" : "application/json" ,
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify(signInData)
            })
            .then(res => res.json())
            .then(res => {
                console.log('Status:', res.status);
                console.log('Response:', res);
                if(res.token){
                    localStorage.setItem('token' , `Bearer ${res.token}`)
                    localStorage.setItem('user', JSON.stringify(res.user))
                    navigate('/items')
                }
                console.log('Response body:', res);
                console.log('Token:', res.token);
            })
            .catch(err => console.log(err))
        }
    } , [signInData])
    return (
        <Auth
            nameLogo='logo'
            typeAuth='sign in'
            description='Enter your credentials to access your account'
            form= <FormSignIn
                        setSignInData = {setSignInData}
                    />
            desQuestion='Don’t have an account? '
            question='Create one'
            path='signup'
        />
    )
}

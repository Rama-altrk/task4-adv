import { useEffect, useState } from "react";
import FormAddAndEdit from "../components/FormAddAndEdit/FormAddAndEdit";
import type { AddAndEditInterface } from "../interfaces";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddItem() {
    const navigate = useNavigate()
    const [data , setData] = useState<AddAndEditInterface>({
        name : '' ,
        price : '',
        image : null ,

    })
    useEffect(()=>{
        if (data.name != '') {
            axios.post('https://dashboard-back-api.wasmer.app/api/items' , data , {
                headers : {
                    'Authorization' : localStorage.getItem('token') ,
                    'Accept' : 'application/json' ,
                    'Content-Type' : 'multipart/form-data'
                }
            })
            .then(res => {console.log(res.data)
                navigate('/items')
            })
            .catch(err => {console.log('Status:', err.response?.status);
                            console.log('Response:', err.response?.data);})
        }
    } ,[data])
    return (
        <div style={{height : '100vh' , marginLeft : '18.75vw' , padding: '24px 4.44% 3.33%'}}>
            <FormAddAndEdit
                namePage="add new item"
                setData = {setData}
            />
        </div>
    )
}

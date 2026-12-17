import { useEffect, useState } from "react";
import FormAddAndEdit from "../components/FormAddAndEdit/FormAddAndEdit";
import type { AddAndEditInterface , MobileInterface } from "../interfaces";
import { useLoaderData, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditItem(){
    const oldItem = useLoaderData<MobileInterface>()
    const navigate = useNavigate()
    const [data , setData] = useState<AddAndEditInterface>({
        name : oldItem.name ,
        price : oldItem.price ,
        image : null ,
        submit : false
    })

    useEffect(()=>{
        if(data.submit){
            axios.post(`https://dashboard-back-api.wasmer.app/api/items/${oldItem.id}` , {
                name : data.name ? data.name : oldItem.name ,
                price : data.price ? data.price : oldItem.price ,
                image : data.image ,
                "_method" : "PUT" } , {
                headers : {
                    'Accept' : 'application/json' , 
                    'Authorization' : localStorage.getItem('token') ,
                    'Content-Type' : 'multipart/form-data'
                }
            })
            .then(res => {
                console.log(res);
                alert('edit done')
                navigate(-1)
            })
            .catch(err => {
                console.log(err);
                alert(err)
            })
        }
    } ,[data])
    return(
        <div style={{height : '100vh' , marginLeft : '18.75vw' , padding: '24px 4.44% 3.33%'}}>
            <FormAddAndEdit
                namePage="edit item"
                setData={setData}
                initialData={{
                    name : oldItem.name ,
                    price : oldItem.price ,
                    image : oldItem.image ,
                }}
            />
        </div>
    )
}

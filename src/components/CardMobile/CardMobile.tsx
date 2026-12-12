import { Button, Container } from "react-bootstrap";
import styles from './CardMobile.module.css'
import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import { MobileInterface } from "../../interfaces";

interface Props{
    url : string
    name : string
    id : number
    deleteItem : (id : number) => void
}
export default function CardMobile({url , name , id , deleteItem} : Props) {
    const navigate = useNavigate()
    // const [items , setItems] = useState<MobileInterface>()
    // const [deleted ,setDeleted] = useState<boolean>(false)
    // useEffect(()=>{
    //     axios.get('https://dashboard-back-api.wasmer.app/api/items' ,{
    //         headers : {
    //         'Accept' : 'application/json',
    //         "Authorization" : localStorage.getItem('token')
    //         }
    //     })
    //     .then(res => setItems(res.data))
    //     .catch(err => console.log(err))
    // } ,[deleted])
    // const deleteItem = (id : number)=>{
    //     axios.delete(`https://dashboard-back-api.wasmer.app/api/items/${id}` , {
    //         headers : {
    //             'Accept' : 'application/json',
    //             "Authorization" : localStorage.getItem('token')
    //         }
    //     })
    //     .then(res => {
    //         console.log(res)
    //         setDeleted(!deleted)
    //     })
    //     .catch(err => console.log(err))
    // }
    
    return (
        <Container 
            className={`rounded-4 position-relative px-0 ${styles.mobile}`}
            onClick={()=>{navigate(`/items/${id}`)}}
        >
            <div className={`${styles.whenHover} rounded-4 position-absolute d-none`} >
                <h3 className="fw-medium text-center" style={{fontSize : '30px' , marginBottom : '32px'}}>{name}</h3>
                <div>
                    {/* <Button className={`${styles.buttonEdit}`} href="edititem" style={{borderRadius : '4px'}}>Edit</Button> */}
                    <Link className={`${styles.buttonEdit} text-decoration-none text-white fw-medium`} 
                            to={`/items/edititem/${id}`} 
                            onClick={(event)=>{event.stopPropagation()}}
                    >Edit</Link>
                    <Button className={`${styles.buttonDelete} fw-medium`} variant="danger" 
                        style={{borderRadius : '4px'}}
                        onClick={(event)=>{
                                        event.stopPropagation()
                                        deleteItem(id)
                                    }}
                    >Delete</Button>
                </div>
            </div>
            <img src={url}
                alt="mobile" 
                className={`rounded-4  ${styles.photoMobile}`}
                style={{width: '208px' ,
                        height : '208px' , 
                        objectFit : 'cover' ,
                        boxShadow: '8px 8px 4px 0px #00000040',
                }}
            />
            
        </Container>
    )
}

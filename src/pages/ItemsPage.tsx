import { Link, useLoaderData} from "react-router-dom";
import CardMobile from "../components/CardMobile/CardMobile";
import { Pagination } from "react-bootstrap";
import type { MobileInterface } from "../interfaces";
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ItemsPage() {
    const data = useLoaderData<MobileInterface[]>()
    // console.log(data)
    // const navigate = useNavigate()
    const [search , setSearch] = useState<string>('')
    const [items , setItems] = useState<MobileInterface[]>(data)
    const [deleted ,setDeleted] = useState<boolean>(false)
    useEffect(()=>{
        axios.get('https://dashboard-back-api.wasmer.app/api/items' ,{
            headers : {
            'Accept' : 'application/json',
            "Authorization" : localStorage.getItem('token')
            }
        })
        .then(res => setItems(res.data))
        .catch(err => console.log(err))
    } ,[deleted])
    // const showModalDelete = () =>{}
    const deleteItem = (id : number)=>{
        axios.delete(`https://dashboard-back-api.wasmer.app/api/items/${id}` , {
            headers : {
                'Accept' : 'application/json',
                "Authorization" : localStorage.getItem('token')
            }
        })
        .then(res => {
            console.log(res , 'done')
            setDeleted(!deleted)
        })
        .catch(err => console.log(err))
    }
    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <div className="d-flex flex-column align-items-center " style={{marginLeft : '18.75vw' , padding: '0 7.57%' , height : '100vh'}}>
            {/* <div className="px-3 border rounded-3 d-flex justify-content-between"
                style={{
                    maxWidth : '46vw' ,
                    width : '46vw' ,
                    height : '40px' ,
                    padding : '11px 0' ,
                    marginTop : '1.67%' , 
                    marginBottom: '3.3%' , 
                    borderColor : '#E5E5E5' ,
                }}>
                <input type="text" placeholder="Search product by name "
                    className="border-0 "
                    style={{width : '100%' , fontSize: '14px'}}/>
                <FaSearch  style={{color : '#E5E5E5' }}/>
            </div> */}
            <InputGroup className=""
                style={{
                    maxWidth : '46vw' ,
                    width : '46vw' ,
                    height : '40px' ,
                    padding : '11px 0' ,
                    marginTop : '1.67%' , 
                    marginBottom: '3.3%' , 
                    borderColor : '#E5E5E5' ,
                }}
            >
                <Form.Control
                    className="border-end-0"
                    placeholder="Search prouduct by name"
                    aria-label="Username"
                    aria-describedby="basic-addon1"
                    style={{fontSize: '14px'}}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <InputGroup.Text className='border-start-0 bg-transparent' id="basic-addon1">
                    <FaSearch style={{color : '#E5E5E5' }}/>
                </InputGroup.Text>
                
            </InputGroup>
            <Link to='additem' className="px-4 text-decoration-none text-white fw-medium" 
                style={{width: 'fit-content' , 
                        backgroundColor: '#FEAF00' ,
                        borderRadius : '4px' , 
                        paddingTop: '14px' , 
                        paddingBottom : '14px' , 
                        alignSelf : 'end' ,
                        marginBottom : '2.2%' ,
                        fontSize : '14px' ,
                    }}
            >ADD NEW PRODUCT</Link>
            <div className="d-grid" style={{gridTemplateColumns : 'repeat(4 , 1fr)' , gap: '40px' , marginBottom : '5.55%'}}>
                {filteredItems.map(item =>{
                    return(
                        <CardMobile
                            key={item.id}
                            url={item.image}
                            name={item.name}
                            id={item.id}
                            deleteItem={deleteItem}
                        />
                    )
                })}
            </div>
            {/* <CardMobile/> */}
            
            <Pagination className="mx-auto" style={{marginTop: '80px'}}>
                <Pagination.Prev />
                <Pagination.Item>{1}</Pagination.Item>
                <Pagination.Ellipsis />

                <Pagination.Item>{10}</Pagination.Item>
                <Pagination.Item>{11}</Pagination.Item>
                <Pagination.Item active>{12}</Pagination.Item>
                <Pagination.Item>{13}</Pagination.Item>
                <Pagination.Item >{14}</Pagination.Item>

                <Pagination.Ellipsis />
                <Pagination.Item>{20}</Pagination.Item>
                <Pagination.Next />
            </Pagination>
        </div>
    )
}

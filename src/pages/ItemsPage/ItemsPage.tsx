import { Link, useLoaderData} from "react-router-dom";
import CardMobile from "../../components/CardMobile/CardMobile";
import { Pagination } from "react-bootstrap";
import type { MobileInterface } from "../../interfaces";
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import Carousel from 'react-bootstrap/Carousel';
import './ItemsPage.css'
import ModalDelete from "../../components/ModalDelete/ModalDelete";

export default function ItemsPage() {
    const data = useLoaderData<MobileInterface[]>()
    const [activeIndex, setActiveIndex] = useState(0)
    
    const [search , setSearch] = useState<string>('')
    const [items , setItems] = useState<MobileInterface[]>(data)
    const [deleted ,setDeleted] = useState<boolean>(false)

    const [showModal, setShowModal] = useState(false)
    const [selectedId, setSelectedId] = useState<number | null>(null)

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    )
    let numberCarousel = Math.ceil(filteredItems.length/8)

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


    useEffect(() => {
        setActiveIndex(0)
    }, [search])

    useEffect(() => {
        if (activeIndex >= numberCarousel && numberCarousel > 0) {
            setActiveIndex(numberCarousel - 1);
        }
    }, [numberCarousel, activeIndex])


    const handleDeleteClick = (id: number) => {
        setSelectedId(id)
        setShowModal(true)
    }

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

    const handleConfirmDelete = () => {
        if (selectedId !== null) {
            deleteItem(selectedId);
        }

        setShowModal(false);
        setSelectedId(null);
    } 

    return (
        <div className="d-flex flex-column align-items-center " style={{marginLeft : '18.75vw' , padding: '0 7.57%' , height : '100vh'}}>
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
                    className={`searchInput border-end-0`}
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


            {numberCarousel > 0 ? (
                <Carousel  interval={null} pause="hover" activeIndex={activeIndex}
                            onSelect={(selectedIndex) => setActiveIndex(selectedIndex)}>
                    {Array.from({ length: numberCarousel }, (_, i) => (
                        <Carousel.Item key={i}>
                            <div className="d-grid" 
                            style={{
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gridTemplateRows: 'repeat(2, 1fr)',
                                rowGap: '40px',
                                gridColumnGap : '40px',
                                marginBottom: '5.55%',
                            }}>
                            {filteredItems.slice(i * 8, (i + 1) * 8).map(item => (
                                <CardMobile
                                    key={item.id}
                                    url={item.image}
                                    name={item.name}
                                    id={item.id}
                                    deleteItem={() => handleDeleteClick(item.id)}
                                />
                            ))}
                            </div>
                        </Carousel.Item>
                    ))}
                    
                </Carousel> ) : (

                    <p>No items found</p>
            )}
            <Pagination>
                <Pagination.Prev
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex(prev => prev - 1)}
                />

                {Array.from({ length: numberCarousel }, (_, i) => {
                    const page = i + 1
                    const current = activeIndex + 1

                    if (
                        page === 1 ||
                        page === numberCarousel ||
                        (page >= current && page <= current + 2)
                    ) {
                        return (
                            <Pagination.Item
                                key={page}
                                active={current === page}
                                onClick={() => setActiveIndex(i)}
                            >
                                {page}
                            </Pagination.Item>
                        );
                    }

                    if (page === current + 3 || page === 2 && current > 3) {
                        return (
                            <Pagination.Ellipsis key={`ellipsis-${page}`} disabled />
                        )
                    }

                    return null;
                })}

                <Pagination.Next
                    disabled={activeIndex === numberCarousel - 1}
                    onClick={() => setActiveIndex(prev => prev + 1)}
                />
            </Pagination>
            <ModalDelete
                show={showModal}
                onHide={() => setShowModal(false)}
                onConfirm={handleConfirmDelete}
            />
        </div>
    )
}

import { Button, Col, Form, Row } from 'react-bootstrap'
import styles from './FormAddAndEdit.module.css'
import { MdOutlineKeyboardArrowLeft } from "react-icons/md"
import { useNavigate, useParams } from "react-router-dom"
import type { AddAndEditInterface } from '../../interfaces'
import { useRef, type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from 'react'

interface FormProps{
    namePage : string
    setData : Dispatch<SetStateAction<AddAndEditInterface>>
    initialData ?: AddAndEditInterface
}

export default function FormAddAndEdit({namePage , setData , initialData} : FormProps) {
    const navigate = useNavigate()
    const {id} = useParams()
    const data = useRef<AddAndEditInterface>({
        name : '' ,
        price : '',
        image : null
    })
    
    
    // const EditData = useRef<EditInterface>({
    //     name :  
    // })
    const sendData = (event : FormEvent)=>{
        event.preventDefault()
        setData({...data.current , submit : true})
    }
    return (
        <>
            <MdOutlineKeyboardArrowLeft className="border border-black rounded-circle" 
                style={{width : '40px' , height : '40px' , padding: '10px' , marginBottom : '5.2%' }} 
                onClick={()=>{navigate(-1)}}
                />
            <h1 className='fw-semiBold text-uppercase' style={{marginBottom: '5.2%' , fontSize: '60px'}}>{namePage}</h1>
            <Form onSubmit={sendData}>
                <Row style={{marginBottom: '8.3vw'}}>
                    <Col>
                        <Form.Group style={{marginBottom : '4.4vw'}}>
                            <Form.Label column="lg" lg={2} className={`${styles.label} fs-2 fw-500`}>Name</Form.Label>
                            <Form.Control 
                                className={styles.inputFields} 
                                placeholder="Enter the product name"
                                onChange={(event : ChangeEvent<HTMLInputElement>) => {
                                    data.current = {...data.current , name : event.target.value}
                                }}
                                required = {(!initialData) ? true : false}
                                defaultValue={initialData?.name}
                            />
                        </Form.Group>

                        <Form.Group style={{marginBottom : '4.4vw'}}>
                            <Form.Label column="lg" lg={2} className={`${styles.label} fs-2 fw-500`}>Price</Form.Label>
                            <Form.Control 
                                className={styles.inputFields} 
                                placeholder="Enter the product price"
                                onChange={(event : ChangeEvent<HTMLInputElement>) => {
                                    data.current = {...data.current , price : event.target.value}
                                }}
                                required = {(!initialData) ? true : false}
                                defaultValue={initialData?.price}
                            />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group className="position-relative mb-3">
                            <Form.Label className={`${styles.label} fs-2 fw-500`} >Image</Form.Label>
                            <Form.Control
                                className={`${styles.fileField} `}
                                type="file"
                                name="file"
                                onChange={(event : ChangeEvent<HTMLInputElement>) =>{
                                    const file = event.target.files
                                    if(file && file.length > 0) data.current = {...data.current , image : file[0]}
                                }}
                                required = {(!initialData) ? true : false}
                                // isInvalid={!!errors.file}
                            />
                                {/* <Form.Control.Feedback type="invalid" tooltip>
                                    {errors.file}
                                </Form.Control.Feedback> */}
                        </Form.Group>
                        { id  ? <img src={initialData?.image}/> : ''}
                    </Col>
                </Row>
                <div className="d-flex">
                    <Button type='submit' className={`${styles.buttonSignIn} m-auto fw-medium fs-2`}>
                        SAVE
                    </Button>
                </div>
            </Form>
        </>
    )
}

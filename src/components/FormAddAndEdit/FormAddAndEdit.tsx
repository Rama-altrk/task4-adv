import { Button, Col, Form, Row } from 'react-bootstrap'
import styles from './FormAddAndEdit.module.css'
import { MdOutlineKeyboardArrowLeft } from "react-icons/md"
import { useNavigate } from "react-router-dom"
import type { AddAndEditInterface } from '../../interfaces'
import { useRef, useState, type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from 'react'

interface FormProps{
    namePage : string
    setData : Dispatch<SetStateAction<AddAndEditInterface>>
    initialData ?: AddAndEditInterface
}

export default function FormAddAndEdit({namePage , setData , initialData} : FormProps) {
    const navigate = useNavigate()
    const data = useRef<AddAndEditInterface>({
        name : '' ,
        price : '',
        image : null
    })
    
    const [preview, setPreview] = useState<string | File | null>(
        initialData?.image ?? null
    )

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
            <Form  onSubmit={sendData}>
                <Row className={styles.containerForm} style={{marginBottom: '8.3vw'}}>
                    <Col className='px-0'>
                        <Form.Group style={{marginBottom : '4.4vw'}}>
                            <Form.Label column="lg" lg={2} className={`${styles.label} fs-2 fw-500`}>Name</Form.Label>
                            <Form.Control
                                className={`${styles.inputFields} p-0`} 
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
                                className={`${styles.inputFields} p-0`} 
                                placeholder="Enter the product price"
                                onChange={(event : ChangeEvent<HTMLInputElement>) => {
                                    data.current = {...data.current , price : event.target.value}
                                }}
                                required = {(!initialData) ? true : false}
                                defaultValue={initialData?.price}
                            />
                        </Form.Group>
                    </Col>
                    <Col className='px-0 mt-2'>
                        <Form.Group  className="position-relative " style={{marginLeft : '34px'}}>
                            <Form.Label className={`${styles.label} fs-2 fw-500`} >Image</Form.Label>
                            <div className={`${styles.psudoFileInput} position-absolute`}>
                                {/* <img src='/assets/img/UploadIcon.png' alt='uploadIcon'/> */}
                                {preview ? (
                                        <img src={preview} alt="Preview" 
                                        onError={(event) => {
                                            event.currentTarget.src = '/assets/img/phone.png'
                                        }}
                                        style={{zIndex :'2' , maxWidth: '208px' , height: '100%'}} />
                                    ) : (
                                        <img src="/assets/img/UploadIcon.png" alt="UploadIcon" />
                                    )}
                            </div>
                            <Form.Control
                                className={`${styles.fileField} position-relative `}
                                type="file"
                                name="file"
                                accept="image/*"
                                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                                    const file = event.target.files?.[0]

                                    if (file) {
                                        data.current = {
                                            ...data.current,
                                            image: file
                                        }
                                        setPreview(URL.createObjectURL(file))
                                    }
                                }}
                                required = {(!initialData) ? true : false}
                            />
                        </Form.Group>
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

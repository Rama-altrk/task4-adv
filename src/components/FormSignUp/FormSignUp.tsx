import { Button } from 'react-bootstrap';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Form from 'react-bootstrap/Form';
import styles from './FormSignUp.module.css'
import { useRef, type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import type { SignUpInterface } from '../../interfaces';

interface PropsData{
    setRegisterData : Dispatch<SetStateAction<SignUpInterface>>
}
export default function FormSignUp({setRegisterData} : PropsData) {
    const data = useRef<SignUpInterface>({
        first_name : '',
        last_name : '',
        user_name : '',
        email : '',
        password : '',
        password_confirmation : "",
        profile_image : null,
    })

    const sendData = (event : FormEvent)=>{
        event.preventDefault()
        setRegisterData(data.current)
    }
    return (
        <Form className='d-flex flex-column gap-3' onSubmit={sendData}>
            <Form.Group as={Row} controlId='formGridName'>
                <Form.Label className={`${styles.label} fw-500`}>Name</Form.Label>
                <Col>
                    <Form.Control 
                        className={styles.inputFields} 
                        placeholder="First name" 
                        onChange={(event : ChangeEvent<HTMLInputElement>) => {
                            data.current = {...data.current , first_name : event.target.value}
                        }}
                    />
                </Col>
                <Col>
                    <Form.Control 
                        className={styles.inputFields} 
                        placeholder="Last name" 
                        onChange={(event : ChangeEvent<HTMLInputElement>) => {
                            data.current = {...data.current , last_name : event.target.value}
                        }}
                    />
                </Col>
            </Form.Group>
            <Form.Group as={Col} controlId="formGridEmail">
                <Form.Label className={`${styles.label} fw-500`}>Email</Form.Label>
                <Form.Control
                    className={styles.inputFields}
                    type="email"
                    placeholder="Enter your email"
                    onChange={(event : ChangeEvent<HTMLInputElement>) => {
                        data.current = {...data.current , email : event.target.value}
                    }}
                />
            </Form.Group>
            <Form.Group as={Row} controlId='formGridPassword'>
                <Form.Label className={`${styles.label} fw-500`}>Password</Form.Label>
                <Col>
                    <Form.Control
                        className={styles.inputFields} 
                        type='password' 
                        placeholder="Enter password" 
                        autoComplete='autoComplete'
                        onChange={(event : ChangeEvent<HTMLInputElement>) => {
                            data.current = {...data.current , password : event.target.value}
                        }}
                    />
                </Col>
                <Col>
                    <Form.Control 
                        className={styles.inputFields} 
                        type='password' 
                        placeholder="Re-enter your password" 
                        autoComplete='autoComplete'
                        onChange={(event : ChangeEvent<HTMLInputElement>) => {
                            data.current = {...data.current , password_confirmation : event.target.value}
                        }}
                    />
                </Col>
            </Form.Group>
            <Form.Group className="position-relative mb-3">
                <Form.Label className={`${styles.label} fw-500`} >Profile Image</Form.Label>
                <Form.Control
                    className={`${styles.fileField} `}
                    type="file"
                    required
                    name="file"
                    onChange={(event : ChangeEvent<HTMLInputElement>) =>{
                        const file = event.target.files
                        if(file && file.length > 0) data.current = {...data.current , profile_image : file[0]}
                    }}
                    // isInvalid={!!errors.file}
                />
                    {/* <Form.Control.Feedback type="invalid" tooltip>
                        {errors.file}
                    </Form.Control.Feedback> */}
            </Form.Group>
            <div className="d-grid">
                <Button type='submit' className={`${styles.buttonSignIn}`}>
                    SIGN IN
                </Button>
            </div>
        </Form>
    )
}

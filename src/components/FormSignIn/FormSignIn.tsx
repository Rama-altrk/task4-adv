import { Button } from 'react-bootstrap';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import styles from './FormSignIn.module.css'
import { useRef, type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import type { SignInInterface } from '../../interfaces';

interface PropsData{
    setSignInData : Dispatch<SetStateAction<SignInInterface>>
}
export default function FormSignIn({setSignInData} : PropsData) {
    const data = useRef<SignInInterface>({
        email : '',
        password : ''
    })
    const sendData = (event : FormEvent)=>{
        event.preventDefault()
        setSignInData(data.current)
    }
    return (
        <Form onSubmit={sendData}>
            <Form.Group as={Col} controlId="formGridEmail" style={{marginBottom : '20px'}}>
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
            <Form.Group as={Col} controlId="formGridPassword" style={{marginBottom: '30px'}}>
                <Form.Label className={`${styles.label} fw-500`}>password</Form.Label>
                <Form.Control
                    className={styles.inputFields}
                    type="password"
                    placeholder="Enter your password"
                    onChange={(event : ChangeEvent<HTMLInputElement>) => {
                        data.current = {...data.current , password : event.target.value}
                    }}
                    autoComplete='autocomplete'
                />
            </Form.Group>
            <div className="d-grid">
                <Button type='submit' className={`${styles.buttonSignIn}`}>
                    SIGN IN
                </Button>
            </div>
        </Form>
    )
}


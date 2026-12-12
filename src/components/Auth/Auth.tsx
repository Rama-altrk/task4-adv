import { Col, Container, Row } from 'react-bootstrap'
import styles from './Auth.module.css'
import { Link } from 'react-router-dom'


interface PropsAuth{
    nameLogo : string
    typeAuth : string
    description : string
    form ?: React.ReactNode
    desQuestion : string
    question : string
    path : string
}
export default function Auth({nameLogo , typeAuth , description , form , desQuestion , question , path} : PropsAuth) {
    return (
        <div className={` ${styles.bg_gradient}`}>
            <Container className={`${styles.auth} bg-white`}>
                <Row>
                    <Col>
                        <img src={`/assets/img/${nameLogo}.png`} className='position-relative' style={{width : '151.03px' , marginBottom : '9%' , translate : '-50%' , left :'50%'}}/>
                        <h2 className= {`${styles.typeAuth} fw-semibold text-uppercase text-center`}>{typeAuth}</h2>
                        <p className={`${styles.des} text-center font-size-sm`}>{description}</p>
                        {form}
                        <p className={`${styles.desQue} text-center`}>{desQuestion}<Link className='fw-500 font-size-sm' to={path}>{question}</Link></p>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

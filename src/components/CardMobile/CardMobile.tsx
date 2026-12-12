import { Button, Col, Container, Row } from "react-bootstrap";
import styles from './CardMobile.module.css'
import { Link } from "react-router-dom";

interface Props{
    url : string
    name : string
    id : number
}
export default function CardMobile({url , name , id} : Props) {
    return (
        <Container 
            className={`rounded-4 position-relative px-0 ${styles.mobile}`}
        //     style={{width: '208px' ,
        //         height : '208px' , 
        //         boxShadow: '8px 8px 4px 0px #00000040',
        // }}
        >
            {/* <Row> */}
                {/* <Col> */}
                    <div className={`${styles.whenHover} rounded-4 position-absolute d-none`} >
                        <h3 className="fw-medium text-center" style={{fontSize : '30px' , marginBottom : '32px'}}>{name}</h3>
                        <div>
                            {/* <Button className={`${styles.buttonEdit}`} href="edititem" style={{borderRadius : '4px'}}>Edit</Button> */}
                            <Link className={`${styles.buttonEdit} text-decoration-none text-white fw-medium`} to={`/items/edititem/${id}`}>Edit</Link>
                            <Button className={`${styles.buttonDelete} fw-medium`} variant="danger" style={{borderRadius : '4px'}}>Delete</Button>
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
                {/* </Col> */}
            {/* </Row> */}
            
        </Container>
    )
}

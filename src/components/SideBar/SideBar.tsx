import { Col, Container, Navbar } from 'react-bootstrap'
import styles from './SideBar.module.css'
import { useNavigate } from 'react-router-dom'

interface UserInterface{
    name : string
    profileImage : string
}
export default function SideBar({name , profileImage} : UserInterface) {
    const navigate = useNavigate()
    const logOut = () : void =>{
        fetch("https://dashboard-back-api.wasmer.app/api/logout",{
            method : 'POST',
            headers: {
                'Accept' : 'application/json' ,
                'Authorization' : localStorage.getItem('token')!
            }
        })
        .then(res => res.json())
        .then(res =>{ 
            console.log(res)
            localStorage.removeItem('token')
            navigate('/')
        })
        .catch(err => console.log(err))
    }
    return (
        <Container className={`${styles.fixedBar} position-fixed`}>
            {/* <Row> */}
                <Col className={`${styles.contentBar} position-absolute d-flex flex-column align-items-center justify-content-center `}>
                    <img src='/assets/img/logo.png' alt='focalXLogo'/>
                    <div>
                        {/* <div style={{width: '169px' , height: '169px' , borderRadius : '50%' , backgroundColor : 'black'}}></div> */}
                        <img src={profileImage} alt='profile image' className='border' style={{width: '169px' , height: '169px' , borderRadius : '50%' }}/>
                        <h2 className='fw-bold mx-auto text-capitalize' style={{fontSize: '17px'}}>{name}</h2> 
                    </div>
                    <div className='d-flex flex-column align-items-between justify-content-between' style={{marginTop : '33%' , height : '50vh'}}>
                        <Navbar className="">
                            <Container className='d-flex flex-column ' style={{gap : '31px'}}>
                                <Navbar.Brand href="#home" className='d-flex align-items-center' style={{gap : '19px'}}>
                                    <img
                                        alt="icon-product"
                                        src="/assets/img/product.png"
                                        width="24"
                                        height="24"
                                        className="d-inline-block align-top"
                                    />
                                    Products
                                </Navbar.Brand>
                                <Navbar.Brand href="#home" className='d-flex align-items-center' style={{gap : '19px'}}>
                                    <img
                                        alt="icon-bookmark"
                                        src="/assets/img/bookmark.png"
                                        width="12"
                                        height="15"
                                        className="d-inline-block align-top"
                                    />
                                    Favorites
                                </Navbar.Brand>
                                <Navbar.Brand href="#home" className='d-flex align-items-center' style={{gap : '19px'}}>
                                    <img
                                        alt="icon-bookmark"
                                        src="/assets/img/bookmark.png"
                                        width="12"
                                        height="15"
                                        className="d-inline-block align-top"
                                    />
                                    order list
                                </Navbar.Brand>
                            </Container>
                        </Navbar>
                        <button className={`border-0`} style={{backgroundColor:'#F2EAE1'}} onClick={logOut}>log out <img src='/assets/img/signOut.png' style={{width : '17px', marginLeft : '23px'}}/></button>
                    </div>
                </Col>
            {/* </Row> */}
        </Container>
    )
}

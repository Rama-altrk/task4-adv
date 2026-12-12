import { Link, useLoaderData } from "react-router-dom";
import CardMobile from "../components/CardMobile/CardMobile";
import { Pagination } from "react-bootstrap";
import type { MobileInterface } from "../interfaces";

export default function ItemsPage() {
    const data = useLoaderData<MobileInterface[]>()
    console.log(data)
    return (
        <div className="d-flex flex-column " style={{marginLeft : '18.75vw' , padding: '0 7.57%'}}>
            <input style={{marginTop : '1.67%' , marginBottom: '3.3%'}}/>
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
            <div className="d-grid" style={{gridTemplateColumns : 'repeat(4 , 1fr)' , gap: '40px'}}>
                {data.map(item =>{
                    return(
                        <CardMobile
                            key={item.id}
                            url={item.image}
                            name={item.name}
                            id={item.id}
                        />
                    )
                })}
            </div>
            {/* <CardMobile/> */}
            <Pagination className="mx-auto" style={{marginTop: '80px'}}>
                <Pagination.First />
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
                <Pagination.Last />
            </Pagination>
        </div>
    )
}

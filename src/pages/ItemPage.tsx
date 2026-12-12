import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import type { MobileInterface } from "../interfaces";
import { useLoaderData, useNavigate } from "react-router-dom";


export default function ItemPage() {
    const data = useLoaderData<MobileInterface>()
    console.log(data)
    const navigate = useNavigate()
    return (
        <div  style={{height : '100vh' , marginLeft : '18.75vw' , padding: '24px 4.44% 3.33%'}}>
            <MdOutlineKeyboardArrowLeft className="border border-black rounded-circle" 
                                        style={{width : '40px' , height : '40px' , padding: '10px' , marginBottom : '5.2%' }} 
                                        onClick={()=>{navigate(-1)}}
                                        />
            <div className="d-flex flex-column" style={{gap: '2.77vw'}}>
                <h2 className="fw-semibold" style={{fontSize : '60px'}}>{data.name}</h2>
                <img src={data.image} alt="mobile image" className="rounded-3 align-self-center" style={{width : '26vw' , height : '26vw' , maxHeight : '373px' , maxWidth : '373px' , objectFit : 'cover'}}/>
                <div className="d-flex justify-content-between gab-3">
                    <h2 className="fw-semibold" style={{fontSize: '60px'}}>Price: <span className="fw-medium" style={{fontSize: '40px' , color : '#8080808C'}}>{data.price}$</span></h2>
                    <h2 className="fw-semibold" style={{fontSize: '60px'}}>Added At: <span className="fw-medium" style={{fontSize: '40px' , color : '#8080808C'}}>{`${data.created_at.substring(8,10)}/${data.created_at.substring(5,7)}/${data.created_at.substring(0,4)}`}</span></h2>
                </div>
                <h2 className="fw-semibold align-self-center" style={{fontSize: '60px'}}>Updatet At: <span className="fw-medium" style={{fontSize: '40px' , color : '#8080808C'}}>{`${data.updated_at.substring(8,10)}/${data.updated_at.substring(5,7)}/${data.updated_at.substring(0,4)}`}</span></h2>
            </div>
        </div>
    )
}

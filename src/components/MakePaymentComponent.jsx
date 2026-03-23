import axios from "axios";
import { useState } from "react";
import { useLocation } from "react-router-dom"

const MakePaymentComponent=()=>{
    const {product}=useLocation().state ||{};
    console.log(product);

        const img_url="https://abraham59.alwaysdata.net/static/images/";

        let[phone,setPhone]=useState("")
        let[loading,setLoading]=useState("")
        let[error,setError]=useState("")
        let[success,setSucces]=useState("")

        const handleSubmit=async (e)=>{
            e.preventDefault();
            setError("")
            setSucces("")
            setLoading("please wait...")


            try {
                const data=new FormData() 
                data.append("amount",product.product_cost)
                data.append("phone",phone)

                const response=await axios.post("https://abraham59.alwaysdata.net/api/mpesa_payment", data,)
                console.log(response)


                if(response.status===200){
                    setLoading("")
                    setSucces(response.data.message)
                    setPhone("")

                }

            } catch (error) {
                setLoading("")
                setError(error.message)
                
            }


        }
    
    return(
        <div className="row justify-content-center mt-4">
            <h2>LIPA NA MPESA</h2>
            <div className="col-md-3">
                <img src={img_url+product.product_image} alt=""  className="rounded img-thumbnail"/>
            </div>
            <div className="col-md-3">
                <h3 className="text-dark">{product.product_name}</h3>

                <hr />
                <h6 className="text-warning">{loading}</h6>
                <h6 className="text-danger">{error}</h6>
                <h6 className="text-succes">{success}</h6>

                <form  onSubmit={handleSubmit}>

                    <input type="text" 
                     className="form-control" 
                     placeholder="enter amount"
                      readOnly
                      value={product.product_cost}/>
                    <br />

                    <input type="tel" 
                    className="form-control" 
                     placeholder="enter mpesa no NO 2547xxxxxxxxx" 
                     onChange={(e)=>{setPhone(e.target.value)}}
                     value={phone}/>
                    <br />

                    <button className="btn btn-dark">pay now</button>

                </form>
                <h5 className="text-primary">{product.product_category}</h5>
                <p className="text-muted">{product.product_description}</p>
                <h3 className="text-warning">{product.product_cost}</h3>
            </div>

        </div>
    )
}
export default MakePaymentComponent
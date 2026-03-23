import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const GetProductComponent = () => {

    let [products, setproducts] = useState([]);
    let [loading, setLoading] = useState("");
    let [error, setError] = useState("");
    //base url for images

    const img_url = "https://abraham59.alwaysdata.net/static/images/"

    let navigate = useNavigate()
    // creat function to fetch product from backend api

    const getproducts = async () => {
        setError("");
        setLoading("fetching product.please wait...");
        try {
            const response = await axios.get("https://abraham59.alwaysdata.net/api/get_products")
            console.log(response);

            if (response.status === 200) {
                setLoading("")
                setproducts(response.data);
            }
        } catch (error) {
            setLoading("")
            setError(error.message)
        }

    };

    useEffect(() => {
        getproducts();
    }, [])


    return (
        <div className="row">
            <h3>available product</h3>
            <h6 className="text-warning">{loading}</h6>
            <h6 className="text-danger">{error}</h6>



            {products.map((product) => (
                <div className="col-md-3 justify-content-center mb-4">
                    <h2 className="tex-center text-info bg-dark">get_products</h2>
                    <div className="card  shadow card-margin">
                        <img src={img_url + product.product_image} alt="" className="product_img mt-4" />
                        <div className="card-body">
                            <h5 className="mt-2"> {product.product_name}</h5>
                            <p className="text-muted">{product.product_description}</p>
                            <b className="text-warning">{product.product_cost}</b>
                            <br />
                            <br />
                            <button className="btn btn-dark"
                                onClick={() => {
                                    navigate("/makepayment", { state: { product } })
                                }}>purchase now</button>
                        </div>
                    </div>

                </div>
            ))}

        </div>
    )
}
export default GetProductComponent
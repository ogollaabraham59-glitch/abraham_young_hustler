import axios, { Axios } from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const SigninComponent = () => {
    let [email, updateEmail] = useState("")
    let [password, updatePassword] = useState("")

    //loading state variable

    let [loading, updateLoading] = useState("")
    let [success, updateSuccess] = useState("")
    let [error, updateError] = useState("")

    //use navigate hook to outomaticaly navigate to home component
    let navigator = useNavigate()

    const handlesubmit = async (e) => {
        e.preventDefault()

        updateError("")
        updateSuccess("")
        updateLoading("please wait...")

        try {
            //create form data
            const user_data = new FormData();
            user_data.append("email", email);
            user_data.append("password", password);

            //get responsense from server after sendind data

            const response = await axios.post("https://abraham59.alwaysdata.net/api/signin", user_data)
            console.log(response)
            if (response.data.user) {
                updateSuccess = (response.data.message)
                updateLoading("")


                //to save usert data after loading
                localStorage.setItem("user",JSON.stringify(response.data.user))

                //reroute to home page

                navigator("/")
            } else {
                updateError(response.data.message)
                updateLoading("")
            }

        } catch (error) {
            updateError(error.message)
            updateLoading("");

        }




    }




    return (
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h2>signin</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>

                <form onSubmit={handlesubmit}>
                    <input type="text"
                        className="form-control"
                        placeholder="Enter Username"
                        required
                        value={email}
                        onChange={(e) => { updateEmail(e.target.value) }} />
                    <br />
                    <input type="password"
                        className="form-control"
                        placeholder="enter password"
                        required
                        value={password}
                        onChange={(e) => { updatePassword(e.target.value) }} />
                    <br />
                    <button className="btn btn-info">signin</button>
                    <br />
                    <Link to="/signin">Dont have an account ? signup</Link>

                </form>
            </div>

        </div>
    )
}
export default SigninComponent
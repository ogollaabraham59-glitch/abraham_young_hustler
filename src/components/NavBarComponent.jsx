import { Link } from "react-router-dom"

const NavBarComponent = () => {
    return (
        <nav className="navbar navbar-expand-lg">
            <Link className="navbar-brand" to="/">Young_Hustler</Link>
            <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarcollapse" >
                <span className="navbar-toggle-icon"></span>

            </button>

            <div className="collapse navbar-collapse" id="navbarcollapse">
                <div className="navbar-nav">

                    <Link className="nav-link" to="/">Home </Link>
                            
                    <Link className="nav-link" to="addproduct"> addproduct</Link>

                </div>
                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="signin">signin</Link>
                    <Link className="nav-link" to="signup">signup</Link>

                </div>

            </div>


        </nav>
    )

}
export default NavBarComponent;
import './App.css';
import"bootstrap/dist/css/bootstrap.min.css";
import"bootstrap/dist/js/bootstrap.min.js";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import GetProductComponent from "./components/GetProductComponent"
import NavBarComponent from "./components/NavBarComponent"
import AddProductComponent from './components/AddProductComponent';
import SigninComponent from "./components/SigninComponent"
import SignUpComponent from "./components/SignUpComponent"


const App = () => {
  return ( 
    <BrowserRouter>
      <div className="container-fluid">

      <div className="App">
        <NavBarComponent/>
        <header className="App-header">
          <h1>YOUNG HUSTLER</h1>
        </header>
      </div>

    <Routes>
      <Route path='/' element={<GetProductComponent/>} />
      <Route path='/addproduct' element={<AddProductComponent/>} />
      <Route path='/signin' element={<SigninComponent/>} />
      <Route path='/signup' element={<SignUpComponent/>} />

    </Routes>
    </div>
    </BrowserRouter>
   );
}
 
export default App;
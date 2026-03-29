import { BrowserRouter,Route, Routes} from "react-router-dom";
import Home from "../src/pages/Home";
import Enquiry from "./pages/Enquiry";
import Dashboard from "./pages/Dashboard";
import "./App.css";


function App(){
  return(
    <>
   <BrowserRouter>
  <Routes>
   <Route path="/" element={<Home/>}></Route>
   <Route path="/enquiry" element={<Enquiry/>}></Route>
   <Route path="/dashboard" element={<Dashboard/>}></Route>

  </Routes>
   </BrowserRouter>
    </>
  )
}
export default App;
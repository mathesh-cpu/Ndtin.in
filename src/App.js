
import { Route,  Routes } from 'react-router-dom';
import './App.css';
import { Navbar } from './components/Navbar';
import { Home } from "./pages/home";
import { Services } from "./pages/services";
import { ForTraining } from "./pages/for_training";
import { ContactUs } from "./pages/contact_us";
import { AboutUs } from "./pages/about_us";


function App() {
  return (
    <div className="App">
   
     <Navbar/>
     
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/for_training" element={<ForTraining/>}/>
      <Route path="/contact_us" element={<ContactUs/>}/>
      <Route path="/about_us" element={<AboutUs/>}/>
     </Routes>
    
     
    </div>
  );
}

export default App;

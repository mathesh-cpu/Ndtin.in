import React from 'react'
import "./services.css"
import { Footer } from './footer';   
import { Link } from 'react-router-dom';     

export const Services = () => {
  return (
    <div className='Container'>
    <div className='ins-heading'>
         <h1>OUR INSPECTIONS</h1>
  </div>

  <div className='ins-lists'>
   <h2>Third Party Inspection/</h2>
     </div>

     <div className='serv_image'>
          <img src="./images/img4.png" alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Consequuntur, ducimus. Corrupti est beatae officia aspernatur,
          ea sit dicta expedita possimus aliquam fugiat alias a,
           dolorem eaque doloribus saepe reprehenderit odit dolor quia ad unde! Quos,
         facilis? Officiis error aperiam dolores impedit nam dolor repudiandae odit facere,
          eius ex? Voluptatum, laborum?</p>
  </div>
 
  <div className='ins-lists'>
   <h2>Audit Inspection/</h2>
     </div>

  <div className='serv_image'>
          <img src="./images/img4.png" alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Consequuntur, ducimus. Corrupti est beatae officia aspernatur,
          ea sit dicta expedita possimus aliquam fugiat alias a,
           dolorem eaque doloribus saepe reprehenderit odit dolor quia ad unde! Quos,
         facilis? Officiis error aperiam dolores impedit nam dolor repudiandae odit facere,
          eius ex? Voluptatum, laborum?</p>
  </div>

  
 
 
 <div className='ins-lists'>
   <h2>Calibration/</h2>
     </div>
 
     <div className='serv_image'>
          <img src="./images/img4.png" alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Consequuntur, ducimus. Corrupti est beatae officia aspernatur,
          ea sit dicta expedita possimus aliquam fugiat alias a,
           dolorem eaque doloribus saepe reprehenderit odit dolor quia ad unde! Quos,
         facilis? Officiis error aperiam dolores impedit nam dolor repudiandae odit facere,
          eius ex? Voluptatum, laborum?</p>
  </div>
  
 <div className='ins-lists'>
   <h2>Manpowers/</h2>
     </div>

     <div className='serv_image'>
          <img src="./images/img4.png" alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Consequuntur, ducimus. Corrupti est beatae officia aspernatur,
          ea sit dicta expedita possimus aliquam fugiat alias a,
           dolorem eaque doloribus saepe reprehenderit odit dolor quia ad unde! Quos,
         facilis? Officiis error aperiam dolores impedit nam dolor repudiandae odit facere,
          eius ex? Voluptatum, laborum?</p>
  </div>
  <span className='ins-p'>
    
 </span>

       <div className='UI-image'>
            <img src="./images/tools2.png" alt="" />
             <Link to="/Contact_us" className="know-more-btn">
        Know More <img className='arrow' src="./images/arrow_icon.png" alt="" /></Link>
      </div>
      
     


   <div className='footer-div'>
      <Footer/>
      </div>
  </div>
    
  );
}

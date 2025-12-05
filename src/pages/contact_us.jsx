import React from 'react'
import "./contact_us.css"
import { BsTelephoneFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { Footer } from './footer';   


export const ContactUs = () => {
  return (
    
    <div className='contact-container'>
          <div className='contact-left'>
                 <h1>Feel free to contact us!</h1>
                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br/>
                   Autem adipisci consequatur dignissimos, <br/>
                  iusto aspernatur similique?</p>
                  <hr/>
                  <div className="contact-info">
                  <span><BsTelephoneFill /></span><h1>Phone</h1>
                 
                  </div>
                  
                  <div className='info'>
                 <h2>+91 90922 29196</h2>
                 </div>
                 <div className='contact-info'>
                   <span><MdEmail /></span><h1>Email Id</h1>
                 </div>
                 <div className='info'>
                 <h2>ndtin.in@gmail.com</h2>
                 <hr/>
                 </div>
         </div>
      <form action='https://formsubmit.co/5a80b31c5d2b17d02bf3f4e13f70da6d' method='POST' className='contact-right'>
        <div className='contact-right-title'>
          <h2>Get in touch</h2>
          <hr/>
        </div>
        <input type="text" name="name" placeholder="Your name" className='contact-inputs' required />
        <input type="email" name="email" placeholder="Your email" className='contact-inputs' required />
        <input type="text" name="Mobile_no" placeholder="Mobile number" className='contact-inputs' required/>
        <textarea name='message' placeholder='Your message' className='contact-inputs'></textarea>
        <input type="hidden" name="_captcha" value="false"/>
        <input type="hidden" name="_template" value="table"/>
        <input type="hidden" name="_next" value="http://localhost:3001/"/>
        <button type='submit'>Submit </button>     
        
         </form>
       <div className='footer-div'>
             <Footer/>
             </div>
    </div>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
   
  );
}

import React from 'react'
import "./for_training.css"
import { Footer } from './footer';   

export const ForTraining = () => {
  return (
    <div className='Container'>
     
 <div className='inst-heading'>
         <h1>OUR TRAINING PROGRAMS</h1>
  </div>
             <div className="card-cont">
      <div className="flip-card">
        <div className="flip-inner">
          <div className="flip-front">
            <h2>Conventional</h2>
          </div>
          <div className="flip-back">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Atque saepe quam odio quas excepturi cupiditate est deserunt laboriosam in quidem, nostrum asperiores 
              dicta eligendi voluptatem inventore dolore itaque suscipit quisquam minus fuga esse, id distinctio fugiat?
               Consequuntur magnam perspiciatis amet officia ipsa fugiat quas harum, commodi quia labore velit at?</p>
          </div>
        </div>
      </div>

      <div className="flip-card">
        <div className="flip-inner">
          <div className="flip-front">
            <h2>Advanced</h2>
          </div>
          <div className="flip-back">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Atque saepe quam odio quas excepturi cupiditate est deserunt laboriosam in quidem, nostrum asperiores 
              dicta eligendi voluptatem inventore dolore itaque suscipit quisquam minus fuga esse, id distinctio fugiat?
               Consequuntur magnam perspiciatis amet officia ipsa fugiat quas harum, commodi quia labore velit at?</p>
          </div>
        </div>
      </div>

      <div className="flip-card">
        <div className="flip-inner">
          <div className="flip-front">
            <h2>QA/QC</h2>
          </div>
          <div className="flip-back">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Atque saepe quam odio quas excepturi cupiditate est deserunt laboriosam in quidem, nostrum asperiores 
              dicta eligendi voluptatem inventore dolore itaque suscipit quisquam minus fuga esse, id distinctio fugiat?
               Consequuntur magnam perspiciatis amet officia ipsa fugiat quas harum, commodi quia labore velit at?</p>
          </div>
        </div>
      </div>
    </div>
 <div className='footer-div'>
      <Footer/>
      </div>
</div>
  
  )
}

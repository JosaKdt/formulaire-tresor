import React from  "react";
import './home.scss';
import  video  from '../../Assets/video(1).mp4'; // Assuming you have a video file in the Assets folder


const Home = () => {
  return (
     <section className="home">
        
        <video src={video}  muted autoPlay loop type ="video/mp"></video>
        <div className="overlay"></div>


            
      

      </section>
      )
      }
      export default Home;
     
        
      
      
      
      
     
      




    

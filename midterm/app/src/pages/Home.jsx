import React from "react";
import left from "../assets/homeL.jpeg";
import right from "../assets/HomerR.jpeg";
import back from "../assets/Health-foods-ppt-backgrounds.jpg"



const Home = () => {
  return ( <div className="d-flex align-items-center justify-content-between text-center p-5"  style={{
                 minHeight: "100vh",
                 width: "100%",
                 backgroundImage: `url(${back})`,
                 backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                 padding: "20px"
              }}>
   
  
    {/* Center Text */}
    <div className="flex-grow-1 px-4">
      <h1>Welcome to Recipe Share</h1>
      <p>Welcome to Recipe Share – your go-to place for discovering and sharing delicious recipes! Whether you're a kitchen pro or just starting out. Upload your own recipes with ingredients, steps, and photos, or explore dishes shared by others. Save your favorites and enjoy</p>
    </div>
  </div>



  );
};

export default Home;
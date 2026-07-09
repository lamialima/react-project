import amazon from "../assets/amazon.png";
import flipkart from "../assets/flipkart.png";
import shoe_image from "../assets/shoe_image.png";



const HeroSection = () => {


  return (
    <main className="hero container">
    <div className="hero-content">
        <h1>YOUR FEET 
DESERVE
THE BEST</h1>

<p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
   
   <div className="hero-btn">
        <button>Shop Now</button>
        <button className="sceondary-btn">Categorey</button>

    </div>
    <div className="shopping">
        <p>Also Available On</p>
    </div>
    <div className="hero-icon">
<img src={amazon} alt="amazon-logo" />
<img src={flipkart} alt="flipkart-logo" />
    </div>
   
   
   
    </div>

    
    <div className="hero-image">
        <img src={shoe_image} alt="Shoe" />
    </div>
    </main>
  )

  ;
};

export default HeroSection;
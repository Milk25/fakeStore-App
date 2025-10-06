import React from "react";
// import './Gear.css';
import GearComponent from "../components/GearComponent"; // Ensure this exists
import hookImage1 from '../components/image/img16.jpeg'; // adjust path based on file location
import hookImage2 from "../components/image/img8.jpeg";
import hookImage3 from "../components/image/img9.jpeg";
const Gear = () => {
  return (
    <div>
      <h1 className="example">Gear</h1>
      <div className="container">
        <img
          src="https://www.meltontackle.com/media/catalog/product/cache/3b33f655f332776272e8ce6ea79c7638/s/h/shimano-borona-tackle-bag-2024-front-v2.jpg"
          alt="Shimano Tackle Bag"
          style={{ maxWidth: "100%", height: "auto", marginRight: "20px" }}
        />
        <img
          src={hookImage1}
          alt="bunch of hooks"
          style={{ maxWidth: "100%", height: "auto" }}
        />
        <img src={hookImage2}
        alt=""
        style={{maxWidth: "100%", height: "auto"}}
        />
        <img src={hookImage3}
        alt=""
        style={{maxWidth: "100%", height: "auto"}}
        />
      </div>
      <GearComponent />
    </div>
  );
};

export default Gear;

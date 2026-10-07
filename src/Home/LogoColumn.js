import React, { useState, useEffect } from 'react';
import logosmall from "../images/Rectangle.svg";
import eonmovImg from "../images/Eonmov.png";
import chaiTheoryImg from "../images/Chaitheory.png";
import digitalEngineImg from "../images/digitaengine.png";

const banners = [
  {
    id: 1,
    name: "Sri Star Gold Company",
    imageUrl: "https://media.aslikahani.com/advertisements/sristar_horizontal.jpg",
    linkUrl: "https://stargoldcompany.com"
  },
  {
    id: 2,
    name: "EonMov",
    imageUrl: eonmovImg,
    linkUrl: "https://eonmov.com"
  },
  {
    id: 3,
    name: "Chai Theory",
    imageUrl: chaiTheoryImg,
    linkUrl: "https://chaitheory.com"
  },
  {
    id: 4,
    name: "Digital Engine",
    imageUrl: digitalEngineImg,
    linkUrl: "https://chaitheory.com"
  }
];

function LogoColumn() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const currentBanner = banners[currentIndex];

  return (
    <nav>
      <div className='container'>
        <div className='header-main'>
          <div className='grid-view-card'>
            <div className='logo-img'>
              <a href='/'><img src={logosmall} className="img-fluid" alt="logo" ></img></a>
              <h2>Asli <span>Kahani</span></h2>
            </div>
          </div>
          <div className='banner-header'>
            <a href={currentBanner.linkUrl} target='_blank' rel='noopener noreferrer'>
              <img
                className='img-fluid'
                src={currentBanner.imageUrl}
                alt={currentBanner.name}
                style={{
                  transition: 'opacity 0.3s ease-in-out',
                  opacity: fade ? 1 : 0
                }}
              />
            </a>
          </div>
        </div>
      </div>
    </nav >
  );
}

export default LogoColumn;


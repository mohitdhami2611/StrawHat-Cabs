import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import img1 from '../../assets/img (1).jpeg';
import img2 from '../../assets/img (2).jpg';
import img3 from '../../assets/img (6).png';
import img4 from '../../assets/img (7).png';
import img5 from '../../assets/img (8).png';
import img6 from '../../assets/img (9).png';

const CARDS = [
  { id: 1, src: img1, alt: 'img1' },
  { id: 2, src: img2, alt: 'img2' },
  { id: 3, src: img3, alt: 'img3' },
  { id: 4, src: img4, alt: 'img4' },
  { id: 5, src: img5, alt: 'img5' },
  { id: 6, src: img6, alt: 'img6' },
];

const Cards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // --- Helper Functions ---
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % CARDS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? CARDS.length - 1 : prevIndex - 1
    );
  };

  const cardAngle = 360 / CARDS.length;
  // The radius of the carousel circle in 3D space
  const radius = 350; 

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-[radial-gradient(circle,rgba(217,254,255,1)_0%,rgba(148,187,233,1)_100%)] text-amber-600 overflow-hidden pb-30">
      <h1 className="text-3xl font-bold mb-28">OFFERS & PERKS</h1>
      <div className="relative w-full max-w-lg h-80 flex items-center justify-center">
        {/* The perspective container creates the 3D space */}
        <div className="w-64 h-80" style={{ perspective: '1000px' }}>
          {/* The rotating element that holds all the cards */}
          <div
            className="w-full h-full relative transition-transform duration-700 ease-in-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(-${currentIndex * cardAngle}deg)`,
            }}
          >
            {CARDS.map((card, index) => (
              <div
                key={card.id}
                className="absolute w-60 h-80 top-0 left-2 rounded-lg overflow-hidden shadow-2xl"
                style={{
                  transform: `rotateY(${index * cardAngle}deg) translateZ(${radius}px)`,
                  // Add backface visibility to hide the back of the cards when they are turned away
                  backfaceVisibility: 'hidden',
                }}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* --- Navigation Buttons --- */}
        <button
          onClick={handlePrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors z-10"
        >
          <FaChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors z-10"
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default Cards;
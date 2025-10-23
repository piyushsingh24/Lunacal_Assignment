import { useState } from "react";
import building from "../assets/building.webp";
import { FaQuestionCircle } from "react-icons/fa";
import { FaArrowCircleRight } from "react-icons/fa";
import { FaArrowCircleLeft } from "react-icons/fa";

const GalleryWidget = () => {
  // apply 4 images bydefalut
  const [images, setImages] = useState(Array.from({ length: 4 }).map(() => building));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [publicPath, setPublicPath] = useState('/building.webp');

  //   // If publicPath points to a file in the public folder (starts with '/'), use it.
  //   let newUrl;
  //   if (publicPath && publicPath.trim().startsWith('/')) {
  //     newUrl = publicPath.trim();
  //   } else {
  //     newUrl = `https://via.placeholder.com/150/${Math.floor(Math.random() * 0xffffff)
  //       .toString(16)
  //       .padStart(6, "0")}/FFFFFF?text=New`;
  //   }

  //   // Append the new image and move the slider to show it.
  //   setImages((prev) => {
  //     const next = [...prev, newUrl];
  //     // log for debugging
  //     console.log('Adding image', newUrl, 'new length', next.length);
  //     // schedule index update on next tick
  //     setTimeout(() => {
  //       setCurrentIndex(next.length - 1);
  //     }, 0);
  //     return next;
  //   });
  // };

  const handleScroll = (direction) => {
    if (direction === "left" && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else if (direction === "right" && currentIndex < images.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="bg-[#2b2b2b] p-4 rounded-2xl shadow-md mx-auto flex overflow-hidden">
      {/* Sidebar with question mark + grid */}
      <div className="flex flex-col justify-between items-center w-[5%] h-28 min-w-[50px]">
        <FaQuestionCircle
          className="text-gray-300 text-2xl mb-4 cursor-pointer hover:text-white transition-colors"
          aria-label="Help"
        />
        <div className="grid grid-cols-2 gap-1 rounded-lg">
          {Array.from({ length: 6 }).map((_, idx) => (
            <button
              key={idx}
              className="w-2 h-2 rounded-sm bg-[#3a3a3a] hover:bg-[#6b6b6b] shadow-sm transition-transform hover:scale-105"
              aria-label={`Indicator ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Gallery Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 gap-4">
          <div className="bg-[#141414] px-10 py-3 rounded-xl text-white text-md font-semibold shadow-inner select-none">
            Gallery
          </div>

          {/* Add Image + Navigation Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setImages((prev) => {
                  const next = [...prev, building];
                  setTimeout(() => setCurrentIndex(next.length - 1), 0);
                  return next;
                });
              }}
              className="relative px-5 py-2 text-sm font-semibold text-white rounded-full 
              bg-gradient-to-r from-[#1e1e1e] to-[#535353] shadow-[0_4px_12px_rgba(0,0,0,0.4)]
              transition-all select-none overflow-hidden group"
            >
              <span className="relative z-10">+ ADD IMAGE</span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-white rounded-full blur-md" />
            </button>

            <button
              onClick={() => handleScroll("left")}
              disabled={currentIndex === 0}
              className={`w-9 h-9 flex items-center justify-center rounded-full shadow text-white text-sm transition-all ${currentIndex === 0
                ? "bg-[#111]/60 cursor-not-allowed opacity-50"
                : "bg-[#1e1e1e] hover:bg-[#3a3a3a]"
                }`}
            >
              <FaArrowCircleLeft />
            </button>

            <button
              onClick={() => handleScroll("right")}
              disabled={currentIndex >= images.length - 1}
              className={`w-9 h-9 flex items-center justify-center rounded-full shadow text-white text-sm transition-all ${currentIndex >= images.length - 1
                ? "bg-[#111]/60 cursor-not-allowed opacity-50"
                : "bg-[#1e1e1e] hover:bg-[#3a3a3a]"
                }`}
            >
              <FaArrowCircleRight />
            </button>
          </div>
        </div>

        {/* Image Slider */}
        <div className="relative overflow-hidden rounded-xl">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 160}px)`, // 150px img + 10px gap
            }}
          >
            {images.map((url, index) => (
              <div
                key={index}
                className="relative flex-shrink-0 w-36 h-36 mr-4 rounded-[22px] overflow-visible group"
              >
                {/* Image wrapper allows overflow so hover can escape the bounds */}
                <div className="w-full h-full rounded-[22px] overflow-visible">
                  <img
                    src={url}
                    alt={`Gallery image ${index + 1}`}
                    className={`w-36 h-36 object-cover rounded-[22px] 
                      transform transition duration-300 ease-out 
                      grayscale group-hover:grayscale-0 
                      group-hover:scale-110 group-hover:-translate-y-2 
                      group-hover:rotate-3 shadow-sm group-hover:shadow-2xl cursor-pointer`}
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryWidget;

import React from "react";

function FlipCard({ image, question, answer, flipped, onFlip, slideDirection }) {
  return (
    <div
      className={`w-[600px] h-[400px] sm:w-[800px] sm:h-[520px] perspective cursor-pointer transition-transform duration-500 ${
        slideDirection === "left"
          ? "animate-slide-left"
          : slideDirection === "right"
          ? "animate-slide-right"
          : ""
      }`}
      onClick={onFlip}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
          flipped ? "rotate-y-180" : ""}`}
      >

      <div className="absolute w-full h-full bg-white rounded-lg shadow-md backface-hidden flex items-center justify-around px-4">
  <p className="text-xl font-semibold text-gray-800 text-left mr-0">
    {question}
  </p>
  <img
    src={image}
    alt="Molecule"
    className="w-1/2 h-auto object-contain max-h-[80%]"
  />
</div>


        <div className="absolute w-full h-full flex items-center justify-center text-2xl font-semibold  rounded-lg shadow-md rotate-y-180 backface-hidden px-4 text-center">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default FlipCard;

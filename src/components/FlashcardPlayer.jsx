import React, { useState, useEffect, useRef } from "react";
import FlipCard from "./FlipCard";
import { FaArrowLeft, FaArrowRight, FaPlay, FaPause } from "react-icons/fa";

const flashcards = [
  {
    image: "/public/images/methane.png",
    question: "Name this:",
    answer: "Methane (CH₄)",
  },
  {
    image: "/public/images/ehtane.png",
    question: "Name this:",
    answer: "Ethene (C₂H₄)",
  },
  {
    image: "/public/images/propane.png",
    question: "Name this:",
    answer: "Propanoic Acid",
  },
];

function FlashcardPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [slideDirection, setSlideDirection] = useState("");
  const timeoutRef = useRef(null);

  const handleFlip = () => setFlipped((prev) => !prev);

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setSlideDirection("left");
      setCurrentIndex((prev) => prev + 1);
      setFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSlideDirection("right");
      setCurrentIndex((prev) => prev - 1);
      setFlipped(false);
    }
  };

  const toggleAutoplay = () => setIsAutoplay((prev) => !prev);

  useEffect(() => {
    if (!isAutoplay) return;

    setFlipped(false);
    const questionTimeout = setTimeout(() => {
      setFlipped(true);

      timeoutRef.current = setTimeout(() => {
        setSlideDirection("left");
        if (currentIndex < flashcards.length - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setCurrentIndex(0); 
        }
      }, 3000);
    }, 3000);

    return () => {
      clearTimeout(questionTimeout);
      clearTimeout(timeoutRef.current);
    };
  }, [isAutoplay, currentIndex]);

  return (
    <div className="flex flex-col items-center justify-center text-center relative">
     
      <div className="text-gray-800 mb-2 text-lg font-medium">
        {currentIndex + 1} / {flashcards.length}
      </div>

      <div className="text-2xl font-bold text-black-700 hover:text-indigo-500 hover:cursor-pointer mb-6">
        Organic Chemistry
      </div>

      <FlipCard
        key={currentIndex}
        image={flashcards[currentIndex].image}
        question={flashcards[currentIndex].question}
        answer={flashcards[currentIndex].answer}
        flipped={flipped}
        onFlip={handleFlip}
        slideDirection={slideDirection}
      />

       {isAutoplay && (
        <div className="mt-2 text-sm text-green-600 font-medium">
          Autoplay is on
        </div>
      )}
    <div className="flex justify-between gap-5">  

      
 
      <div className="flex gap-10 mt-6 text-2xl text-gray-700">
        <button onClick={handlePrev} disabled={currentIndex === 0} className="rounded-full border-2 border-black-700 p-2">
          <FaArrowLeft className={currentIndex === 0 ? "opacity-30  cursor-not-allowed" : "hover:text-black-500"} />
        </button> </div>

<div className=" mt-7 ml-1 left-2">
        <button
          onClick={toggleAutoplay}
          className="items-center gap-2 text-black bg-white-500  px-4 py-4  rounded-full shadow-md"
        >
          {isAutoplay ? <FaPause /> : <FaPlay />}       
        </button>
      </div>


        <div className="flex gap-10 mt-6 text-2xl text-gray-700">
        <button onClick={handleNext} disabled={currentIndex === flashcards.length - 1} className="rounded-full border-2 border-black-700 p-2" >
          <FaArrowRight className={currentIndex === flashcards.length - 1 ? "opacity-30 rounded-full border-2 border-black-500 cursor-not-allowed" : "hover:text-black-500"} />
        </button>
      </div>
        </div>  
 </div>
  );
}

export default FlashcardPlayer;

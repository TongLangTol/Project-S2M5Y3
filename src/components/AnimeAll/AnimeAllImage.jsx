import React, { useState } from 'react';
import { FaFire } from "react-icons/fa";
import A1 from "../../assets/AnimeAllImage/im1.jpg";
import A2 from "../../assets/AnimeAllImage/im2.jpg";
import A3 from "../../assets/AnimeAllImage/im3.jpg";
import A4 from "../../assets/AnimeAllImage/im4.jpg";
import A5 from "../../assets/AnimeAllImage/im5.jpg";
import A6 from "../../assets/AnimeAllImage/im6.jpg";
import A7 from "../../assets/AnimeAllImage/im7.jpg";
import A8 from "../../assets/AnimeAllImage/im8.jpg";
import A9 from "../../assets/AnimeAllImage/im9.jpg";
import A10 from "../../assets/AnimeAllImage/im10.jpg";
import A11 from "../../assets/AnimeAllImage/im11.jpg";
import A12 from "../../assets/AnimeAllImage/im12.jpg";
import A13 from "../../assets/AnimeAllImage/TheFool.jpg";
import A14 from "../../assets/AnimeAllImage/TheWitcher.jpg";
import A15 from "../../assets/AnimeAllImage/TheMoon.jpg";
import A16 from "../../assets/AnimeAllImage/TheStar.jpg";
import A17 from "../../assets/AnimeAllImage/TheDermit.jpg";
import A18 from "../../assets/AnimeAllImage/TheEmpress.jpg";

const AnimeCards = [
    {
      id: 1,
      title: "The Star",
      image: A1,
      followers: 78,
    },
    {
      id: 2,
      title: "The Heermit",
      image: A2,
      followers: 89,
    },
    {
      id: 3,
      title: "The Moon",
      image: A3,
      followers: 69,
    },
    {
      id: 4,
      title: "The Broken",
      image: A4,
      followers: 55,
    },
    {
      id: 5,
      title: "The Chariot",
      image: A5,
      followers: 543,
    },
    {
      id: 6,
      title: "King Of Cups",
      image: A6,
      followers: 433,
    },
    {
      id: 7,
      title: "Page Of Wands",
      image: A7,
      followers: 543,
    },
    {
      id: 8,
      title: "The Magician",
      image: A8,
      followers: 433,
    },
    {
      id: 9,
      title: "The Judgment",
      image: A9,
      followers: 543,
    },
    {
      id: 10,
      title: "The Sun",
      image: A10,
      followers: 433,
    },
    {
      id: 11,
      title: "The Lover",
      image: A11,
      followers: 543,
    },
    {
      id: 12,
      title: "Seer",
      image: A12,
      followers: 433,
    },
   {
         id: 13,
         title: "The Fool",
         image: A13,
         followers: 798,
       },
       {
         id: 14,
         title: "The Witcher",
         image: A14,
         followers: 689,
       },
       {
         id: 15,
         title: "The Moon",
         image: A15,
         followers: 679,
       },
       {
         id: 16,
         title: "The Star",
         image: A16,
         followers: 554,
       },
       {
         id: 17,
         title: "The Dermit",
         image: A17,
         followers: 543,
       },
       {
         id: 18,
         title: "The Empress",
         image: A18,
         followers: 433,
       },
];
const AnimeCard = ({ searchTerm }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [showAll, setShowAll] = useState(false);
    const itemsPerPage = 12;
    const filteredAnime = AnimeCards.filter((item) =>
    item.title.toLowerCase().includes((searchTerm || "").toLowerCase())
  );

  const visibleAnime = showAll
  ? filteredAnime
  : filteredAnime.slice(0, itemsPerPage);
  return (
    <div>
        <section className="py-10 bg-primary text-white">
            <div className="container">
                {/*Header Section*/}
                <div className="flex justify-between">
                    <h2 className="text-3xl font-bold">
                        All Anime Card</h2>
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="bg-gray-400/50 text-white rounded-xl px-4 py-2"
                        >
                            {showAll ? "Show Less" : "View All"}
                        </button>
                </div>
                {/*Main Section*/}
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-8">
                        {/*Anime*/}
                        {visibleAnime.map((item) => (
                            <div key={item.id}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-[150px] object-cover rounded-xl cursor-pointer"
                                    onClick={() => setSelectedImage(item)}
                                    />
                                    <div className="text-center">
                                        <p>{item.title}</p>
                                        <p className="flex items-center justify-center gap-1">
                                            <FaFire />
                                            <span>{item.followers}</span> followers
                                        </p>
                                    </div>
                                </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
        {selectedImage && (
            <div
                className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                onClick={() => setSelectedImage(null)}
            >
            <div
                className="relative bg-white text-black p-4 rounded-xl max-w-[90vw]"
                onClick={(e) => e.stopPropagation()}
                >
                {/* Image */}
                <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="max-w-[80vw] max-h-[70vh] rounded-lg object-cover"
                />

                {/* Title */}
                <h2 className="text-xl font-bold mt-3">
                    {selectedImage.title}
                </h2>

                {/* Followers */}
                <p className="flex items-center gap-2 mt-1 text-gray-700">
                    <FaFire />
                    {selectedImage.followers} followers
                </p>

                {/* Close button */}
                <button
                    className="absolute top-2 right-2 bg-black text-white px-3 py-1 rounded-full"
                    onClick={() => setSelectedImage(null)}
                >
                    ✕
                </button>
                </div>
            </div>
        )}
    </div>
  );
};

export default AnimeCard;
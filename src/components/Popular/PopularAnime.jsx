import React, { useState } from 'react';
import { FaFire } from "react-icons/fa";
import Anime from "../../assets/AnimeCard/TheFool.jpg";
import Anime1 from "../../assets/AnimeCard/TheWitcher.jpg";
import Anime2 from "../../assets/AnimeCard/TheMoon.jpg";
import Anime3 from "../../assets/AnimeCard/TheStar.jpg";
import Anime4 from "../../assets/AnimeCard/TheDermit.jpg";
import Anime5 from "../../assets/AnimeCard/TheEmpress.jpg";
import Anime6 from "../../assets/AnimeCard/WheelOfFortune.jpg";

const AnimeData = [
    {
      id: 1,
      title: "The Fool",
      image: Anime,
      followers: 798,
    },
    {
      id: 2,
      title: "The Witcher",
      image: Anime1,
      followers: 689,
    },
    {
      id: 3,
      title: "The Moon",
      image: Anime2,
      followers: 679,
    },
    {
      id: 4,
      title: "The Star",
      image: Anime3,
      followers: 554,
    },
    {
      id: 5,
      title: "The Dermit",
      image: Anime4,
      followers: 543,
    },
    {
      id: 6,
      title: "The Empress",
      image: Anime5,
      followers: 433,
    },
    {
      id: 7,
      title: "Wheel Of Fortune",
      image: Anime6,
      followers: 231,
    },
];
const PopularAnime = () => {
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const itemsPerPage = 6;
  const visibleAnime = showAll
    ? AnimeData
    : AnimeData.slice(0, itemsPerPage);

  return (
    <div>
        <section className="py-10 bg-primary text-white">
            <div className="container">
                {/*Header Section*/}
                <div className="flex justify-between">
                    <h2 className="text-3xl font-bold">
                        Popular Anime</h2>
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
                                  onClick={() => setSelectedAnime(item)}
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
                        {selectedAnime && (
                          <div
                            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                            onClick={() => setSelectedAnime(null)}
                          >
                            <div
                              className="relative bg-black text-white p-4 rounded-xl max-w-[90vw]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {/* Image */}
                              <img
                                src={selectedAnime.image}
                                alt={selectedAnime.title}
                                className="max-w-[80vw] max-h-[70vh] rounded-lg object-cover"
                              />

                              {/* Title */}
                              <h2 className="text-xl font-bold mt-3">
                                {selectedAnime.title}
                              </h2>

                              {/* Followers */}
                              <p className="flex items-center gap-2 mt-1 text-gray-400">
                                <FaFire />
                                {selectedAnime.followers} followers
                              </p>

                              {/* Close button */}
                              <button
                                className="absolute top-2 right-2 bg-black text-white px-3 py-1 rounded-full"
                                onClick={() => setSelectedAnime(null)}
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        )}
    </div>
  );
};

export default PopularAnime;
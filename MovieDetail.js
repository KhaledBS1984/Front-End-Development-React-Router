// src/components/MovieCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ id, title, description, posterURL, rating }) => {
  return (
    // Clicking anywhere on this card routes the user to /movie/:id
    <Link to={`/movie/${id}`} className="block no-underline">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col justify-between border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer">
        <div>
          <div className="relative">
            <img src={posterURL} alt={title} className="w-full h-72 object-cover" />
            <div className="absolute top-4 right-4 bg-yellow-400 text-slate-900 font-bold px-3 py-1 rounded-full shadow-md text-sm">
              ⭐ {rating.toFixed(1)}
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{description}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
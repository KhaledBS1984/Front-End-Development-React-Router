// src/components/MovieDetail.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';

const MovieDetail = ({ movies }) => {
  const { id } = useParams();
  
  // Find the matching movie based on the URL ID parameter parameter
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-800">404: Cinematic Record Not Found</h2>
        <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">Return to Home Catalog</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Header Bar Navigation back home */}
      <div className="bg-slate-900 text-white py-6 px-4 mb-8 shadow-md">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">🎬 {movie.title} Details</h1>
          <Link 
            to="/" 
            className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700 transition-colors"
          >
            ← Back to Catalog
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Cover Art Column */}
          <div className="md:col-span-1">
            <img src={movie.posterURL} alt={movie.title} className="w-full rounded-xl shadow-md object-cover h-96" />
          </div>
          
          {/* Metadata Text Details Column */}
          <div className="md:col-span-2 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-3xl font-black text-slate-800">{movie.title}</h2>
              <span className="bg-yellow-400 text-slate-900 font-bold px-3 py-1 rounded-full text-sm">⭐ {movie.rating}</span>
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Synopsis / Overview</h4>
            <p className="text-gray-600 text-base leading-relaxed mb-6">{movie.description}</p>
          </div>
        </div>

        {/* Video Trailer Section Layout */}
        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-md border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-slate-800">🎞️ Official Cinematic Trailer</h3>
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-inner border border-gray-200">
            <iframe
              width="100%"
              height="100%"
              src={movie.trailerEmbed}
              title={`${movie.title} Official Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
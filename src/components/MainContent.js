import React, { useState, useRef, useEffect } from 'react';
import featuredCoverImage from '../assets/images/FeaturedCoverImage.png';
import featuredTitleImage from '../assets/images/FeaturedTitleImage.png';
import playIcon from '../assets/icons/ICON - Play.png';
import Trending from './Trending';
import data from '../assets/data/data.json';
const MainContent = () => {
  const [selectedMovie, setSelectedMovie] = useState(data.Featured);
  const [mainMovie, setMainMovie] = useState(null);
  const videoRef = useRef(null);
  const [lastSeen, setLastSeen] = useState(null);
  function secondsToHuman(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
  
    const hDisplay = h > 0 ? `${h}h ` : '';
    const mDisplay = m > 0 ? `${m}min ` : '';
    const sDisplay = s > 0 ? `${s}s` : '';
  
    return `${hDisplay}${mDisplay}${sDisplay}`.trim();
  }
  

  useEffect(() => {
    const lastSeenIds = sessionStorage.getItem('lastSeenIds');
    if (lastSeenIds) {
      setLastSeen(JSON.parse(lastSeenIds));
    }
  },[])

  const movieSelected = (movie) => {
    setSelectedMovie(prev => ({
      ...movie,
      VideoUrl: selectedMovie?.VideoUrl || null,
    }));
    
    const currentLastSeenIds = sessionStorage.getItem('lastSeenIds');
    let lastSeenIds = currentLastSeenIds ? JSON.parse(currentLastSeenIds) : [];
    
    lastSeenIds = lastSeenIds.filter(id => id !== movie.Id);
    
    lastSeenIds.unshift(movie.Id);
    
    sessionStorage.setItem('lastSeenIds', JSON.stringify(lastSeenIds));
    
    setTimeout(() => {
      setSelectedMovie(prev => ({
        ...prev,
        VideoUrl: movie.VideoUrl
      }));
    }, 2000);
    console.log(movie);
  }

  useEffect(() => {
    if (videoRef.current && selectedMovie?.VideoUrl) {
      const playVideo = async () => {
        try {
          await videoRef.current.load();
          await videoRef.current.play();
        } catch (error) {
          console.log('Video play error:', error);
        }
      };
      playVideo();
    }
  }, [selectedMovie?.VideoUrl]);

  return (
    <div className="flex-1 w-full  h-screen pl-[118px] flex flex-col">
      <div
        className="flex-1 overflow-y-auto relative pb-10"
        style={{
          backgroundColor: selectedMovie?.VideoUrl ? '#040404' : 'transparent',
          backgroundImage: selectedMovie?.VideoUrl ? 'none' : `url(${featuredCoverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {selectedMovie?.VideoUrl ? <><video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={selectedMovie?.VideoUrl} type="video/mp4" />
        </video>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,black,transparent)]"></div>
        </> : <></>}


        <div className="relative z-10 h-full flex items-center">
          <div className="pr-16 max-w-4xl">
            <p className="text-[#858688] font-bold text-2xl tracking-[0.2em] mb-2">MOVIE</p>
            <img src={featuredTitleImage} alt="TV App Title" className="h-[70px] mb-4" />
            <div className="flex gap-5 text-white mb-1">
              <span className="text-2xl">
                {selectedMovie?.ReleaseYear}
              </span>
              <span className="text-2xl">
                {selectedMovie?.MpaRating}
              </span>
              <span className="text-2xl">
                {secondsToHuman(selectedMovie?.Duration)}
              </span>
            </div>
            <p className=" text-gray-200 mb-6  text-[30px] leading-none max-w-3xl">
              {selectedMovie?.Description}
            </p>
            <div className="flex gap-4">
              <button className="bg-white flex gap-2 w-[200px] justify-center rounded-full text-black items-center font-bold text-[30px] py-2 px-8 transition-colors">
                <img src={playIcon} alt="Play" className="h-5" />
                <span>Play</span>
              </button>
              <button className="bg-gradient-to-r from-[#2727F5] to-[#001671] flex gap-2 w-[200px] justify-center rounded-full text-white items-center font-bold text-[30px] py-2 px-8 transition-colors">
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className=" w-full mx-auto">
        <Trending onSelect={movieSelected} lastSeen={lastSeen} />
      </div>
    </div>
  );
};

export default MainContent;

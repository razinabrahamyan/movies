import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import dashboardIcon from '../assets/icons/Group 46.png';
import tvShowsIcon from '../assets/icons/Group 47.png';
import moviesIcon from '../assets/icons/Group 53.png';
import favoritesIcon from '../assets/icons/Group 54.png';
import searchIcon from '../assets/icons/ICON - Search.png';
import settingsIcon from '../assets/icons/Group 56.png';
import profile from '../assets/images/profile.png';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { id: 5, title: 'Search', icon: searchIcon, path: '/search' },
    { id: 1, title: 'Home', icon: dashboardIcon, path: '/' },
    { id: 6, title: 'TV Shows', icon: settingsIcon, path: '/tv-shows' },
    { id: 4, title: 'Movies', icon: favoritesIcon, path: '/movies' },
    { id: 3, title: 'Genres', icon: moviesIcon, path: '/genres' },
    { id: 2, title: 'Watch Later', icon: tvShowsIcon, path: '/watch-later' },
  ];

  return (
    <div className="fixed left-0 top-0 w-[118px]  px-[25px] bg-[#040404] hover:bg-transparent min-h-screen group hover:w-[270px] transition-all duration-300 ease-in z-50">
      <div className="mb-4 gap-4 mt-10 pl-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <img src={profile} alt="logo" className="w-[58px] h-[58px] rounded-full object-cover" />
        <p className="text-white text-[32px] font-bold">Daniel</p>
      </div>
      <div className="absolute z-[-1] pointer-events-none Sidebar-background left-0 top-0 bottom-0 w-screen opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        
      </div>
      
      <nav className="space-y-1.5 select-none">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`flex group items-center w-[68px] h-[68px] pl-[34px] group-hover:w-[312px] rounded-[41px] group-hover:rounded-[12px] gap-5 px-3 py-3 transition-all duration-300 ${
                isActive
                  ? 'bg-[#232A3F] text-white font-bold'
                  : 'text-white hover:bg-gray-700 hover:text-white'
              }`}
            >
              <img src={item.icon} alt={item.title} className="-translate-x-1/2 w-[28px] h-auto" />
              <span className="text-3xl max-w-0 group-hover:max-w-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none group-hover:pointer-events-auto">{item.title}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="absolute tracking-[0.2em] left-0 pl-[35px] flex flex-col gap-2 font-bold bottom-10 opacity-0 text-2xl group-hover:opacity-100 text-[#858688]">
        <Link className="hover:text-white transition-colors duration-300" to="/">LANGUAGE</Link>
        <Link className="hover:text-white transition-colors duration-300" to="/">GET HELP</Link>
        <Link className="hover:text-white transition-colors duration-300" to="/">EXIT</Link>
      </div>
    </div>
  );
};

export default Sidebar;

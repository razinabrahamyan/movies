import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import data from '../assets/data/data.json';

const Trending = ({onSelect, lastSeen}) => {
    console.log(lastSeen);
    const imageContext = require.context('../assets/images', false, /\.(png|jpe?g|svg)$/);
    
    const getImage = (imageName) => {
        return imageContext(`./${imageName}`);
    };

    const sortedTrending = data.TendingNow.sort((a, b) => {
        if (lastSeen && Array.isArray(lastSeen)) {
            const aIndex = lastSeen.indexOf(a.Id);
            const bIndex = lastSeen.indexOf(b.Id);
            
            if (aIndex !== -1 && bIndex !== -1) {
                return aIndex - bIndex;
            }
            
            if (aIndex !== -1) return -1;
            if (bIndex !== -1) return 1;
        }
        
        return new Date(b.Date) - new Date(a.Date);
    });
    

    return (
        <div className="W-full relative">
            <h2 className="text-[32px] select-none text-[#F1F1F1] absolute bottom-full left-2 pb-1">Trending Now</h2>
            <Swiper
                spaceBetween={10}
                slidesPerView={9}
                loop={true}
            >
                {sortedTrending.map((item) => (
                    <SwiperSlide key={item.Id} onClick={() => onSelect(item)}>
                        <div className="select-none shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                            <img 
                                src={getImage(item.CoverImage)} 
                                alt={item.Title} 
                                className="w-[170px] object-cover select-none"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                                }}
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Trending;

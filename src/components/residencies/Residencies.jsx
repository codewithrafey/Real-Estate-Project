import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import data from '../../utils/slider.json'

function Residencies() {
  const swiperRef = useRef(null)

  return (
    <div id='residencies' className="px-4 sm:px-12 md:px-24 xl:px-32 py-10">
      {/* Heading + Buttons */}
      <div className="flex justify-between mb-6">
        <div className="space-y-2">
          <h2 className="text-2xl text-amber-500 font-semibold">Best Choices</h2>
          <h1 className="text-4xl text-blue-900 font-bold">Popular Residencies</h1>
        </div>

        {/* Buttons */}
        <div className="flex items-end gap-3">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-10 h-10 text-xl flex items-center justify-center bg-gray-200 rounded cursor-pointer"
          >
            &lt;
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="w-10 h-10 text-xl flex items-center justify-center bg-white rounded shadow-md cursor-pointer"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        onSwiper={(swiper) => (swiperRef.current = swiper)} // 👈 yahan swiper instance ref me save ho raha
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {data.map((card, i) => (
          <SwiperSlide key={i}>
            <div className="pb-12 pt-6">
              <div className="bg-white overflow-hidden rounded-lg shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{card.name}</h3>
                  <div className="text-blue-600 font-bold">$ {card.price}</div>
                  <p className="text-gray-500 text-sm mt-2">{card.detail}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Residencies

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay , EffectCoverflow } from "swiper/modules";


const products = [
    {
        id: 1,
        image: "/imgs/download (34).jpg",
        title: "Product 1",
        price: 19.99
    },
    {
        id: 2,
        image: "/imgs/download (35).jpg",
        title: "Product 2",
        price: 29.99
    },
    {
        id: 3,
        image: "/imgs/download (36).jpg",
        title: "Product 3",
        price: 39.99
    },
    {
        id: 4,
        image: "/imgs/download (38).jpg",
        title: "Product 4",
        price: 49.99
    },
    {
        id: 5,
        image: "/imgs/download (40).jpg",
        title: "Product 5",
        price: 59.99
    }
];




function SwiperComponent() {
    return (
        <div className="featured">
            <h2>Our Featured Products</h2>
<Swiper
 modules={[Navigation, Autoplay, EffectCoverflow]}
  effect="coverflow"
  grabCursor={true}
  centeredSlides={true}
  slidesPerView={3}
  coverflowEffect={{
    rotate: 30,
    stretch: 0,
    depth: 120,
    modifier: 1,
    slideShadows:false,
  }}
  navigation
  autoplay={{
    delay: 1500,
  }}
  loop
>
  {products.map((item) => (
    <SwiperSlide key={item.id}>
      <div className="card">
        <img src={item.image} alt={item.title} />
        <h3>{item.title}</h3>
        <p>{item.price} SAR</p>
      </div>
    </SwiperSlide>
  ))}
</Swiper>
</div>
        
    )
}

export default SwiperComponent;
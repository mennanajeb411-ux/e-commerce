import Footer from "../components/footer";
import Navbar from "../components/navbar";
import SwiperComponent from "../components/swiper";
function Home({count, setcount, showcart, setshowcart}) {
    return (
        <>
        <Navbar count={count} showcart={showcart} setshowcart={setshowcart}/>
        <div className="img">
            <img src="/imgs/Neutral Collage Sale Web Banner.png" alt="Description" />
        </div>
       
       <SwiperComponent/>

       <div className="channel">
            <h2>Our Channel on youtube</h2>
            <div className="video">
               <iframe width="1035" height="582" src="https://www.youtube.com/embed/CwmKr-wkj1M" title="Dior Spring-Summer 2026 show" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </div>
        <Footer/>
</>

    )
}
export default Home;
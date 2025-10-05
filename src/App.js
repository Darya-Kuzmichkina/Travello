import style from "./styles/App.module.css";
import Offer from "./components/Offer.js";
import TopSelling from "./components/TopSelling.js";
import rome from './assents/rome.png'
import london from './assents/london.png'
import europe from './assents/europe.png'
import tv from "./assents/tv.svg";
import mic from "./assents/mic.svg";
import plane from "./assents/plane.svg";
import settings from "./assents/settings.svg";

import Header from "./components/Header";
function App() {
  const arrayObj = [
    { src: tv, title: "Calculated Weather", info: "Built Wicket longer admire do barton vanity itself do in it." },
    { src: plane, title: "Best Flights", info: "Engrossed listening. Park gate sell they west hard for the." },
    { src: mic, title: "Local Events", info: "Barton vanity itself do in it. Preferd to men it engrossed listening. " },
    { src: settings,title: "Customization",info: "We deliver outsourced aviation services for military customers"},
  ];
  const arrayObjTop = [
     { src: rome, title: "Rome, Italty", price: "$5,42k", time:'10 Days Trip' },
    { src: london, title: "London, UK", price: "$4.2k", time:'12 Days Trip' },
    { src: europe, title: "Full Europe", price: "$15k", time:'28 Days Trip' },

  ];
  return (
    <>
      <Header />
      <main>
        <section className={style.offer}>
          <p className={style.category}>CATEGORY</p>
          <h2> Offer Best Services</h2>
          <div className={style.offerWrap}>
            {arrayObj.map((el, index) => (
              <Offer key={index} el={el} />
            ))}
          </div>
        </section>
         <section className={style.selling}>
          <p className={style.category}>TOP SELLING</p>
          <h2>Top Destinations</h2>
          <div className={style.topSelling}>
            {arrayObjTop.map((el, index) => (
              <TopSelling key={index} el={el} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;

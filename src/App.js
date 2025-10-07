import style from "./styles/App.module.scss";
import Offer from "./components/Offer.js";
import TopSelling from "./components/TopSelling.js";
import Trip from "./components/Trip.js";
import rome from './assents/rome.png'
import london from './assents/london.png'
import europe from './assents/europe.png'
import tv from "./assents/tv.svg";
import mic from "./assents/mic.svg";
import plane from "./assents/plane.svg";
import settings from "./assents/settings.svg";
import img1 from './assents/Group7.svg'
import img2 from './assents/Group12.svg'
import img3 from './assents/Group11.svg'
import tripToGreece from './assents/Image.png'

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
  const arrayObjTrip =[
    { src: img1, title: 'Choose Destination', info:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. '  },
    { src: img2, title: 'Make Payment', info:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.  '  },
    { src: img3, title: 'Reach Airport on Selected Date', info:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. '  },
  ]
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
        <section className={style.trip}>
          <div className={style.left}>
          <p className={style.easy}>Easy and Fast</p>
          <h2>Book your next trip in 3 easy steps</h2>
          <div className={style.tripwrapper}>
            {arrayObjTrip.map((el, index) => (
              <Trip key={index} el={el} />
            ))}
          </div>
          </div>
          <div className={style.right}><img  src={tripToGreece}/></div>
        </section>
      </main>
    </>
  );
}

export default App;

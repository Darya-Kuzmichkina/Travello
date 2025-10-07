import style from "../styles/TopSelling.module.scss";
import vector from "../assents/Vector.svg";
function TopSelling({ el }) {
  return (
    <div className={style.elementTop}>
      <img src={el.src}></img>
      <div className={style.info}>
        <p>{el.title}</p>
        <p>{el.price}</p>
      </div>
      <div className={style.infoDays}>
        <img className={style.vectorImg} src={vector}/>
        <p>{el.time}</p>
      </div>
    </div>
  );
}
export default TopSelling;

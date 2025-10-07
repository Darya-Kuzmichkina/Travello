import style from "../styles/Trip.module.scss";

function Trip({ el }) {
  return (
    <div className={style.elementTrip}>
      <img src={el.src}></img>
      <div className={style.infoTrip}>
      <h4>{el.title}</h4>
      <p>{el.info}</p>
      </div>
    </div>
  );
}
export default Trip;

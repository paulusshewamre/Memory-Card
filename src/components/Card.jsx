import "./card.css";

const Card = ({ item, cardClicked, flipped, disabled }) => {
  const handleClick = () => {
    if (!disabled) {
      cardClicked(item);
    }
  };
  return (
    <div>
      <div className="card" key={item.id}>
        <div className={flipped ? "flipped" : ""}>
          <img className="front" src={item.src} alt="front card" />
          <img
            className="back"
            onClick={handleClick}
            src="/img/cover.png"
            alt="back card"
          />
        </div>
      </div>
    </div>
  );
};

export default Card;

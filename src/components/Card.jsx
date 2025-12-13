const Card = ({ image, title, description, children }) => {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
};

export default Card;

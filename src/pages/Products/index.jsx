import Card from "../../components/Card";
import Button from "../../components/Button";

const Products = () => {
  return (
    <div className="product-container">
      <Card
        image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
        title="Modern working desk with laptop"
        description="A sleek and powerful laptop suitable for work, study, and
          multitasking."
      >
        <Button text="Add to Cart" variant="primary" />
      </Card>
      <Card
        image="https://images.unsplash.com/photo-1519741497674-611481863552"
        title="Photo"
        description="A romantic couple photo with flowers and a happy moment captured."
      >
        <Button text="Add to Cart" variant="primary" />
      </Card>
      <Card
        image="https://images.unsplash.com/photo-1506784983877-45594efa4cbe"
        title="Coffee Mug"
        description="Stylish ceramic coffee mug"
      >
        <Button text="Add to Cart" variant="primary" />
      </Card>
    </div>
  );
};

export default Products;

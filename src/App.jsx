import ProductCard from './component/ProductCard';

function App () {

  const productData = [
    {
      id: 1,
      image: "/img/1.jpg",
      productName: "Tambay Cap",
      price: 1500,
      description: "A Tambay cap is a line of stylish, comfortable baseball caps designed by Pio Balbuena, often featuring high-quality materials like cotton or wool, adjustable straps, and a minimalist or modern design with the Tambay signature embroidery"
    },
    {
      id: 2,
      image: "/img/2.jpg",
      productName: "HighMinds",
      price: 500,
      description: "generally means having or showing elevated moral or intellectual principles and ideals. It implies a person who is principled, honorable, and strives for what is considered morally or intellectually superior. "
    },
    {
      id: 3,
      image: "/img/3.jpg",
      productName: "Vans shoes",
      price: 700,
      description: "A van can refer to either a type of vehicle used for transporting goods or people, or to the brand of footwear and apparel known for its skateboarding heritage. As a vehicle, a van is typically a box-shaped motor vehicle, often a truck or panel truck, with space for cargo or passengers."
    },
    {
      id: 4,
      image: "/img/4.jpg",
      productName: "Jorts short",
      price: 300,
      description: "a pair of shorts (= short pants), especially loose, long ones that end at or just below the knee, made from denim (= thick, strong, cotton cloth, often blue in color, used especially for making jeans). "
    },
    {
      id: 5,
      image: "/img/5.jpg",
      productName: "Rolex",
      price: 5000,
      description: "Rolex is a Swiss luxury watch manufacturer renowned for its quality, craftsmanship, and innovative designs. Founded in 1905, Rolex has become a global symbol of prestige and excellence, with a history of pioneering advancements in horology, "
    },
    {
      id: 6,
      image: "/img/6.jpg",
      productName: "Necklace",
      price: 1000,
      description: "You might decide your sparkly faux-diamond necklace is a bit dressy for your cousin's baseball game — but perfect for a fancy dinner out. "
    },
  ];

  return (
    <div>
      
      <div className="container">
        {productData.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            productName={product.productName}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  )
}

export default App;

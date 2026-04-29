import React from "react";
import "./Home.css";

const foodItems = [
  { id: 1, name: "Veg Burger", price: 120, rating: 4.2, description: "Crispy veggie patty with fresh lettuce, tomato and cheese in a toasted bun.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvba00P7d5qaDRYgt1_azMenYvpI63hBymUA&s" },
  { id: 2, name: "Pizza", price: 250, rating: 4.5, description: "Wood-fired pizza loaded with mozzarella, olives and fresh veggies.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-nNiTVa29HQqfj_cQARHb7QhNrd5kaAF8mw&s" },
  { id: 3, name: "Pasta", price: 180, rating: 4.1, description: "Creamy alfredo pasta tossed with herbs, garlic and parmesan cheese.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1da5Ulj5EkiCjNqPVbxM_AEVDossu6cxylw&s" },
  { id: 4, name: "French Fries", price: 90, rating: 4.3, description: "Golden crispy fries seasoned with sea salt and served with ketchup.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPv6sZreFCdD81Vd3ER9546MxgIxRuTBnspQ&s" },
  { id: 5, name: "Cheese Sandwich", price: 110, rating: 3.9, description: "Double cheese grilled sandwich with a buttery crust and tangy spread.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS2Z50mOvhPqPe3waFatjzBhKc0v2wMxF6IA&s" },
  { id: 6, name: "Biryani", price: 220, rating: 4.7, description: "Aromatic basmati rice slow-cooked with spices, saffron and raita.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkDuS3PEeqze6-qDLfddpZYqkH2WmkopOa2A&s" },
  { id: 7, name: "Paneer Tikka", price: 200, rating: 4.4, description: "Tandoor-grilled paneer cubes marinated in spiced yogurt with mint chutney.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpfp0WT-nfewO3tDA1_A95N8BnQr8P0TisOg&s" },
  { id: 8, name: "Fruit Salad", price: 130, rating: 4.0, description: "Fresh seasonal fruits tossed with honey, lemon zest and a pinch of chaat masala.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSfKbEmhLOj225yzJ--qOds_WMs2f8my4g1w&s" },
  { id: 9, name: "Milkshake", price: 150, rating: 4.3, description: "Thick and creamy milkshake blended with real fruits and topped with whipped cream.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvYkl3H-ezcQ59pagwPw_o3RhyEnitl1NM5A&s" },
  { id: 10, name: "Cold Coffee", price: 99, rating: 4.1, description: "Chilled strong coffee blended with milk and sugar, topped with ice cream.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlzIIYrgz6KdvMN2JyQDgKrsvJpjWTo1HHaw&s" },
  { id: 11, name: "Veg Roll", price: 100, rating: 3.8, description: "Flaky paratha roll stuffed with spiced veggies, onion and green chutney.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8SYYwdopkHufhKfF25lFbR7XjdruSOdWCTg&s" },
  { id: 12, name: "Noodles", price: 140, rating: 4.2, description: "Stir-fried hakka noodles with crunchy veggies in a smoky soy sauce.", image: "https://images.unsplash.com/photo-1555126634-323283e090fa" },
  { id: 13, name: "Fried Rice", price: 160, rating: 4.0, description: "Wok-tossed fried rice with eggs, spring onions and soy seasoning.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFktkMwh9kQ0oIquX9yFYdJOeUcnpBtFDPBw&s" },
  { id: 14, name: "Thali", price: 170, rating: 4.6, description: "Complete Indian thali with dal, sabzi, roti, rice, papad and sweet.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG1CBsAwXRzqHxLpwNMf7hWMDzoVSlTHeuQw&s" },
  { id: 15, name: "Ice Cream", price: 80, rating: 4.5, description: "Velvety scoops of your favourite flavour served with a crunchy waffle cone.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnjWh6U6Jpu7c15yhYeebW56fAJ_TTYALNpQ&s" },
  { id: 16, name: "Dosa", price: 120, rating: 4.4, description: "Crispy golden dosa served with coconut chutney and piping hot sambar.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv4F_s0QF9Q_xnKUxOdINmO_jVTnCiPB8QCA&s" },
  { id: 17, name: "Pav Bhaji", price: 130, rating: 4.3, description: "Spicy mashed veggie bhaji served with buttered toasted pav and lemon.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQQNBIw26HVKoIvVgsdsAso8BJFZax0oHv-g&s" },
  { id: 18, name: "Samosa", price: 40, rating: 4.1, description: "Crispy fried pastry filled with spiced potato and peas, best with chutney.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZYcQ_duWoMP6plZePLcpy7xsBZbNrDr3faQ&s" },
  { id: 19, name: "Idli Sambhar", price: 90, rating: 4.2, description: "Soft steamed idlis dunked in tangy toor dal sambhar with coconut chutney.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQycAfCHffce6BXb4PrdLqifaFT60HKH5Fa8w&s" },
  { id: 20, name: "Masala Tea", price: 30, rating: 4.6, description: "Aromatic chai brewed with ginger, cardamom, cinnamon and fresh milk.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlZfJFMu81mgQBh3S2w-2LkxFEiE8M3Plxyg&s" },
];

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={
            s <= full
              ? "star full"
              : s === full + 1 && half
              ? "star half"
              : "star empty"
          }
        >
          ★
        </span>
      ))}
      <span className="rating-number">{rating}</span>
    </div>
  );
};

const Home = ({ addToCart, searchTerm }) => {
  const filteredItems = foodItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* HERO SECTION */}
      <div className="hero-section">
        <h1>Discover Best Food Near You 🍕</h1>
        <p>Order delicious food from top restaurants</p>
        <button className="order-btn">Order Now</button>
      </div>

      {/* CATEGORY SECTION */}
      <div className="category-section">
        <span>🍔 Burgers</span>
        <span>🍕 Pizza</span>
        <span>🍜 Chinese</span>
        <span>🥤 Drinks</span>
        <span>🍰 Desserts</span>
      </div>

      <h2 className="title">Popular Foods Near You</h2>

      {/* FOOD CARDS */}
      <div className="food-container">
        {filteredItems.map((item) => (
          <div className="food-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="food-card-body">
              <h3>{item.name}</h3>
              <StarRating rating={item.rating} />
              <p className="food-description">{item.description}</p>
              <p className="food-price">₹ {item.price}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
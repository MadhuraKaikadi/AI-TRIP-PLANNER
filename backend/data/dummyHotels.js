const dummyHotels = (city) => [
  {
    name: `${city} Grand Palace Hotel`,
    location: `Central ${city}`,
    price: 6500,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
    amenities: ["Free WiFi", "Pool", "Breakfast Included", "Spa"],
  },
  {
    name: `${city} Comfort Inn`,
    location: `Near ${city} Airport`,
    price: 3200,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
    amenities: ["Free WiFi", "Parking", "24hr Front Desk"],
  },
  {
    name: `${city} Budget Stay`,
    location: `${city} City Center`,
    price: 1800,
    rating: 3.6,
    image: "https://images.unsplash.com/photo-1521783988139-89397d761dce?w=600",
    amenities: ["Free WiFi", "AC"],
  },
  {
    name: `${city} Luxury Resort & Spa`,
    location: `${city} Beachfront`,
    price: 12000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600",
    amenities: ["Private Beach", "Spa", "Fine Dining", "Pool", "Gym"],
  },
];

export default dummyHotels;

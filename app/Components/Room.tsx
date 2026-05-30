import styles from "./Room.module.css";

const properties = [
  {
    id: 1,
    badge: "For Sale",
    title: "3 BHK Luxury Builder Floor",
    location: "South Delhi, Delhi",
    price: "₹ 2.45 Cr",
    size: "2000 Sq.Ft",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
  },
  {
    id: 2,
    badge: "For Rent",
    title: "4 BHK Apartment",
    location: "Dwarka, Delhi",
    price: "₹ 3.25 Cr",
    size: "2400 Sq.Ft",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800",
  },
  {
    id: 3,
    badge: "For Lease",
    title: "Commercial Showroom",
    location: "Rajouri Garden, Delhi",
    price: "₹ 1.80 Lakh /mo",
    size: "1500 Sq.Ft",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800",
  },
];

export default function Room() {
  return (
    <section className={styles.roomContainer}>
      <div className={styles.heading}>
        <h2>Featured Properties</h2>
        <a href="#">View All →</a>
      </div>

      <div className={styles.grid}>
        {properties.map((item) => (
          <div className={styles.card} key={item.id}>
            <div className={styles.imageWrap}>
              <img src={item.image} alt={item.title} />
              <span className={styles.badge}>{item.badge}</span>
            </div>

            <div className={styles.content}>
              <h3>{item.title}</h3>
              <p>{item.location}</p>

              <div className={styles.bottom}>
                <span>{item.price}</span>
                <span>{item.size}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
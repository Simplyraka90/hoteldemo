import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          <h1>
            Find Premium
            <br />
            Properties Across
            <br />
            Delhi
          </h1>

          <p>
            Explore residential & commercial properties for sale,
            purchase, rent & lease.
          </p>
        </div>

        <div className={styles.searchWrapper}>
          <div className={styles.tabs}>
            <button>Buy</button>
            <button className={styles.active}>Sale</button>
            <button>Purchase</button>
            <button>Rent</button>
            <button>Lease</button>
          </div>

          <div className={styles.form}>
            <div className={styles.field}>
              <label>Property Type</label>
              <select>
                <option>All Type</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Delhi Area</label>
              <select>
                <option>Select Area</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Pincode</label>
              <input placeholder="Enter Pincode" />
            </div>

            <div className={styles.field}>
              <label>Budget</label>
              <select>
                <option>Any Budget</option>
              </select>
            </div>

            <button className={styles.searchBtn}>
              Search Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
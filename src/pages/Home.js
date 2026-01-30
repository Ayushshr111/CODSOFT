import React from "react";

function Home() {
  return (
    <div style={styles.container}>
      <h1>Products</h1>

      <div style={styles.products}>
        <div style={styles.card}>
          <h3>Product 1</h3>
          <p>₹499</p>
          <button>Add to Cart</button>
        </div>

        <div style={styles.card}>
          <h3>Product 2</h3>
          <p>₹799</p>
          <button>Add to Cart</button>
        </div>

        <div style={styles.card}>
          <h3>Product 3</h3>
          <p>₹999</p>
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },
  products: {
    display: "flex",
    gap: "20px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    width: "150px"
  }
};

export default Home;

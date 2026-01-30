import React from "react";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>MyShop</h2>
      <div>
        <button style={styles.btn}>Login</button>
        <button style={styles.btn}>Cart</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    backgroundColor: "#222",
    color: "#fff"
  },
  logo: {
    margin: 0
  },
  btn: {
    marginLeft: "10px",
    padding: "8px 12px",
    cursor: "pointer"
  }
};

export default Navbar;

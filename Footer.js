function Footer() {
  return (
    <footer style={{
      background:"linear-gradient(135deg,#ff7e5f,#feb47b)",
      color: "black",
      padding: "40px",
      marginTop: "50px"
    }}>

      <div style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap"
      }}>

        {/* About */}
        <div>
          <h3>📚 My Library</h3>
          <p>Explore thousands of books</p>
          <p>Borrow and read anytime</p>
        </div>

        {/* Categories */}
        <div>
          <h3>Categories</h3>
          <p className="footer-link">Programming</p>
          <p className="footer-link">History</p>
          <p className="footer-link">Science</p>
          <p className="footer-link">Story</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3>Quick Links</h3>
          <p className="footer-link">Home</p>
          <p className="footer-link">Books</p>
          <p className="footer-link">Categories</p>
          <p className="footer-link">My Books</p>
        </div>

        {/* Contact */}
        <div>
          <h3>Contact</h3>
          <p>Email: library@email.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      <hr style={{margin:"20px 0"}}/>

      <p style={{textAlign:"center"}}>
        © 2026 Library Management
      </p>

    </footer>
  );
}

export default Footer;
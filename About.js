  function About() {
  return (
    <div style={{ padding: "60px 20px", background:"#f9f9f9" }}>

      {/* Title */}
      <h1 style={{ textAlign:"center", marginBottom:"30px" }}>
        About Our Library
      </h1>

      {/* Description */}
      <div style={{
        maxWidth:"900px",
        margin:"auto",
        textAlign:"center",
        lineHeight:"1.7"
      }}>
        <p>
          Our Library Management System helps students and staff easily
          explore, borrow, and manage books online. The platform provides
          a simple way to browse books from different categories like
          Programming, History, Science, and Story books.
        </p>

        <p>
          The goal of this system is to make accessing library resources
          faster and more convenient. Users can search books, check
          availability, borrow books, and track their borrowed list
          easily through this system.
        </p>
      </div>


      {/* Features Section */}
      <h2 style={{ textAlign:"center", marginTop:"50px" }}>
        Library Features
      </h2>

      <div style={{
        display:"flex",
        justifyContent:"center",
        gap:"30px",
        flexWrap:"wrap",
        marginTop:"30px"
      }}>

        <div style={cardStyle}>
          <h3>📚 Browse Books</h3>
          <p>Explore books by different categories and subjects.</p>
        </div>

        <div style={cardStyle}>
          <h3>📖 Borrow Books</h3>
          <p>Students can easily borrow and return books.</p>
        </div>

        <div style={cardStyle}>
          <h3>👨‍🎓 User Login</h3>
          <p>Secure login system for students and staff.</p>
        </div>

        <div style={cardStyle}>
          <h3>📊 Track Books</h3>
          <p>View all borrowed books in the My Books page.</p>
        </div>

      </div>

    </div>
  );
}

const cardStyle = {
  width:"200px",
  padding:"20px",
  background:"white",
  borderRadius:"10px",
  boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
  textAlign:"center"
};

export default About;
import Books from "./Books";
import Categories from "./Categories";
import About from "./About";

function Home() {
  return (
    <div>

      <section className="home" id="home">
        <div className="hero">
          <h1>Welcome to Digital Library</h1>
          <p>Discover thousands of books and expand your knowledge</p>

          

          

        </div>
      </section>

      <section id="books">
        <Books />
      </section>

      <section id="categories">
        <Categories />
      </section>

      <section id="about">
        <About />
      </section>

      <div className="subject-section">

        <h2>Browse by Subject</h2>

        <div className="subject-container">

          <div className="subject">
            <h3>💊 Medicine</h3>
            <p>60,000 Books</p>
          </div>

          <div className="subject">
            <h3>⛪ Religion</h3>
            <p>164,000 Books</p>
          </div>

          <div className="subject">
            <h3>🕵 Mystery</h3>
            <p>16,000 Books</p>
          </div>

          <div className="subject">
            <h3>🎭 Plays</h3>
            <p>3,000 Books</p>
          </div>

          <div className="subject">
            <h3>🎵 Music</h3>
            <p>88,000 Books</p>
          </div>

          <div className="subject">
            <h3>🔬 Science</h3>
            <p>102,000 Books</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;
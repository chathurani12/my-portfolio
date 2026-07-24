function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="container text-center">

        <h1 className="display-3 fw-bold">
          Hi, I'm Chathurani Dilrukshi
        </h1>

        <h2 className="mt-3">
          HICT Undergraduate | Web Developer
        </h2>

        <p className="lead mt-4">
          Passionate about web development, programming,
          database management, and creating innovative
          technology solutions.
        </p>

        <div className="mt-4">

          <a 
            href="#projects"
            className="btn btn-light btn-lg me-3"
          >
            View Projects
          </a>


          <a 
            href="#contact"
            className="btn btn-outline-light btn-lg"
          >
            Contact Me
          </a>

        </div>

      </div>
    </section>
  );
}

export default Home;
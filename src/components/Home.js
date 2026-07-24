function Home() {
  return (
    <section id="home" className="bg-light py-5">
      <div className="container text-center">

        <h1 className="display-4 fw-bold">
          Chathurani Dilrukshi
        </h1>

        <h2 className="text-primary">
          HICT Undergraduate | Web Developer
        </h2>

        <p className="lead mt-3">
          I am an ICT undergraduate who likes web development,
          programming, and learning new technologies.
        </p>

        <a 
          href="#contact" 
          className="btn btn-dark mt-3"
        >
          Contact Me
        </a>

      </div>
    </section>
  );
}

export default Home;
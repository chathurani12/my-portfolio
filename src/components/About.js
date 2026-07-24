function About() {
  return (
    <section id="about" className="about-section py-5">

      <div className="container">

        <div className="about-card shadow-lg">

          <h2 className="text-center mb-4">
            About Me
          </h2>

          <p className="text-center">
            I am an undergraduate student following the
            Bachelor of Health Information and Communication
            Technology (Hons) degree at Gampaha Wickramarachchi
            University of Indigenous Medicine.
          </p>

          <p className="text-center">
            I am passionate about web development, programming,
            database management, data analysis, and exploring
            modern technologies to create innovative solutions.
          </p>


          <div className="row text-center mt-4">

            <div className="col-md-4">
              <h5>🎓 Education</h5>
              <p>HICT Undergraduate</p>
            </div>


            <div className="col-md-4">
              <h5>💻 Interests</h5>
              <p>Web Development</p>
            </div>


            <div className="col-md-4">
              <h5>🚀 Goals</h5>
              <p>Technology & Innovation</p>
            </div>

          </div>


        </div>

      </div>

    </section>
  );
}

export default About;
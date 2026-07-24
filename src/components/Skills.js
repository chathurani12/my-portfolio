function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "Bootstrap",
    "JavaScript",
    "React",
    "PHP",
    "Python",
    "Java",
    "C Programming",
    "SQL & Database Management",
    "Git & GitHub",
    "Docker",
    "Data Analysis",
    "Networking Fundamentals"
  ];

  return (
    <section id="skills" className="skills-section py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          My Skills
        </h2>

        <div className="row">

          {skills.map((skill, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>

              <div className="skill-card shadow text-center p-4">
                <h5>{skill}</h5>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
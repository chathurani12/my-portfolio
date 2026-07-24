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
    <section id="skills" className="py-5 bg-light">

      <div className="container">

        <h2 className="text-center mb-4">
          Skills
        </h2>

        <div className="row">

          {skills.map((skill, index) => (
            <div className="col-md-3 mb-3" key={index}>

              <div className="card shadow text-center p-3">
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
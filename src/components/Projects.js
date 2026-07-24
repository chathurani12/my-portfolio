function Projects() {

  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive portfolio website developed using React, Bootstrap and CSS.",
      tech: "React | Bootstrap | CSS"
    },
    {
      title: "Herbal Garden Management API",
      description:
        "A REST API developed using Node.js and Express for managing herbal plants.",
      tech: "Node.js | Express | JavaScript"
    },
    {
      title: "Medical Image Processing",
      description:
        "Image processing project using Python and OpenCV for medical image analysis.",
      tech: "Python | OpenCV"
    }
  ];


  return (
    <section id="projects" className="projects-section py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          My Projects
        </h2>


        <div className="row">

          {projects.map((project, index) => (

            <div className="col-md-4 mb-4" key={index}>

              <div className="project-card">

                <h4>{project.title}</h4>

                <p>
                  {project.description}
                </p>

                <span>
                  {project.tech}
                </span>

              </div>

            </div>

          ))}

        </div>


      </div>

    </section>
  );
}

export default Projects;
function Projects() {

  const projects = [
    {
      title: "Book Management System",
      description:
        "Developed a web-based system to manage book records and related activities."
    },
    {
      title: "Personal Portfolio Website",
      description:
        "Developed a React-based portfolio website to showcase my skills, qualifications, and projects."
    },
    {
      title: "Herbal Garden Management API",
      description:
        "Developed a backend API using Node.js and Express to manage plant information."
    },
    {
      title: "Medical Image Processing Projects",
      description:
        "Performed image processing tasks using Python and OpenCV."
    },
    {
      title: "Corporate Office Network Design",
      description:
        "Designed a corporate office network for 300 end-user devices using Cisco Packet Tracer as a team project."
    },
    {
      title: "Statistical Data Analysis using Minitab",
      description:
        "Analyzed data and applied statistical methods using Minitab software."
    }
  ];


  return (
    <section id="projects" className="py-5">

      <div className="container">

        <h2 className="text-center mb-4">
          Projects
        </h2>


        <div className="row">

          {projects.map((project, index) => (

            <div className="col-md-4 mb-4" key={index}>

              <div className="card shadow h-100">

                <div className="card-body">

                  <h5 className="card-title">
                    {project.title}
                  </h5>

                  <p className="card-text">
                    {project.description}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
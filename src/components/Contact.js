function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">

      <div className="container text-center">

        <h2 className="mb-4">
          Contact Me
        </h2>

        <p>
          You can connect with me through the following platforms.
        </p>


        <a
          href={process.env.REACT_APP_GITHUB_URL}
          className="btn btn-dark m-2"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>


        <a
          href={process.env.REACT_APP_LINKEDIN_URL}
          className="btn btn-primary m-2"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>


        <a
          href={process.env.REACT_APP_FACEBOOK_URL}
          className="btn btn-info m-2"
          target="_blank"
          rel="noreferrer"
        >
          Facebook
        </a>


      </div>

    </section>
  );
}

export default Contact;
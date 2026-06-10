import './App.css'

function App() {
  const handleContactSubmit = (event) => {
    event.preventDefault()
    window.location.href = '#home'
  }

  return (
    <div className="portfolio-layout">
      <aside className="sidebar">
        <div className="profile-logo">MS</div>

        <h2>Muhammad Shahzaib</h2>
        <p>Web Development Student</p>

        <nav className="sidebar-nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </aside>

      <main className="content-area">
        <section id="home" className="hero-section">
          <div className="hero-left">
            <p className="tagline">Centennial College Student</p>
            <h1>Hi I am Muhammad Shahzaib</h1>
            <p>
              I am currently studying Web Application Development and learning
              how to build clean websites using React JavaScript HTML and CSS.
            </p>

            <div className="hero-actions">
              <a href="#projects">See Projects</a>
              <a href="#contact">Contact Me</a>
            </div>
          </div>

          <div className="hero-right">
            <h3>Current Focus</h3>
            <ul>
              <li>React Development</li>
              <li>Responsive Web Design</li>
              <li>JavaScript Practice</li>
              <li>Clean Page Layouts</li>
            </ul>
          </div>
        </section>

        <section id="about" className="section-box about-section">
          <h2>About Me</h2>

          <div className="about-grid">
            <div className="about-card">
              <h3>Who I Am</h3>
              <p>
                My name is Muhammad Shahzaib. I am a Web Application
                Development student at Centennial College.
              </p>
            </div>

            <div className="about-card">
              <h3>What I Am Learning</h3>
              <p>
                I am learning how websites work from the front end to the back
                end using modern tools and programming concepts.
              </p>
            </div>

            <div className="about-card">
              <h3>Resume</h3>
              <p>My resume is available upon request.</p>
            </div>
          </div>
        </section>

        <section id="projects" className="section-box projects-section">
          <h2>Projects</h2>

          <div className="project-list">
            <article className="project-row">
              <span>01</span>
              <div>
                <h3>React Portfolio Website</h3>
                <p>
                  A personal portfolio website created with React to showcase
                  education projects services and contact information.
                </p>
              </div>
            </article>

            <article className="project-row">
              <span>02</span>
              <div>
                <h3>HTML and CSS Web Page</h3>
                <p>
                  A simple web page project focused on structure navigation
                  styling and readable page layout.
                </p>
              </div>
            </article>

            <article className="project-row">
              <span>03</span>
              <div>
                <h3>JavaScript Practice Tasks</h3>
                <p>
                  Small programming tasks used to practice variables functions
                  events and basic user interaction.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="education" className="section-box education-section">
          <h2>Education</h2>

          <div className="timeline-card">
            <span>2025 - Present</span>
            <h3>Centennial College</h3>
            <p>Web Application Development Program</p>
          </div>
        </section>

        <section id="services" className="section-box services-section">
          <h2>Services</h2>

          <div className="service-tags">
            <span>Website Design</span>
            <span>Front End Development</span>
            <span>React Pages</span>
            <span>HTML and CSS Layouts</span>
            <span>Basic JavaScript Help</span>
          </div>
        </section>

        <section id="contact" className="section-box contact-section">
          <h2>Contact Me</h2>

          <div className="contact-details">
            <p>Email: shahzaibqh@gmail.com</p>
            <p>Location: Toronto Ontario</p>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>

            <div className="form-row">
              <input type="email" placeholder="Email Address" />
              <input type="text" placeholder="Contact Number" />
            </div>

            <textarea rows="6" placeholder="Write your message"></textarea>

            <button type="submit">Send Message</button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default App
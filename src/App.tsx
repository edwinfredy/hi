import profilePhoto from '../assets/image/Photo.webp';

function App() {
  return (
    <>
      <main className="page-layout">
        <aside className="profile">
          <img
            src={profilePhoto}
            alt="Edwin Fredy"
            className="profile-photo"
          />
        </aside>

        <div className="content">
          <h1>Hi, I'm Edwin.</h1>

          <p>Been tinkering with thinking rocks since 2014.</p>

          <p>
            I got my Master's Degree in Information Security.
            <br />
            Fan of all things that make the world tick.
          </p>

          <p>
            Trying to wrap my head around music theory and quantum
            electrodynamics in my free time.
          </p>

          <p>
            My most recent projects:{' '}
          </p>
          <p>
            A tool for visualizing star positions from Earth from a 3rd-person view:&nbsp;
            <a
              href="https://starring.edwinfredy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              starring.edwinfredy.com
            </a>
            <br />
            A simple visualizer for understanding base64 encoding of text:&nbsp;
            <a
              href="https://viz64.edwinfredy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              viz64.edwinfredy.com
            </a>
          </p>

          <p>Check out my links:</p>

          <p>
            <a
              href="https://github.com/edwinfredy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {'    '}
            <a
              href="https://www.linkedin.com/in/edwinfredy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>

          <p>
            You can contact me at <b>edwinfredy8[at]gmail[dot]com</b>.
          </p>
        </div>
      </main>

      <footer>
        <small>&copy; {new Date().getFullYear()} Edwin Fredy</small>
      </footer>
    </>
  );
}

export default App;

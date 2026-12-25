import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import profilePhoto from '../assets/image/Photo.webp';

const projects = [
  {
    name: 'Starring',
    description:
      'A tool for visualizing star positions from Earth from a 3rd-person view.',
    url: 'https://starring.edwinfredy.com',
  },
  {
    name: 'Viz64',
    description:
      'A simple visualizer for understanding base64 encoding of text.',
    url: 'https://viz64.edwinfredy.com',
  },
];

function App() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) {
      return;
    }

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const photo = page.querySelector('.profile-photo');
      const content = page.querySelectorAll('.content > *');
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (photo) {
        intro.from(photo, {
          autoAlpha: 0,
          x: -24,
          scale: 0.97,
          duration: 0.8,
        });
      }

      if (content.length > 0) {
        intro.from(
          content,
          {
            autoAlpha: 0,
            y: 18,
            duration: 0.65,
            stagger: 0.1,
          },
          photo ? '-=0.4' : 0,
        );
      }

      if (photo) {
        intro.fromTo(
          photo,
          { x: -4, y: -4, immediateRender: false },
          {
            x: 4,
            y: 4,
            scale: 1.015,
            duration: 3.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          },
          '+=0.2',
        );
      }

      const links = Array.from(
        page.querySelectorAll<HTMLAnchorElement>('.content a'),
      );
      const onEnter = (link: HTMLAnchorElement) => {
        gsap.to(link, {
          y: -3,
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };
      const onLeave = (link: HTMLAnchorElement) => {
        gsap.to(link, {
          y: 0,
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const listeners = links.map((link) => {
        const handleEnter = () => onEnter(link);
        const handleLeave = () => onLeave(link);

        link.addEventListener('mouseenter', handleEnter);
        link.addEventListener('mouseleave', handleLeave);
        link.addEventListener('focus', handleEnter);
        link.addEventListener('blur', handleLeave);

        return { link, handleEnter, handleLeave };
      });

      return () => {
        listeners.forEach(({ link, handleEnter, handleLeave }) => {
          link.removeEventListener('mouseenter', handleEnter);
          link.removeEventListener('mouseleave', handleLeave);
          link.removeEventListener('focus', handleEnter);
          link.removeEventListener('blur', handleLeave);
        });
        gsap.killTweensOf(links);
      };
    });

    return () => motion.revert();
  }, []);

  return (
    <>
      <main className="page-layout" ref={pageRef}>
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

          <section className="projects" aria-label="Recent projects">
            <h2>My most recent projects</h2>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {project.url.replace('https://', '')}
                  </a>
                </article>
              ))}
            </div>
          </section>

          <p>Check out my links:</p>

          <p className="social-links">
            <a
              href="https://github.com/edwinfredy/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <svg
                className="social-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 6.844c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.233 1.911 1.233 3.221 0 4.609-2.805 5.628-5.475 5.921.43.372.814 1.102.814 2.222 0 1.604-.014 2.896-.014 3.286 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/edwinfredy/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <svg
                className="social-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.554v11.452H3.56V9zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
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

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import profilePhoto from '../assets/image/Photo.webp';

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

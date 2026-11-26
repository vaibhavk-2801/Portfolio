import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      gsap.set(cursor, { x: e.clientX, y: e.clientY });
    };

    const animate = () => {
      followerPos.current.x += (mouse.current.x - followerPos.current.x) * 0.1;
      followerPos.current.y += (mouse.current.y - followerPos.current.y) * 0.1;
      gsap.set(follower, { x: followerPos.current.x, y: followerPos.current.y });
      rafRef.current = requestAnimationFrame(animate);
    };

    const onMouseEnterLink = () => {
      cursor.classList.add('hovered');
      follower.classList.add('hovered');
    };
    const onMouseLeaveLink = () => {
      cursor.classList.remove('hovered');
      follower.classList.remove('hovered');
    };

    document.addEventListener('mousemove', onMouseMove);
    rafRef.current = requestAnimationFrame(animate);

    const attachHovers = () => {
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };
    attachHovers();
    const observer = new MutationObserver(attachHovers);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-follower" ref={followerRef} />
    </>
  );
};

export default CustomCursor;

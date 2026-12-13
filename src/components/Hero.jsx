import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import myPortrait from "../assets/portrait_head.jpeg";
import { ComputersCanvas } from './canvas';
import github from "../assets/github.png";
import email from "../assets/email.png";
import scholar from "../assets/google_scholar_logo.png";
import linkedin from "../assets/linkedin_logo.png";
import hoverPortrait from "../assets/IMG_0652.jpg";


const SCHOLAR_URL = "https://scholar.google.com/citations?hl=en&user=OccNUoAAAAAJ";
const LINKEDIN_URL = "https://www.linkedin.com/in/shufan-sun-071bb0211/";
const X_URL = "https://x.com/sofine_sun";

/* Pet name curved along the lower-right arc of the portrait, revealed with the
   hover photo. The font class has to sit on the tspan itself, since the global
   `* { font-family: Poppins }` rule hits glyph-bearing elements directly and
   would otherwise beat inheritance. Contrast comes from a drop shadow rather
   than a stroke, which at this size thickens the letterforms enough to read as
   a different typeface. */
// const HoverNameRing = ({ id, show }) => (
//   <svg
//     viewBox="0 0 100 100"
//     aria-hidden="true"
//     className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300 ${
//       show ? "opacity-100" : "opacity-0"
//     }`}
//   >
//     <defs>
//       {/* bottom half of the circle, drawn left -> bottom -> right so the glyphs
//           sit upright; 50% is 6 o'clock, 100% is 3 o'clock */}
//       <path id={`${id}-arc`} fill="none" d="M 11,50 A 39,39 0 0 0 89,50" />
//       <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
//         <feDropShadow dx="0" dy="0.4" stdDeviation="0.6" floodColor="#000" floodOpacity="0.9" />
//       </filter>
//     </defs>
//     <text
//       textAnchor="middle"
//       fontSize="9"
//       className="fill-white"
//       filter={`url(#${id}-shadow)`}
//     >
//       <textPath href={`#${id}-arc`} startOffset="70%">
//         <tspan className="font-chinese-longcang">豆苗</tspan>
//       </textPath>
//     </text>
//   </svg>
// );

const Hero = () => {
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640); // sm breakpoint is 640px
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="relative w-full h-auto mx-auto -mt-5 pt-6 overflow-hidden">
      <motion.div
        className={`${styles.paddingX} relative max-w-7xl mx-auto flex flex-col sm:flex-row items-start gap-5 z-10`}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Portrait at the top for small screens */}
        <motion.div 
          className="sm:hidden w-full flex flex-col items-start gap-3 mb-0"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="relative w-24 h-24 xs:w-28 xs:h-28 rounded-full flex-shrink-0 pointer-events-auto"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div className="absolute inset-0 rounded-full bg-white p-1">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img 
                  src={hovered ? hoverPortrait : myPortrait}
                  alt="My Portrait" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            {/* <HoverNameRing id="portrait-ring-mobile" show={hovered} /> */}
          </div>
        </motion.div>
        
        <div className="flex flex-col sm:flex-row items-start gap-5 w-full">
          {/* Image and bar on the left for wide screens */}
          <motion.div 
            className="hidden sm:flex flex-row items-start gap-5"
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <div className="flex flex-col items-center gap-3">
              <div className="relative w-36 h-36 rounded-full pointer-events-auto"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <div className="absolute inset-0 rounded-full bg-white p-1">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={hovered ? hoverPortrait : myPortrait}
                      alt="My Portrait" 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
                {/* <HoverNameRing id="portrait-ring-desktop" show={hovered} /> */}
              </div>
            </div>
          </motion.div>

          {/* mobile */}
          {/* mobile */}
<div className="flex sm:hidden flex-col items-start gap-3 w-full pointer-events-auto">
  <div className="flex flex-col items-start gap-3 w-full">
    {/* Sizes set explicitly rather than via styles.heroHeadText, whose
        xs:text-[50px] breakpoint made the name balloon past the desktop size on
        narrow screens. */}
    <motion.h1 
      className='font-serif font-black tracking-wider text-white-100 text-[22px] xs:text-[26px] leading-tight mt-1'
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
    >
      Shufan Sun
      <span className="text-[1em] ml-2 font-chinese-longcang">
        孙菽繁
      </span>
    </motion.h1>
    <motion.p 
      className='font-serif font-medium mt-2 text-secondary text-[15px] xs:text-[16px] tracking-wide leading-[20px]'
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
    >
      I am currently a research assistant at <span className="font-serif text-white-100">Penn Computer Graphics Lab</span>, where I am fortunate to be advised by <a href="https://lingjie0206.github.io/" target="_blank" rel="noopener noreferrer" className="font-serif text-white-100 underline underline-offset-2 hover:text-secondary transition-colors">Prof. Lingjie Liu</a> and <a href="https://jiataogu.me/" target="_blank" rel="noopener noreferrer" className="font-serif text-white-100 underline underline-offset-2 hover:text-secondary transition-colors">Prof. Jiatao Gu</a>. I received my B.S. in Computer Sciences from the <span className="font-serif text-white-100">University of Wisconsin–Madison</span>, under the supervision of <a href="https://engineering.wisc.edu/directory/profile/zongfu-yu/" target="_blank" rel="noopener noreferrer" className="font-serif text-white-100 underline underline-offset-2 hover:text-secondary transition-colors">Prof. Zongfu Yu</a>.
      <span className="block mt-4 font-serif">My research lies at the intersection of <span className="font-serif text-white-100">computer graphics</span>, <span className="font-serif text-white-100">computer vision</span>, and <span className="font-serif text-white-100">machine learning</span>, with a focus on <span className="font-serif text-white-100">3D/4D reconstruction</span>. I am interested in how 3D representations can enable embodied intelligence to understand, reason about, and interact with the physical world. My current research explores physical reasoning and reusable models of physical dynamics that bridge 3D/4D perception, control, and manipulation. Ultimately, I aim to develop machines that can generalize physical knowledge across complex interactions and support faithful, high-fidelity simulation of the real world.</span>
      <span className="block mt-4 font-serif text-white-100">I am applying to PhD programs for Fall 2027. Feel free to reach out about opportunities!</span>
    </motion.p>
  </div>

  {/* Social Links - Mobile (row below the bio) */}
  <motion.div 
    className="flex flex-row flex-wrap items-center gap-3"
    initial={false}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.7, duration: 0.5 }}
  >
    <a 
      href="https://github.com/ShufanSun" 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={github} alt="GitHub" className="w-full h-full object-contain" />
    </a>
    <a
      href="mailto:shufans@engineering.upenn.edu"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={email} alt="Email" className="w-full h-full object-contain scale-125" />
    </a>
    <a
      href={SCHOLAR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Google Scholar"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={scholar} alt="Google Scholar" className="w-full h-full object-cover rounded-full" />
    </a>
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={linkedin} alt="LinkedIn" className="w-full h-full object-cover rounded-full" />
    </a>
    <a
      href={X_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="X (Twitter)"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </a>
  </motion.div>
</div>

{/* large window */}
<div className="hidden sm:flex flex-col  gap-0 pointer-events-auto">
<motion.h1
  className='font-serif font-black tracking-wider text-white-100 lg:text-[36px] sm:text-[30px] text-[24px] lg:leading-[56px] mt-1'
  initial={false}
  animate={{ y: 0, opacity: 1 }}
  transition={{ delay: 1, duration: 1 }}
>
  Shufan Sun
  <span className="text-[1em] ml-2 font-chinese-longcang">
    孙菽繁
  </span>
</motion.h1>
  <motion.p 
    className='font-serif font-medium mt-2 text-secondary text-[17px] tracking-wide leading-[23px]'
    initial={false}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 1.2, duration: 1 }}
  >
     I am currently a research assistant at <span className="font-serif text-white-100">Penn Computer Graphics Lab</span>, where I am fortunate to be advised by <a href="https://lingjie0206.github.io/" target="_blank" rel="noopener noreferrer" className="font-serif text-white-100 underline underline-offset-2 hover:text-secondary transition-colors">Prof. Lingjie Liu</a> and <a href="https://jiataogu.me/" target="_blank" rel="noopener noreferrer" className="font-serif text-white-100 underline underline-offset-2 hover:text-secondary transition-colors">Prof. Jiatao Gu</a>. I received my B.S. in Computer Sciences from the <span className="font-serif text-white-100">University of Wisconsin–Madison</span>, under the supervision of <a href="https://engineering.wisc.edu/directory/profile/zongfu-yu/" target="_blank" rel="noopener noreferrer" className="font-serif text-white-100 underline underline-offset-2 hover:text-secondary transition-colors">Prof. Zongfu Yu</a>.
     <span className="block mt-4 font-serif">My research lies at the intersection of <span className="font-serif text-white-100">computer graphics</span>, <span className="font-serif text-white-100">computer vision</span>, and <span className="font-serif text-white-100">machine learning</span>, with a focus on <span className="font-serif text-white-100">3D/4D reconstruction</span>. I am interested in how 3D representations can enable embodied intelligence to understand, reason about, and interact with the physical world. My current research explores physical reasoning and reusable models of physical dynamics that bridge 3D/4D perception, control, and manipulation. Ultimately, I aim to develop machines that can generalize physical knowledge across complex interactions and support faithful, high-fidelity simulation of the real world.</span>
     <span className="block mt-4 font-serif text-white-100">I am applying to PhD programs for Fall 2027. Feel free to reach out about opportunities!</span>
  </motion.p>

  {/* Social Links - Desktop (row below the bio) */}
  <motion.div 
    className="flex gap-4 mt-5"
    initial={false}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.7, duration: 0.5 }}
  >
    <a 
      href="https://github.com/ShufanSun" 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={github} alt="GitHub" className="w-full h-full object-contain" />
    </a>
    <a
      href="mailto:shufans@engineering.upenn.edu"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={email} alt="Email" className="w-full h-full object-contain scale-125" />
    </a>
    <a
      href={SCHOLAR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Google Scholar"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={scholar} alt="Google Scholar" className="w-full h-full object-cover rounded-full" />
    </a>
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <img src={linkedin} alt="LinkedIn" className="w-full h-full object-cover rounded-full" />
    </a>
    <a
      href={X_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="X (Twitter)"
      className="w-8 h-8 rounded-full overflow-hidden bg-black hover:bg-black/90 flex items-center justify-center pointer-events-auto"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </a>
  </motion.div>
</div>
        </div>
      </motion.div>

      {/* 3D model on the hero — same scale/framing as Projects, height trimmed
          to crop the empty space below the figure. */}
      <div className="relative z-0 w-full -mt-[130px] h-[290px] sm:h-[325px]">
        <ComputersCanvas />
      </div>

    </section>
  );
}

export default Hero;
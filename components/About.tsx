import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="flex flex-col items-center justify-center h-full relative overflow-hidden pt-[35px] "
      style={{ transform: "scale(0.9" }}
    >
      <div className="flex flex-col justify-around flex-wrap items-center max-w-[900px]">
        <h1 className="text-white font-semibold text-6xl">ABOUT ME</h1>
        <p className="tracking-[0.5em] text-transparent font-light pb-5 bg-clip-text bg-gradient-to-r from-purple-700 to-orange-500 text-1xl">
          EXPLORE NOW
        </p>
        <p className="text-gray-300 text-center">
          Hi, there! I&apos;m passionate about technology, data, automation, and AI, with experience across operations, analytics, and leadership in both academic and professional environments. I currently work at LinkedIn as an Analyst in Demand Gen Operations, focusing on data-driven process improvements, automation, and scalable operational solutions.
          <br />
          <br />
          I graduated in Computer Science from Instituto Mauá de Tecnologia, where I was recognized as the top student and earned a full scholarship. Along the way, I led tutoring and student organizations, built software and data projects, and developed a strong interest in cybersecurity, cloud infrastructure, and applied AI. I enjoy turning complex problems into practical systems that are reliable, measurable, and useful.
        </p>
      </div>
    </section>
  );
};

export default About;

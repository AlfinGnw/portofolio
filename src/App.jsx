import React, { useState, useEffect, useRef } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { FaGithub, FaLinkedin, FaTwitter, FaKaggle, FaInstagram } from "react-icons/fa";
/* ===== Technologies Section ===== */
import { FaPython, FaDatabase, FaDocker, FaGitAlt, FaAws } from "react-icons/fa";
import { SiTensorflow, SiPytorch, SiTableau } from "react-icons/si";
import { MdOutlinePsychology } from "react-icons/md";
import { AiFillEye } from "react-icons/ai";
import { FiExternalLink } from "react-icons/fi";

/* ===== Contact Section ===== */
const ContactSection = styled.section`
  padding: 4rem 2rem;
  background: #0f1424;

  @media (max-width: 600px) {
    padding: 2rem 0.5rem;
  }
`;

const ContactTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 3rem;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactCard = styled.div`
  background: #1b213b;
  padding: 2rem;
  border-radius: 1rem;
`;

const ContactCardTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  color: #cdd6f4;

  svg {
    margin-right: 0.8rem;
    font-size: 1.2rem;
    color: #5ab9ff;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 0.8rem;
  margin-top: 1rem;

  a {
    width: 36px;
    height: 36px;
    background: #232a4d;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: 0.3s;
    color: #fff;
    font-size: 1rem;

    &:hover {
      background: #5ab9ff;
    }
  }
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  input,
  textarea {
    padding: 0.8rem;
    border-radius: 0.5rem;
    border: none;
    background: #2a2f4c;
    color: #fff;
    font-size: 0.95rem;

    &:focus {
      outline: 2px solid #5ab9ff;
    }
  }

  textarea {
    resize: none;
    min-height: 120px;
  }

  button {
    padding: 0.8rem;
    border-radius: 0.5rem;
    background: linear-gradient(90deg, #5ab9ff, #6366f1);
    color: #fff;
    font-weight: 600;
    font-size: 1rem;
    border: none;
    cursor: pointer;
    transition: 0.3s;

    &:hover {
      opacity: 0.9;
    }
  }
`;

/* ===== Footer ===== */
const Footer = styled.footer`
  background: #0b1020;
  padding: 1.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: #9aa5ff;

  span {
    color: #5ab9ff;
    font-weight: 600;
  }
`;

/* ===== Work Experience Section ===== */
const ExperienceSection = styled.section`
  padding: 4rem 2rem;
  background: #0f1424;
  text-align: center;

  @media (max-width: 600px) {
    padding: 2rem 0.5rem;
  }
`;

const ExperienceTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 3rem;
`;

const Timeline = styled.div`
  position: relative;
  margin: 0 auto;
  max-width: 700px;

  &:before {
    content: "";
    position: absolute;
    left: 20px;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, #5ab9ff, #6366f1);
  }
`;

const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 2.5rem;
  padding-left: 60px;
  text-align: left;
`;

const TimelineDot = styled.div`
  position: absolute;
  top: 15px;
  left: 8px;
  width: 14px;
  height: 14px;
  background: #5ab9ff;
  border-radius: 50%;
  border: 3px solid #0f1424;
`;

const ExpCard = styled.div`
  background: #1b213b;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
`;

const ExpRole = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #fff;
`;

const ExpCompany = styled.h4`
  font-size: 1rem;
  font-weight: 500;
  color: #9aa5ff;
  margin-bottom: 0.8rem;
`;

const ExpDesc = styled.p`
  font-size: 0.95rem;
  color: #cdd6f4;
  margin-bottom: 1rem;
`;

const ExpTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const ExpTag = styled.span`
  background: #232a4d;
  padding: 0.3rem 0.7rem;
  border-radius: 9999px;
  font-size: 0.8rem;
`;

const ExpYear = styled.span`
  position: absolute;
  top: 15px;
  right: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: #9aa5ff;
`;

const ResumeBtn = styled.a`
  margin-top: 2rem;
  display: inline-block;
  padding: 0.8rem 1.5rem;
  border-radius: 9999px;
  background: #3949ff;
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: 0.3s;

  &:hover {
    background: #2c38cc;
  }
`;


const ProjectsSection = styled.section`
  padding: 4rem 2rem;
  background: #0f1424;
  text-align: center;

  @media (max-width: 600px) {
    padding: 2rem 0.5rem;
  }
`;

const ProjectsTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 2.5rem;
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 0.7rem;
  }
`;

const ProjectCard = styled.div`
  background: #1b213b;
  border-radius: 1rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  min-height: 180px;

  @media (max-width: 600px) {
    min-height: 100px;
    padding: 0.7rem 0.3rem;
    align-items: center;
  }

  &:hover {
    transform: translateY(-5px);
  }
`;

const ProjectHeader = styled.div`
  background: ${(props) => props.gradient};
  padding: 2rem;
  color: #fff;
  font-size: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 600px) {
    padding: 1rem;
    font-size: 1.5rem;
  }
`;

const ProjectBody = styled.div`
  padding: 1.5rem;
  color: #cdd6f4;
  flex: 1;

  @media (max-width: 600px) {
    padding: 0.7rem 0.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

const ProjectName = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #fff;
  text-align: center;

  @media (max-width: 600px) {
    font-size: 1rem;
    margin-bottom: 0;
    white-space: normal;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 95%;
  }
`;

const ProjectDesc = styled.p`
  font-size: 0.95rem;
  margin-bottom: 1rem;

  @media (max-width: 600px) {
    display: none;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;

  @media (max-width: 600px) {
    display: none;
  }
`;

const Tag = styled.span`
  background: #232a4d;
  padding: 0.3rem 0.7rem;
  border-radius: 9999px;
  font-size: 0.8rem;
`;

const ProjectLinks = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  margin-top: auto;

  @media (max-width: 600px) {
    display: none;
  }
`;

const ProjectLinksMobile = styled.div`
  display: none;

  @media (max-width: 600px) {
    display: flex;
    gap: 0.7rem;
    justify-content: center;
    margin-top: 0.7rem;
  }
`;

const LinkBtn = styled.a`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #9aa5ff;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

const ViewAllBtn = styled.button`
  margin-top: 2rem;
  padding: 0.8rem 1.5rem;
  border-radius: 9999px;
  border: none;
  background: #3949ff;
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #2c38cc;
  }
`;

const TechSection = styled.section`
  padding: 4rem 2rem;
  background: #0f1424;
  text-align: center;
`;

const TechSectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 2.5rem;
`;

const TechGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
`;

const TechGridItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #1b213b;
  padding: 0.7rem 1.5rem;
  border-radius: 9999px;
  font-weight: 600;
  color: #fff;
  transition: all 0.3s ease;
  font-size: 1rem;

  svg {
    font-size: 1.3rem;
  }

  &:hover {
    background: #232a4d;
    transform: translateY(-3px);
  }
`;

/* ===== Global Style ===== */
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&family=Fira+Code:wght@400;600&display=swap');
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Poppins", sans-serif;
    background: #0f172a; /* lebih gelap agar partikel kontras */
    color: #fff;
  }
`;

/* ===== Navbar ===== */
const Navbar = styled.nav`
  display: flex; justify-content: space-between; align-items: center;
  padding: 1.2rem 3rem; background: #111a36; position: sticky; top: 0; z-index: 30;
  border-bottom: 1px solid rgba(122,182,255,0.08);
  @media (max-width: 900px) {
    flex-direction: column;
    padding: 1rem 1.2rem;
    gap: 0.7rem;
  }
`;
const Logo = styled.h1`
  font-size: 1.5rem; color: #7ab6ff; font-weight: 800;
  @media (max-width: 600px) {
    font-size: 1.1rem;
  }
`;
const NavLinks = styled.div`
  display: flex; gap: 1.5rem;
  a { color:#fff; text-decoration:none; font-weight:600; transition:.3s; }
  a:hover{ color:#7ab6ff; }
  @media (max-width: 600px) {
    gap: 0.7rem;
    font-size: 0.95rem;
  }
`;

/* ===== Hero with particles ===== */
const HeroSection = styled.section`
  position: relative;
  min-height: 92vh;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 3rem;
  align-items: center;
  padding: 3rem clamp(1.25rem, 5vw, 3rem);
  overflow: hidden;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    padding-top: 3rem;
    padding-bottom: 3rem;
    gap: 2rem;
  }
  @media (max-width: 600px) {
    padding: 1.2rem 0.5rem;
    min-height: 70vh;
  }
`;
const ParticlesCanvas = styled.canvas`
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  z-index: 0;
`;
const HeroLeft = styled.div`
  position: relative; z-index: 1;
  @media (max-width: 600px) {
    text-align: center;
  }
`;
const HeroRight = styled.div`
  position: relative; z-index: 1;
  display: flex; justify-content: center;
  @media (max-width: 980px) {
    margin-top: 2rem;
  }
`;
const Hello = styled.h2`margin:0; font-weight:600; color:#8fbaff; letter-spacing:.5px;`;
const Name = styled.h1`
  margin:.2rem 0 0;
  font-size: clamp(2.2rem, 5vw, 4rem);
  font-weight: 800; line-height: 1.05;
  @media (max-width: 600px) {
    font-size: 1.5rem;
  }
`;
const RoleLine = styled.p`
  margin: .8rem 0 0;
  font-size: clamp(1.05rem, 2.2vw, 1.35rem);
  color:#cbd5e1;
  @media (max-width: 600px) {
    font-size: 1rem;
  }
`;
const Typed = styled.span`
  color:#7ab6ff; font-weight:700; border-right:2px solid #7ab6ff; padding-right:4px;
`;
const Buttons = styled.div`
  display:flex; gap:1rem; margin-top:1.6rem; flex-wrap: wrap;
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 0.7rem;
    align-items: center;
  }
`;
const Button = styled.a`
  background: ${(p)=>p.bg || "linear-gradient(90deg,#7ab6ff,#7f7fff)"};
  color:#fff; padding:.85rem 1.5rem; border-radius:10px;
  text-decoration:none; font-weight:700; transition:.25s; box-shadow:0 8px 24px rgba(0,0,0,.18);
  &:hover{ filter:brightness(1.05); transform: translateY(-1px); }
`;
const SocialLinks = styled.div`
  display:flex; gap:1rem; margin-top:1.5rem;
  a{ color:#cbd5e1; font-size:1.35rem; transition:.2s; }
  a:hover{ color:#7ab6ff; transform:translateY(-2px); }
  @media (max-width: 600px) {
    justify-content: center;
    gap: 0.7rem;
  }
`;

/* ===== Terminal card (right) ===== */
const Terminal = styled.div`
  width: min(560px, 100%);
  background:#0b1224; border:1px solid rgba(148,163,184,.12);
  border-radius:16px; box-shadow:0 20px 50px rgba(0,0,0,.35);
  overflow:hidden; font-family: "Fira Code", monospace;
  @media (max-width: 600px) {
    width: 100%;
    font-size: 0.9rem;
  }
`;
const TermTop = styled.div`
  display:flex; align-items:center; gap:.5rem;
  padding:.6rem .9rem; background:#0f162c; border-bottom:1px solid rgba(148,163,184,.1);
`;
const Dot = styled.span`
  width:12px;height:12px;border-radius:50%;
  background:${p=>p.c||"#ef4444"}; display:inline-block;
`;
const Code = styled.pre`
  margin:0; padding:1.1rem 1.25rem 1.3rem; font-size:.95rem; line-height:1.7;
  color:#e5e7eb; white-space:pre-wrap;
  .prompt{ color:#22c55e; }
  .key{ color:#60a5fa; }
  .val{ color:#fbbf24; }
  .str{ color:#a78bfa; }
`;

/* ===== About Section (existing) ===== */
const AboutSection = styled.section`
  display:flex; align-items:center; justify-content:center; gap:3rem;
  padding: 4rem 3rem; background:#0f172a;
  @media (max-width: 900px){ flex-direction:column; text-align:center; gap:2rem; padding:2rem 1rem; }
`;
const AvatarWrapper = styled.div`flex:1; display:flex; justify-content:center;`;
const AvatarBox = styled.div`
  width:320px;height:320px;border-radius:20px;background:#111a36;
  display:flex;align-items:center;justify-content:center;border:2px solid #7ab6ff;
  @media (max-width: 600px) {
    width:180px;height:180px;
  }
`;
const AvatarCircle = styled.div`
  width:200px;height:200px;border-radius:50%;
  background: linear-gradient(145deg,#56c1ff,#7f7fff);
  display:flex;align-items:center;justify-content:center;font-size:5rem;
  @media (max-width: 600px) {
    width:100px;height:100px;font-size:2.5rem;
  }
`;
const AboutContent = styled.div`flex:1; max-width:600px;`;
const SectionTitle = styled.h2`
  font-size:2.4rem; font-weight:800; margin:0 0 1rem;
  span{ color:#7ab6ff; }
  @media (max-width: 600px) {
    font-size:1.3rem;
  }
`;
const AboutText = styled.p`
  color:#b3b3b3; line-height:1.8; margin-bottom:1rem;
  @media (max-width: 600px) {
    font-size:0.95rem;
  }
`;
const InfoGrid = styled.div`
  display:grid; grid-template-columns:repeat(2,1fr); gap:.8rem; margin:1rem 0 1.6rem;
  p{ margin:0; } strong{ color:#fff; }
  @media (max-width: 600px) {
    grid-template-columns:1fr;
    gap:0.5rem;
  }
`;
const CVButton = styled.a`
  display:inline-block; background:linear-gradient(90deg,#7ab6ff,#7f7fff);
  color:#fff; padding:.9rem 2rem; border-radius:10px; font-weight:700; text-decoration:none;
  &:hover{ filter:brightness(1.05); }
  @media (max-width: 600px) {
    padding:0.6rem 1.2rem;
    font-size:0.95rem;
  }
`;

/* ===== Skills Section (existing UI) ===== */
const SkillsWrapper = styled.section`
  padding:4rem 2rem;
  @media (max-width: 600px) {
    padding:2rem 0.5rem;
  }
`;
const Tabs = styled.div`
  display:flex; justify-content:center; gap:1rem; margin-bottom:2rem;
  @media (max-width: 600px) {
    gap:0.5rem;
    flex-direction:column;
    align-items:center;
  }
`;
const Tab = styled.button`
  background:${p=>p.active?"linear-gradient(90deg,#7ab6ff,#7f7fff)":"#111a36"};
  color:${p=>p.active?"#fff":"#94a3b8"}; border:none; padding:.7rem 1.5rem; border-radius:9px;
  font-weight:700; cursor:pointer; transition:.2s;
  @media (max-width: 600px) {
    padding:0.5rem 1rem;
    font-size:0.95rem;
  }
`;
const SkillsGrid = styled.div`
  display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:1.2rem; margin-bottom:2rem;
  @media (max-width: 600px) {
    grid-template-columns:1fr;
    gap:0.7rem;
  }
`;
const SkillCard = styled.div`
  background:#0b1224; padding:1rem 1.2rem; border-radius:12px;
  @media (max-width: 600px) {
    padding:0.7rem 0.7rem;
    font-size:0.95rem;
  }
`;
const SkillTitle = styled.div`
  display:flex; justify-content:space-between; margin-bottom:.5rem;
  @media (max-width: 600px) {
    font-size:0.95rem;
  }
`;
const ProgressBar = styled.div`
  height:8px; background:#1f2b47; border-radius:8px; overflow:hidden;
  div{ height:100%; width:${p=>p.level}%; background:linear-gradient(90deg,#7ab6ff,#7f7fff); transition:width 1s; }
  @media (max-width: 600px) {
    height:6px;
  }
`;
const TechWrapper = styled.div`
  text-align:center;
  @media (max-width: 600px) {
    margin-top:1.5rem;
  }
`;
const TechTitle = styled.h3`
  font-size:1.5rem; font-weight:700; margin:0 0 1rem;
  @media (max-width: 600px) {
    font-size:1.05rem;
  }
`;
const TechList = styled.div`
  display:flex; flex-wrap:wrap; justify-content:center; gap:.8rem;
  @media (max-width: 600px) {
    gap:0.4rem;
  }
`;
const TechItem = styled.span`
  background:#111a36; color:#cbd5e1; padding:.5rem 1rem; border-radius:20px; font-size:.9rem;
  display: flex; align-items: center;
  @media (max-width: 600px) {
    font-size:0.85rem;
    padding:0.35rem 0.7rem;
  }
`;

/* ===== Tiny typed hook (no external lib) ===== */
function useTyped(words, { typeSpeed=70, backSpeed=35, pause=1200 } = {}) {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState("");
  const [mode, setMode] = useState("type"); // "type" | "back"
  useEffect(() => {
    const word = words[idx % words.length];
    let t;
    if (mode === "type") {
      if (txt.length < word.length) {
        t = setTimeout(() => setTxt(word.slice(0, txt.length + 1)), typeSpeed);
      } else {
        t = setTimeout(() => setMode("back"), pause);
      }
    } else {
      if (txt.length > 0) {
        t = setTimeout(() => setTxt(word.slice(0, txt.length - 1)), backSpeed);
      } else {
        setMode("type");
        setIdx((i) => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(t);
  }, [txt, mode, idx, words, typeSpeed, backSpeed, pause]);
  return txt;
}

/* ===== Particles logic (canvas) ===== */
function ParticlesBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let W, H, DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

    const opts = { count: 75, maxDist: 120, speed: 0.4, radius: 2.2 };
    let points = [];

    function resize() {
      const { clientWidth, clientHeight } = canvas.parentElement;
      W = canvas.width = Math.floor(clientWidth * DPR);
      H = canvas.height = Math.floor(clientHeight * DPR);
      canvas.style.width = clientWidth + "px";
      canvas.style.height = clientHeight + "px";
      points = new Array(opts.count).fill().map(() => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * opts.speed * DPR,
        vy: (Math.random() - 0.5) * opts.speed * DPR
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      // glow background
      ctx.fillStyle = "rgba(17, 24, 39, .35)";
      ctx.fillRect(0, 0, W, H);

      // move + draw points
      ctx.fillStyle = "#7ab6ff";
      for (let p of points) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, opts.radius * DPR, 0, Math.PI * 2);
        ctx.fill();
      }
      // lines
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < opts.maxDist * DPR) {
            const alpha = 1 - d / (opts.maxDist * DPR);
            ctx.strokeStyle = `rgba(122,182,255,${0.18 * alpha})`;
            ctx.lineWidth = DPR;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <ParticlesCanvas ref={ref} />;
}

/* ===== App ===== */
export default function App() {
  const [activeTab, setActiveTab] = useState("programming");
  const typed = useTyped(["AI/ML Developer", "Fullstack Developer", "Data Scientist"], {
    typeSpeed: 70, backSpeed: 40, pause: 1000
  });

  const skills = {
    programming: [
      { name: "Python", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "SQL", level: 60 },
      { name: "PHP", level: 75 },
    ],
    ml: [
      { name: "TensorFlow", level: 90 },
      { name: "PyTorch", level: 85 },
      { name: "Scikit-Learn", level: 95 },
      { name: "NLP", level: 80 },
    ],
    tools: [
      { name: "Docker", level: 70 },
      { name: "Git", level: 90 },
      { name: "Flask/Django/FastApi", level: 85 },
      { name: "Laravel", level: 70 },
    ],
  };
  const techs = ["Python","TensorFlow","PyTorch","SQL","Data Analysis","NLP","Computer Vision","Docker","Git","Laravel"];

  return (
    <main>
      <GlobalStyle />
      <Navbar>
        <Logo>DevPortfolio</Logo>
        <NavLinks>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
        </NavLinks>
      </Navbar>

      {/* ===== HERO ===== */}
      <HeroSection id="home">
        <ParticlesBackground />
        <HeroLeft>
          <Hello>Hello, I'm</Hello>
          <Name>Alfin Gunawan</Name>
          <RoleLine>
            I’m a <Typed>{typed}</Typed>
          </RoleLine>
          <Buttons>
            <Button href="#contact">Hire Me</Button>
            <Button href="#projects" bg="#142046">View Projects</Button>
          </Buttons>
          <SocialLinks>
            <a href="#"><FaGithub /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaKaggle /></a>
          </SocialLinks>
        </HeroLeft>

        <HeroRight>
          <Terminal>
            <TermTop>
              <Dot c="#ef4444" /><Dot c="#f59e0b" /><Dot c="#22c55e" />
            </TermTop>
            <Code>
              <span className="prompt">$</span> <span className="key">whoami</span>{"\n"}
              AI/ML & Python Developer{"\n\n"}
              <span className="prompt">$</span> <span className="key">skills</span>{"\n"}
              <span className="str">['Python','TensorFlow','PyTorch','Scikit-Learn','NLP','Computer Vision']</span>{"\n\n"}
              <span className="prompt">$</span> <span className="key">experience</span>{"\n"}
              1 year building data & web solutions{"\n\n"}
              <span className="prompt">$</span> <span className="key">current_status</span>{"\n"}
              <span className="val">Building intelligent solutions</span>
            </Code>
          </Terminal>
        </HeroRight>
      </HeroSection>

      {/* ===== ABOUT ===== */}
      <AboutSection id="about">
        <AvatarWrapper>
          <AvatarBox><AvatarCircle>👤</AvatarCircle></AvatarBox>
        </AvatarWrapper>
        <AboutContent>
          <SectionTitle>About <span>Me</span></SectionTitle>
          <AboutText>
            Saya adalah seorang developer dengan pengalaman kurang dari 1 tahun
            dalam pengembangan web, data science, dan solusi AI/ML serta aplikasi Python.
          </AboutText>
          <AboutText>
            Dengan latar belakang teknik informatika & software engineering, saya membangun
            aplikasi web dan solusi end-to-end yang skalabel.
          </AboutText>
          <AboutText>
            Saya mengikuti program bootcamp Fullstack Developer untuk memperdalam kemampuan pengembangan aplikasi web. Dalam bootcamp tersebut, saya dipercaya menjadi ketua grup dan memimpin pengerjaan projek akhir berupa sistem digitalisasi pesantren Jember, mulai dari perancangan hingga implementasi.
          </AboutText>
          <InfoGrid>
            <p><strong>Name:</strong> Alfin Gunawan</p>
            <p><strong>Email:</strong> alfingunawan003@gmail.com</p>
            <p><strong>Location:</strong> Aceh, Indonesia</p>
            <p><strong>Experience:</strong> Under 1 Year</p>
          </InfoGrid>
          <CVButton href="/cv.pdf" download>Download CV</CVButton>
        </AboutContent>
      </AboutSection>

      {/* ===== SKILLS ===== */}
      <SkillsWrapper id="skills">
        <SectionTitle>My <span>Skills</span></SectionTitle>
        <Tabs>
          <Tab active={activeTab==="programming"} onClick={()=>setActiveTab("programming")}>Programming</Tab>
          <Tab active={activeTab==="ml"} onClick={()=>setActiveTab("ml")}>Machine Learning</Tab>
          <Tab active={activeTab==="tools"} onClick={()=>setActiveTab("tools")}>Tools & Frameworks</Tab>
        </Tabs>
        <SkillsGrid>
          {skills[activeTab].map((s)=>(
            <SkillCard key={s.name}>
              <SkillTitle><span>{s.name}</span><span>{s.level}%</span></SkillTitle>
              <ProgressBar level={s.level}><div/></ProgressBar>
            </SkillCard>
          ))}
        </SkillsGrid>
      </SkillsWrapper>

      {/* Technologies Section */}
      <TechSection id="tech">
        <TechSectionTitle>Technologies I Work With</TechSectionTitle>
        <TechGrid>
          <TechGridItem><FaPython /> Python</TechGridItem>
          <TechGridItem><SiTensorflow /> TensorFlow</TechGridItem>
          <TechGridItem><SiPytorch /> PyTorch</TechGridItem>
          <TechGridItem><FaDatabase /> SQL</TechGridItem>
          <TechGridItem><SiTableau /> Data Analysis</TechGridItem>
          <TechGridItem><MdOutlinePsychology /> NLP</TechGridItem>
          <TechGridItem><AiFillEye /> Computer Vision</TechGridItem>
          <TechGridItem><FaDocker /> Docker</TechGridItem>
          <TechGridItem><FaGitAlt /> Git</TechGridItem>
          <TechGridItem><FaAws /> AWS</TechGridItem>
        </TechGrid>
      </TechSection>
      {/* Projects Section */}
      <ProjectsSection id="projects">
        <ProjectsTitle>My <span style={{color:"#5ab9ff"}}>Projects</span></ProjectsTitle>
        <ProjectGrid style={{gridTemplateColumns: "repeat(3, 1fr)"}}>
          <ProjectCard>
            <ProjectHeader gradient="linear-gradient(135deg, #6366F1, #3B82F6)">
              🤖
            </ProjectHeader>
            <ProjectBody>
              <ProjectName>Named Entity Recognition For Event Detection On Simeulue News</ProjectName>
              <ProjectDesc>
                NER untuk mendeteksi entitas peristiwa yang terjadi dalam berita online kabupaten Simeulue Aceh dengan akurasi mencapai 98% dan F1-Score 81%
              </ProjectDesc>
              <Tags>
                <Tag>Python</Tag><Tag>BiLSTM-CNN</Tag><Tag>Flask</Tag><Tag>NLP</Tag>
              </Tags>
              <ProjectLinks>
                <LinkBtn href="https://github.com/AlfinGnw/ner-bilstm-cnn.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinks>
              <ProjectLinksMobile>
                <LinkBtn href="https://github.com/AlfinGnw/ner-bilstm-cnn.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinksMobile>
            </ProjectBody>
          </ProjectCard>
          <ProjectCard>
            <ProjectHeader gradient="linear-gradient(135deg, #6366F1, #3B82F6)">
              🤖
            </ProjectHeader>
            <ProjectBody>
              <ProjectName>Sentiment Analysis API</ProjectName>
              <ProjectDesc>
                NLP model untuk analisis sentimen teks pada komentar video tiktok tentang 3 pulau Aceh dengan akurasi 92%.
              </ProjectDesc>
              <Tags>
                <Tag>Python</Tag><Tag>BERT</Tag><Tag>NLP</Tag>
              </Tags>
              <ProjectLinks>
                <LinkBtn href="https://github.com/AlfinGnw/sentimen-analisis-tiktok-bert.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinks>
              <ProjectLinksMobile>
                <LinkBtn href="https://github.com/AlfinGnw/sentimen-analisis-tiktok-bert.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinksMobile>
            </ProjectBody>
          </ProjectCard>

          <ProjectCard>
            <ProjectHeader gradient="linear-gradient(135deg, #EC4899, #F43F5E)">
              👁️
            </ProjectHeader>
            <ProjectBody>
              <ProjectName>Recommendation System For Selecting Encryption Algorithms For Data Security</ProjectName>
              <ProjectDesc>
                Sistem rekomendasi untuk pemilihan algoritma enkripsi yang tepat guna meningkatkan keamanan data.
              </ProjectDesc>
              <Tags>
                <Tag>Python</Tag><Tag>TF-IDF</Tag><Tag>Cosine Similarity</Tag><Tag>CBF</Tag>
              </Tags>
              <ProjectLinks>
                <LinkBtn href="https://github.com/AlfinGnw/Recommendations-for-Selecting-Data-Security-Algorithms-CBF.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="https://youtu.be/XYqdpOPZG1k"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinks>
              <ProjectLinksMobile>
                <LinkBtn href="https://github.com/AlfinGnw/Recommendations-for-Selecting-Data-Security-Algorithms-CBF.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="https://youtu.be/XYqdpOPZG1k"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinksMobile>
            </ProjectBody>
          </ProjectCard>

          <ProjectCard>
            <ProjectHeader gradient="linear-gradient(135deg, #EC4899, #F43F5E)">
              👁️
            </ProjectHeader>
            <ProjectBody>
              <ProjectName>Penggajian Karyawan PT. Abriah Music</ProjectName>
              <ProjectDesc>
                Sistem penggajian karyawan berbasis web dengan fitur perhitungan gaji otomatis, laporan gaji, manajemen karyawan, pengajuan penarikan, bukti transaksi serta notifikasi whatsapp.
              </ProjectDesc>
              <Tags>
                <Tag>Python</Tag><Tag>Flask</Tag><Tag>MySql</Tag><Tag>Bootstrap</Tag>
              </Tags>
              <ProjectLinks>
                <LinkBtn href="#"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="https://app.abriahmusic.com/"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinks>
              <ProjectLinksMobile>
                <LinkBtn href="#"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="https://app.abriahmusic.com/"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinksMobile>
            </ProjectBody>
          </ProjectCard>

          <ProjectCard>
            <ProjectHeader gradient="linear-gradient(135deg, #EC4899, #F43F5E)">
              👁️
            </ProjectHeader>
            <ProjectBody>
              <ProjectName>SIMAQAH - Sistem Manajemen Qari - Qariah IPQAH Teupah Barat</ProjectName>
              <ProjectDesc>
                Sistem manajemen untuk pengelolaan data Qari dan Qariah di IPQAH Teupah Barat.
              </ProjectDesc>
              <Tags>
                <Tag>Python</Tag><Tag>Flask</Tag><Tag>MySql</Tag><Tag>Bootstrap</Tag>
              </Tags>
              <ProjectLinks>
                <LinkBtn href="https://github.com/AlfinGnw/ipqah-tebar.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinks>
              <ProjectLinksMobile>
                <LinkBtn href="https://github.com/AlfinGnw/ipqah-tebar.git"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinksMobile>
            </ProjectBody>
          </ProjectCard>

          <ProjectCard>
            <ProjectHeader gradient="linear-gradient(135deg, #EC4899, #F43F5E)">
              👁️
            </ProjectHeader>
            <ProjectBody>
              <ProjectName>E-Booking Ticket Wisata</ProjectName>
              <ProjectDesc>
                Sistem e-booking untuk pemesanan tiket wisata secara online.
              </ProjectDesc>
              <Tags>
                <Tag>Python</Tag><Tag>Flask</Tag><Tag>MySql</Tag><Tag>Bootstrap</Tag>
              </Tags>
              <ProjectLinks>
                <LinkBtn href="#"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinks>
              <ProjectLinksMobile>
                <LinkBtn href="#"><FaGithub /> Source Code</LinkBtn>
                <LinkBtn href="#"><FiExternalLink /> Live Demo</LinkBtn>
              </ProjectLinksMobile>
            </ProjectBody>
          </ProjectCard>
        </ProjectGrid>

        <ViewAllBtn>View All Projects →</ViewAllBtn>
      </ProjectsSection>

      {/* Work Experience Section */}
<ExperienceSection id="experience">
  <ExperienceTitle>
    Work <span style={{ color: "#5ab9ff" }}>Experience</span>
  </ExperienceTitle>
  
  <Timeline>
    {/* Freelance Software Developer */}
      <TimelineItem>
        <TimelineDot />
        <ExpCard>
        <ExpRole>Freelance Software Developer</ExpRole>
        <ExpCompany>Remote</ExpCompany>
        <ExpDesc>
          Menyelesaikan berbagai proyek pengembangan software dan jasa IT untuk klien individu maupun perusahaan. Fokus pada pembuatan aplikasi web, API, solusi AI/ML, serta konsultasi dan implementasi teknologi sesuai kebutuhan bisnis klien.
        </ExpDesc>
        <ExpTags>
          <ExpTag>Python</ExpTag>
          <ExpTag>Web Development</ExpTag>
          <ExpTag>AI/ML</ExpTag>
          <ExpTag>Consulting</ExpTag>
        </ExpTags>
        <ExpYear>2021 - Present</ExpYear>
        </ExpCard>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot />
        <ExpCard>
        <ExpRole>Freshgraduate Informatics</ExpRole>
        <ExpCompany>Universitas Malikussaleh</ExpCompany>
        <ExpDesc>
          Lulus dalam waktu 3 tahun 11 bulan dengan predikat cumlaude dan IPK 3.69. Mengembangkan dan men-deploy model machine learning untuk analisis data dan prediksi.
        </ExpDesc>
        <ExpTags>
          <ExpTag>Web Developer</ExpTag>
          <ExpTag>Machine Learning</ExpTag>
          <ExpTag>Data Mining</ExpTag>
          <ExpTag>Deep Learning</ExpTag>
        </ExpTags>
        <ExpYear>2021 - 2025</ExpYear>
        </ExpCard>
      </TimelineItem>

      <TimelineItem>
      <TimelineDot />
      <ExpCard>
        <ExpRole>Tribe Leader At LearningX Academy</ExpRole>
        <ExpCompany>PT. Global Investment Institusi - LX International X Kemendikbudristek</ExpCompany>
        <ExpDesc>
          Memimpin tim dalam pengembangan kurikulum dan materi pelatihan untuk program Fullstack Developer. Bekerja sama dengan berbagai pemangku kepentingan untuk memastikan kualitas dan relevansi materi.
        </ExpDesc>
        <ExpTags>
            <ExpTag>Narahubung</ExpTag>
            <ExpTag>Leadership</ExpTag>
            <ExpTag>Project Management</ExpTag>
        </ExpTags>
        <ExpYear>2023</ExpYear>
      </ExpCard>
    </TimelineItem>

    <TimelineItem>
      <TimelineDot />
      <ExpCard>
        <ExpRole>Internship</ExpRole>
        <ExpCompany>LearningX Academy - PT. Global Investment Institusi - LX International</ExpCompany>
        <ExpDesc>
          Mengikuti program bootcamp Fullstack Developer untuk memperdalam skill pengembangan aplikasi web. Berperan sebagai ketua grup dalam mengerjakan projek akhir berupa sistem digitalisasi pesantren Jember, mulai dari perancangan, koordinasi tim, hingga implementasi sistem.
        </ExpDesc>
        <ExpTags>
            <ExpTag>Fullstack Development</ExpTag>
            <ExpTag>Leadership</ExpTag>
            <ExpTag>Project Management</ExpTag>
            <ExpTag>Python</ExpTag>
            <ExpTag>Flask</ExpTag>
        </ExpTags>
        <ExpYear>2023</ExpYear>
      </ExpCard>
    </TimelineItem>
  </Timeline>

  <ResumeBtn href="/resume.pdf" download>
    Download Full Resume ⬇
  </ResumeBtn>
</ExperienceSection>

{/* Contact Section */}
<ContactSection id="contact">
  <ContactTitle>
    Contact <span style={{ color: "#5ab9ff" }}>Me</span>
  </ContactTitle>
  
  <ContactGrid>
    {/* Left Side */}
    <ContactCard>
      <ContactCardTitle>Get In Touch</ContactCardTitle>
      <p style={{ marginBottom: "1rem", color: "#cdd6f4" }}>
        Tertarik untuk bekerja sama? Silakan hubungi saya melalui form atau kontak di bawah ini.
      </p>

      <ContactItem>
        <i className="fas fa-envelope" /> alfingunawan003@gmail.com
      </ContactItem>
      <ContactItem>
        <i className="fas fa-phone" /> +62 82273341870
      </ContactItem>
      <ContactItem>
        <i className="fas fa-map-marker-alt" /> Lhokseumawe, Indonesia
      </ContactItem>

      <h4 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>Follow Me</h4>
      <SocialIcons>
        <a href="https://github.com/AlfinGnw"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/alfin-gunawan03"><FaLinkedin /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaKaggle /></a>
        <a href="https://www.instagram.com/alfin_gnw/"><FaInstagram /></a>
      </SocialIcons>
    </ContactCard>

    {/* Right Side */}
    <ContactCard>
      <ContactCardTitle>Send Message</ContactCardTitle>
      <ContactForm>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <input type="text" placeholder="Subject" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">
          Send Message 🚀
        </button>
      </ContactForm>
    </ContactCard>
  </ContactGrid>
</ContactSection>

{/* Footer */}
<Footer>
  © {new Date().getFullYear()} <span>Alfin Gunawan</span>. All rights reserved.  
  <br /> Fullstack Developer & AI/ML
</Footer>


    </main>
  );
}

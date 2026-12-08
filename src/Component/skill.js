import React from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiPrisma,
  SiGit,
  SiGithub,
  SiVercel,
  SiAndroid,
  SiDocker,
  SiThreedotjs,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbWorldWww, TbDeviceDesktop } from "react-icons/tb";
import SectionTitle from "./SectionTitle";
import "../Component/skill.css";

const skillCategories = [
  {
    title: "Development Areas",
    featured: true,
    skills: [
      { name: "Web Development", Icon: TbWorldWww },
      { name: "Android Development", Icon: SiAndroid },
      { name: "Desktop Applications", Icon: TbDeviceDesktop },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", Icon: SiExpress },
      { name: "REST APIs", Icon: TbApi, color: "#667eea" },
    ],
  },
  {
    title: "Database & ORM",
    skills: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
      { name: "Prisma ORM", Icon: SiPrisma },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub },
      { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
      { name: "Vercel", Icon: SiVercel },
    ],
  },
  {
    title: "Currently Exploring",
    skills: [
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Three.js", Icon: SiThreedotjs },
    ],
  },
];

// `color` is the brand colour of the icon; tools whose brand colour is black
// leave it out and use the text colour, so they stay visible in dark mode.
const SkillCategory = ({ title, skills, featured }) => (
  <div className={`skill-category ${featured ? "featured" : ""}`.trim()}>
    <h3 className="category-title">{title}</h3>
    <ul className="skills-grid">
      {skills.map(({ name, Icon, color }) => (
        <li key={name} className="skill-badge">
          <Icon
            className="skill-icon-small"
            style={color ? { color } : undefined}
            aria-hidden="true"
            focusable="false"
          />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Skills = () => (
  <div className="skills-section">
    <SectionTitle index="02" label="Skills" lead="My" highlight="Skills" />
    <div className="skills-container-new">
      {skillCategories.map((category) => (
        <SkillCategory key={category.title} {...category} />
      ))}
    </div>
  </div>
);

export default Skills;

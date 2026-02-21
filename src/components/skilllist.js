import Skill from "./skills";

export default function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="HTML + CSS" emoji="🎨" color="blue" />
      <Skill skill="JavaScript" emoji="⚡" color="yellow" />
      <Skill skill="React" emoji="⚛️" color="lightblue" />
      <Skill skill="Git & GitHub" emoji="🛠" color="orange" />
      <Skill skill="TailwindCSS" emoji="💨" color="skyblue" />
      <Skill skill="BootStrap" emoji="🅱️" color="skyblue" />
    </div>
  );
}
export default function Skill({ skill, emoji, color }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      {skill} {emoji}
    </div>
  );
}
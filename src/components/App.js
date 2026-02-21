import "../index.css";
import Avatar from "./Avatar";
import Intro from "./intro";
import SkillList from "./skilllist";

export default function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}


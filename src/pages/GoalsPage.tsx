export default function GoalsPage() {
  return (
    <>
      <div className="page-title">目标与规划</div>
      <div className="page-desc">本科阶段稳步积累，长期向 AI + 化学交叉方向深耕</div>
      <div className="grid-2">
        <div className="card">
          <h3>
            <span className="dot" />
            本科阶段目标
          </h3>
          <ul className="plain">
            <li>稳住学业绩点，保持上升势头</li>
            <li>参与大创项目、学科竞赛，补齐综测素质分</li>
            <li>积极争取三好学生、校级奖学金</li>
            <li>持续推进智能合成科研训练</li>
          </ul>
        </div>
        <div className="card">
          <h3>
            <span className="dot" />
            长期发展目标
          </h3>
          <ul className="plain">
            <li>夯实计算机编程与算法基础</li>
            <li>备考计算机方向研究生（跨考）</li>
            <li>深耕 AI + 化学交叉领域，探索 AI for Science</li>
          </ul>
        </div>
      </div>
    </>
  );
}

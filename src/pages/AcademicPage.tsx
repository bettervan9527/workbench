import GradeTable from "../components/GradeTable";

export default function AcademicPage() {
  return (
    <>
      <div className="page-title">学业档案</div>
      <div className="page-desc">能源化学专业 · 学业稳步向上，无挂科、无处分</div>

      <div className="stats">
        <div className="stat blue">
          <div className="label">大一平均绩点</div>
          <div className="value">3.67</div>
          <div className="hint">学业稳步向上</div>
        </div>
        <div className="stat">
          <div className="label">第一学期</div>
          <div className="value">3.53</div>
          <div className="hint">GPA</div>
        </div>
        <div className="stat up">
          <div className="label">第二学期</div>
          <div className="value">
            3.76 <small>▲ 0.23</small>
          </div>
          <div className="hint">较上学期提升</div>
        </div>
        <div className="stat">
          <div className="label">英语四级</div>
          <div className="value">
            443 <small>分</small>
          </div>
          <div className="hint">CET-4 已通过</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>
            <span className="dot" />
            基本情况
          </h3>
          <ul className="plain">
            <li>主修：无机化学、分析化学、概率论等</li>
            <li>完成大量无机、配位、物化综合实验</li>
            <li>已加入课题组：智能合成（AI-for-Science）方向</li>
          </ul>
        </div>
        <div className="card">
          <h3>
            <span className="dot" />
            绩点趋势
          </h3>
          <div className="chart">
            <div className="bar-col">
              <div className="bar" style={{ height: "84%" }}>
                <span>3.53</span>
              </div>
              <div className="bar-label">第一学期</div>
            </div>
            <div className="bar-col">
              <div className="bar" style={{ height: "94%" }}>
                <span>3.76</span>
              </div>
              <div className="bar-label">第二学期</div>
            </div>
            <div className="bar-col">
              <div className="bar" style={{ height: "92%" }}>
                <span>3.67</span>
              </div>
              <div className="bar-label">学年平均</div>
            </div>
          </div>
        </div>
      </div>

      <GradeTable />
    </>
  );
}

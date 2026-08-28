export default function SkillsPage() {
  return (
    <>
      <div className="page-title">技能与研究兴趣</div>
      <div className="page-desc">化学科研与计算机技术结合，聚焦 AI-for-Science</div>
      <div className="card">
        <h3>
          <span className="dot" />
          研究兴趣
        </h3>
        <div className="tags">
          <span className="tag">无机功能材料</span>
          <span className="tag">配位化学</span>
          <span className="tag teal">智能合成</span>
          <span className="tag teal">AI-for-Science</span>
          <span className="tag green">数据分析</span>
          <span className="tag green">机器学习</span>
        </div>
        <h3 style={{ marginTop: 20 }}>
          <span className="dot" />
          技能
        </h3>
        <div className="tags">
          <span className="tag">Python</span>
          <span className="tag amber">数据处理</span>
          <span className="tag amber">统计分析</span>
          <span className="tag">科研绘图</span>
          <span className="tag green">化学实验（无机/配位/物化）</span>
        </div>
      </div>
    </>
  );
}

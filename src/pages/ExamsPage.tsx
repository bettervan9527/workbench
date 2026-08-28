function TimelineItem({
  state,
  label,
  date,
  extra,
}: {
  state: "past" | "now" | "future";
  label: string;
  date: string;
  extra?: string;
}) {
  return (
    <div className={"tl-item " + state}>
      <div className="tl-dot" />
      <div>
        <div className="tl-label">{label}</div>
        <div className="tl-date">{date}</div>
        {extra && <div className="tl-extra">{extra}</div>}
      </div>
    </div>
  );
}

export default function ExamsPage() {
  return (
    <>
      <div className="page-title">考试备战</div>
      <div className="page-desc">官网核实：报名与考试时间以高亮标出，点击卡片底部链接直达官方报名页</div>
      <div className="exam-grid">
        <div className="card exam-card">
          <div className="exam-head">
            <div>
              <h3>全国计算机等级考试（NCRE）· 二级</h3>
              <div className="exam-sub">Python / MS Office 高级应用</div>
            </div>
            <span className="badge done">已报名 · 9月批次</span>
          </div>
          <div className="exam-timeline">
            <TimelineItem
              state="past"
              label="报名时间（河南省 · 已完成）"
              date="2026年6月25日 - 7月10日 · ✔ 已报名"
            />
            <TimelineItem
              state="now"
              label="第78次考试（9月批次）"
              date="2026年9月19日 - 21日"
              extra="准考证打印：9月14日 9:00 起"
            />
            <TimelineItem
              state="future"
              label="下次考次（2027年3月批次）"
              date="报名预计 2026年12月底 - 2027年1月"
              extra="以河南省教育考试院当次通知为准，注意提前关注"
            />
          </div>
          <div className="exam-links">
            <a href="https://ncre-bm.neea.cn/" target="_blank" rel="noopener noreferrer">
              全国报名系统 ncre-bm.neea.cn
            </a>
            <a href="https://ncre.neea.edu.cn/" target="_blank" rel="noopener noreferrer">
              考试院官网 ncre.neea.edu.cn
            </a>
          </div>
        </div>

        <div className="card exam-card">
          <div className="exam-head">
            <div>
              <h3>全国大学生数学竞赛（CMC）</h3>
              <div className="exam-sub">第十八届 · 非数学专业A类（化学可报）</div>
            </div>
            <span className="badge open">报名进行中</span>
          </div>
          <div className="exam-timeline">
            <TimelineItem
              state="now"
              label="报名时间（全国统一截止）"
              date="2026年10月19日前 · 以学校为单位报名"
              extra="河南大学具体截止时间请关注校教务处/数学与统计学院通知"
            />
            <TimelineItem
              state="now"
              label="初赛"
              date="2026年11月14日（周六）9:00 - 11:30"
              extra="考试内容：高等数学（约100元报名费）"
            />
            <TimelineItem state="future" label="决赛（入选后）" date="2027年4月 · 大连理工大学" />
          </div>
          <div className="exam-links">
            <a href="http://www.cmathc.cn/" target="_blank" rel="noopener noreferrer">
              全国大学生数学竞赛官网 cmathc.cn
            </a>
            <a href="https://www.cms.org.cn/" target="_blank" rel="noopener noreferrer">
              中国数学会官网 cms.org.cn
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

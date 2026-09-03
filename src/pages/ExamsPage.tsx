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

      <div className="section-subhead">🏆 近期竞赛与活动征集</div>
      <div className="exam-grid">
        <div className="card exam-card">
          <div className="exam-head">
            <div>
              <h3>第六届「创意河南」艺术设计大赛</h3>
              <div className="exam-sub">河南省教育厅主办 · 学生组（本专科/研究生）· 专业不限</div>
            </div>
            <span className="badge open">作品征集进行中</span>
          </div>
          <div className="exam-timeline">
            <TimelineItem
              state="now"
              label="作品提交（经学校遴选后上传大赛云平台）"
              date="2026年10月16日 24:00 截止"
              extra="注意：个人不能单独申报，须经学校（校级联络员）统一上传；关注本校组织通知"
            />
            <TimelineItem
              state="now"
              label="校级联络员报送截止"
              date="2026年9月15日前（学校层面）"
            />
            <TimelineItem
              state="future"
              label="大赛赛道与类别"
              date="创意河南艺术设计 / 艺术赋美乡村创意设计"
              extra="类别含视觉传达、数媒综合、文旅文创、艺术与科技（AIGC/元宇宙）等；每件作品设计者限3人以内"
            />
            <TimelineItem
              state="future"
              label="奖项设置"
              date="按学生组、教师组及作品类别分设一、二、三等奖及优秀奖"
              extra="作品须为2026年1月1日后原创设计，不收取任何费用"
            />
          </div>
          <div className="exam-links">
            <a href="https://cyhn.mh.chaoxing.com/" target="_blank" rel="noopener noreferrer">
              大赛云平台 cyhn.mh.chaoxing.com
            </a>
            <a href="http://jyt.henan.gov.cn/" target="_blank" rel="noopener noreferrer">
              河南省教育厅 jyt.henan.gov.cn
            </a>
          </div>
        </div>

        <div className="card exam-card">
          <div className="exam-head">
            <div>
              <h3>河南省「理响中原·社科润心」微视频征集</h3>
              <div className="exam-sub">省社科联等主办 · 全省高校师生/社科爱好者 · 河南大学新传院承办</div>
            </div>
            <span className="badge open">征集进行中 · 月底截止</span>
          </div>
          <div className="exam-timeline">
            <TimelineItem
              state="now"
              label="作品征集"
              date="2026年7月20日 - 9月30日"
              extra="⚠ 校内归口报送截止更早，尽快关注本校科研处通知"
            />
            <TimelineItem
              state="now"
              label="作品上传方式"
              date="自行发布至「顶端新闻」客户端或 B 站（全程公开可播）"
              extra="另将原视频上传百度网盘共享供存档复核；每人/团队限报1件"
            />
            <TimelineItem
              state="future"
              label="专家评审（初审 + 终审）"
              date="2026年10月"
              extra="作品类别：理论阐释 / 思政教育 / 传统文化 / 河南实践 / 社科普及 / AIGC创新"
            />
            <TimelineItem
              state="future"
              label="优秀作品全媒体展播"
              date="2026年11月 - 12月"
              extra="作品1-5分钟、横屏720P以上，创作周期须为2025年11月-2026年9月"
            />
          </div>
          <div className="exam-links">
            <a href="http://www.hnskl.org/" target="_blank" rel="noopener noreferrer">
              河南省社科联官网 hnskl.org
            </a>
            <a href="http://old.hnskl.org/gg/20260731/23960.html" target="_blank" rel="noopener noreferrer">
              通知原文（含附件申报表）
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowSquareOut, CaretRight, Check, CheckSquare, Code,
  DeviceMobile, DotsThree, Images, LinkSimple, List, MapPin, Play, Question,
  SpinnerGap, Timer, Warning, Wrench,
} from "@phosphor-icons/react";

const stages = [
  {
    id: 1, title: "开发方式回顾", minutes: 3,
    goal: "看懂传统开发与 Vibe Coding 的流程差异，以及人在其中承担的角色。",
    deliverable: "两种开发流程对照表",
    requirements: [
      ["传统开发", "需求 → 设计代码结构 → 查文档 → 写代码 → Debug → 部署。"],
      ["Vibe Coding", "描述需求 → AI 理解和写代码 → 运行 → 反馈 → 反复迭代 → 部署。"],
      ["人的角色", "从逐行写代码，转向描述目标、提供上下文、判断结果与持续验证。"],
    ],
    evidence: ["六步线性流程", "七步反馈循环", "目标、判断、验证"],
    resources: [{ label: "Vibe Coding 术语网站", url: "https://vibe-hub.org/" }],
  },
  {
    id: 2, title: "提示词开发", minutes: 12,
    goal: "把一句网站想法扩展成 AI 可以直接执行的结构化开发提示词。",
    deliverable: "完整网站提示词",
    requirements: [
      ["技术栈", "明确 React、TypeScript、Vite、Tailwind CSS 与图标库。"],
      ["内容与素材", "写清页面文案、字体、图片地址、颜色与预加载要求。"],
      ["状态逻辑", "定义 activeIndex、动画锁和移动端判断。"],
      ["布局交互", "描述中心、左右、背后角色，以及按钮和过渡反馈。"],
    ],
    evidence: ["技术约束", "可验证资源", "状态模型", "界面行为"],
    resources: [
      { label: "Motionsites", url: "https://motionsites.ai/" },
      { label: "3D Collectible Prompt", url: "https://motionsites.ai/?prompt=3d-collectible-hero" },
    ],
  },
  {
    id: 3, title: "TOONHUB 案例", minutes: 24,
    goal: "拆解并运行一个 3D 角色轮播网站，理解提示词如何转成真实界面。",
    deliverable: "可运行的 3D 角色轮播",
    requirements: [
      ["字体系统", "展示字体使用 Anton，正文使用 Inter，形成强烈层级。"],
      ["角色素材", "4 张透明 PNG 搭配各自的背景色与面板色。"],
      ["轮播角色", "根据 activeIndex 推导 center、left、right、back。"],
      ["动画节奏", "切换使用 650ms cubic-bezier，并在动画中锁定操作。"],
    ],
    evidence: ["Anton + Inter", "4 图 / 4 色", "索引派生位置", "650ms 操作锁"],
    resources: [{ label: "TOONHUB 提示词原型", url: "https://motionsites.ai/?prompt=3d-collectible-hero" }],
  },
  {
    id: 4, title: "Open Design 开发", minutes: 35,
    goal: "用自然语言和 Open Design 制作一张有明确内容、风格与禁区的招聘海报。",
    deliverable: "AI 内容小助理招聘海报",
    requirements: [
      ["岗位定位", "麦当 mdldm 招一个 AI 内容小助理：不是打杂，是一起做真实项目。"],
      ["核心卖点", "真实课程、AI 工具工作流、适合转行与内容创作者、远程协作。"],
      ["视觉语言", "铅笔手绘、创作者工作手册，加入电脑、便签、咖啡和时间线。"],
      ["明确禁区", "避免企业模板、廉价红黄促销感和过度赛博风。"],
    ],
    evidence: ["主副标题", "4 个卖点", "物件与画风", "反例约束"],
    resources: [{ label: "Open Design 中文站", url: "https://open-design.ai/zh/" }],
  },
  {
    id: 5, title: "设计能力工具箱", minutes: 44,
    goal: "提取参考网站的视觉规则，再用 Skills 让 AI 更稳定地执行设计。",
    deliverable: "可复用的设计风格规则",
    requirements: [
      ["Design Extractor", "从参考页面提取色彩、字体、间距与组件特征。"],
      ["Taste Skill", "提升 AI 对界面层级、节奏与设计品质的判断。"],
      ["Impeccable", "对完成的界面做系统化设计审查与打磨。"],
      ["Open Design Skill", "把 Open Design 工作流接入 AI 开发环境。"],
    ],
    evidence: ["风格特征", "设计判断", "完成度审查", "设计工作流"],
    resources: [
      { label: "Design Extractor", url: "https://www.design-extractor.com/" },
      { label: "Taste Skill", url: "https://github.com/Leonxlnx/taste-skill.git" },
      { label: "Impeccable", url: "https://github.com/pbakaus/impeccable.git" },
      { label: "Open Design Skill", url: "https://github.com/nexu-io/open-design.git" },
    ],
  },
  {
    id: 6, title: "预览和验证", minutes: 52,
    goal: "在发布前检查资源、轮播逻辑、操作反馈与移动端是否符合提示词。",
    deliverable: "验证报告",
    requirements: [
      ["资源预加载", "4 张角色图在首次切换前完成加载，避免画面闪烁。"],
      ["角色轮换", "任意角色切换后，center、left、right、back 始终唯一。"],
      ["操作锁定", "650ms 过渡期间阻止重复点击，避免状态错乱。"],
      ["手机适配", "小于 640px 时缩小角色和文案，并保持按钮易触控。"],
    ],
    evidence: ["4 / 4 图片就绪", "角色无重复", "650ms 后解锁", "640px 断点"],
    resources: [],
  },
  {
    id: 7, title: "GitHub + Vercel 部署", minutes: 60,
    goal: "把代码推送到 GitHub，通过 Vercel 发布，并在线完成最后验收。",
    deliverable: "可公开访问的网址",
    requirements: [
      ["GitHub 仓库", "创建仓库、提交代码，并确认素材文件已包含在版本中。"],
      ["Vercel 导入", "连接 GitHub 仓库，让 Vercel 自动识别并完成构建。"],
      ["线上验收", "检查网址、图片、轮播、手机端和再次部署是否正常。"],
    ],
    evidence: ["代码可追踪", "构建成功", "线上功能通过"],
    resources: [
      { label: "GitHub", url: "https://github.com/" },
      { label: "Vercel", url: "https://vercel.com/" },
    ],
  },
];

const toonItems = [
  { id: 1, src: "/assets/toonhub/toonhub-1.png", bg: "#F4845F", panel: "#F79B7F", name: "FOCUSED" },
  { id: 2, src: "/assets/toonhub/toonhub-2.png", bg: "#6BBF7A", panel: "#85CC92", name: "CURIOUS" },
  { id: 3, src: "/assets/toonhub/toonhub-3.png", bg: "#E882B4", panel: "#ED9DC4", name: "BOLD" },
  { id: 4, src: "/assets/toonhub/toonhub-4.png", bg: "#6EB5FF", panel: "#8DC4FF", name: "FREE" },
];

const validationSeed = [
  { id: "prompt", label: "提示词完整性", icon: Code, status: "active", description: "检查技术栈、素材、状态、布局和动效是否都写成可执行要求。" },
  { id: "assets", label: "资源预加载", icon: Images, status: "warning", description: "确认 4 张角色图片在交互前加载完成，首次切换不出现空白或闪烁。" },
  { id: "carousel", label: "轮播交互", icon: Timer, status: "warning", description: "连续测试左右按钮，确认角色位置正确，并在 650ms 动画期间锁定重复操作。" },
  { id: "mobile", label: "手机适配", icon: DeviceMobile, status: "passed", description: "在 640px 以下检查角色比例、内容顺序、触控尺寸和横向溢出。" },
];

const initialIssues = [
  { id: "06-01", level: "警告", location: "轮播按钮", detail: "切换期间需要锁定操作", validation: 2 },
  { id: "06-02", level: "建议", location: "角色素材", detail: "4 张图片需要预加载", validation: 1 },
];

function WindowTitle({ children, actions = true }) {
  return <div className="window-title"><span>{children}</span>{actions && <span className="window-actions" aria-hidden="true"><span>—</span><span>□</span></span>}</div>;
}

function StatusGlyph({ status }) {
  if (status === "passed") return <Check weight="bold" />;
  if (status === "warning") return <Warning weight="fill" />;
  return <span className="target-dot" />;
}

export function App() {
  const [activeStage, setActiveStage] = useState(3);
  const [selectedRequirement, setSelectedRequirement] = useState(0);
  const [selectedValidation, setSelectedValidation] = useState(0);
  const [activeToon, setActiveToon] = useState(0);
  const [toonAnimating, setToonAnimating] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [runState, setRunState] = useState("idle");
  const [issues, setIssues] = useState(initialIssues);
  const [notice, setNotice] = useState("选择课程知识点查看证据；右键问题行或点击省略号可调用操作菜单。");

  const stage = useMemo(() => stages.find((item) => item.id === activeStage) ?? stages[2], [activeStage]);
  const validationItems = useMemo(() => validationSeed.map((item) => ({ ...item, status: runState === "done" ? "passed" : item.status })), [runState]);
  const progress = Math.round((stage.minutes / 60) * 100);

  useEffect(() => {
    toonItems.forEach(({ src }) => { const image = new Image(); image.src = src; });
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") { setContextMenu(null); setMenuOpen(false); setHelpOpen(false); }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const selectStage = (id) => {
    setActiveStage(id);
    setSelectedRequirement(0);
    setNotice(`已切换到第 ${String(id).padStart(2, "0")} 阶段：${stages[id - 1].title}`);
  };

  const changeToon = (direction) => {
    if (toonAnimating) return;
    setToonAnimating(true);
    setActiveToon((current) => (current + direction + toonItems.length) % toonItems.length);
    setNotice("TOONHUB 正在切换角色，650ms 内已锁定重复操作。");
    window.setTimeout(() => setToonAnimating(false), 650);
  };

  const toonRole = (index) => {
    const difference = (index - activeToon + toonItems.length) % toonItems.length;
    if (difference === 0) return "center";
    if (difference === 1) return "right";
    if (difference === toonItems.length - 1) return "left";
    return "back";
  };

  const openIssueMenu = (event, issue) => {
    event.preventDefault();
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    setContextMenu({ issue, x: Math.min(event.clientX || rect.right, window.innerWidth - 190), y: Math.min(event.clientY || rect.bottom, window.innerHeight - 150) });
  };

  const runChecks = () => {
    if (runState === "running") return;
    setRunState("running");
    setNotice("正在检查提示词、4 张角色素材、650ms 轮播锁与手机端布局…");
    window.setTimeout(() => {
      setRunState("done");
      setIssues([]);
      setNotice("完整检查已通过：4 项验证完成，2 个问题已生成修复建议。");
    }, 1100);
  };

  const contextAction = (action) => {
    const issue = contextMenu?.issue;
    if (!issue) return;
    if (action === "explain") { setSelectedValidation(issue.validation); setNotice(`${issue.detail}：否则首次切换可能闪烁，或连续点击导致角色状态错乱。`); }
    if (action === "locate") { setActiveStage(6); setSelectedRequirement(issue.validation === 1 ? 0 : 2); setNotice(`已在预览与验证阶段定位：${issue.location}`); }
    if (action === "suggest") setNotice(`修改建议：为“${issue.detail}”加入图片预加载和 650ms isAnimating 操作锁。`);
    setContextMenu(null);
  };

  return (
    <main className="prototype-page" onClick={() => setContextMenu(null)}>
      <section className="crt-shell" aria-label="Vibe Coding 网页设计课程工作台">
        <header className="topbar">
          <div className="brand-block"><strong>双路径工作台</strong><span>Vibe Coding 网页设计课：从提示词、Open Design 到 GitHub + Vercel</span></div>
          <div className="course-progress" aria-label={`课程进度 ${stage.minutes} 分钟，共 60 分钟`}>
            <span>课程进度</span><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><b>{String(stage.minutes).padStart(2, "0")} / 60 MIN</b>
          </div>
          <div className="top-actions">
            <div className="popover-anchor">
              <button className="top-button" onClick={(event) => { event.stopPropagation(); setMenuOpen((value) => !value); setHelpOpen(false); }} aria-expanded={menuOpen}>菜单</button>
              {menuOpen && <div className="top-popover" onClick={(event) => event.stopPropagation()}>
                <button onClick={() => { selectStage(1); setMenuOpen(false); }}>从头开始</button>
                <button onClick={() => { setNotice("学习笔记已打开：选中的知识点会汇总在这里。"); setMenuOpen(false); }}>学习笔记</button>
                <button onClick={() => { setNotice("课程进度已保存在当前浏览器。"); setMenuOpen(false); }}>保存进度</button>
              </div>}
            </div>
            <div className="popover-anchor">
              <button className="top-button" onClick={(event) => { event.stopPropagation(); setHelpOpen((value) => !value); setMenuOpen(false); }} aria-expanded={helpOpen}>帮助</button>
              {helpOpen && <div className="top-popover help-popover" onClick={(event) => event.stopPropagation()}>单击知识点查看解释；切换预览角色观察动画锁；右键问题行或点击省略号执行操作。</div>}
            </div>
          </div>
        </header>

        <div className="main-workspace">
          <aside className="course-nav window-panel">
            <WindowTitle>课程导航</WindowTitle>
            <nav aria-label="课程章节">
              {stages.map((item) => {
                const isActive = item.id === activeStage;
                const isDone = item.id < activeStage || runState === "done";
                return <button key={item.id} className={`stage-link ${isActive ? "active" : ""}`} onClick={() => selectStage(item.id)}>
                  <span className="stage-node">{isActive ? <CaretRight weight="fill" /> : isDone ? <Check weight="bold" /> : <span />}</span>
                  <b>{String(item.id).padStart(2, "0")}</b><span>{item.title}</span>
                </button>;
              })}
            </nav>
            <div className="current-goal"><span>当前目标</span><p>{stage.goal}</p><small>交付物：{stage.deliverable}</small></div>
          </aside>

          <section className="workbench window-panel">
            <div className="stage-bar">STAGE {String(stage.id).padStart(2, "0")} · {stage.title}</div>
            <div className="workbench-grid">
              <section className="brief-pane inner-panel">
                <WindowTitle>PROMPT / PRD</WindowTitle>
                <div className="pane-content">
                  <span className="section-kicker">目标</span><p className="stage-goal">{stage.goal}</p><span className="section-kicker">关键要求</span>
                  <div className="requirement-list">
                    {stage.requirements.map(([label, detail], index) => <button key={label} className={selectedRequirement === index ? "selected" : ""} onClick={() => { setSelectedRequirement(index); setNotice(`${label}：${detail}`); }}>
                      <b>{index + 1}</b><span><strong>{label}</strong><small>{detail}</small></span>
                    </button>)}
                  </div>
                  {stage.resources.length > 0 && <div className="resource-list">
                    <span className="section-kicker">课程资源</span>
                    {stage.resources.map((resource) => <a key={resource.url} href={resource.url} target="_blank" rel="noreferrer"><LinkSimple weight="bold" /><span>{resource.label}</span><ArrowSquareOut /></a>)}
                  </div>}
                  <p className="deliverable">交付物：{stage.deliverable}</p>
                </div>
              </section>

              <section className="evidence-pane inner-panel">
                <WindowTitle>EVIDENCE MAP</WindowTitle>
                <div className="evidence-list">
                  {stage.requirements.map(([label], index) => <button key={label} className={selectedRequirement === index ? "selected" : ""} onClick={() => setSelectedRequirement(index)}>
                    <b>{index + 1}</b><span>{label}</span><small>证据：{stage.evidence[index]}</small>
                  </button>)}
                </div>
              </section>

              <section className="preview-pane inner-panel">
                <WindowTitle>WEB.PREVIEW · TOONHUB</WindowTitle>
                <div className="site-preview toon-preview" style={{ backgroundColor: toonItems[activeToon].bg }}>
                  <div className="toon-topline"><strong>TOONHUB</strong><span>COLLECTIBLE 3D / 04</span></div>
                  <div className="toon-stage" style={{ "--toon-panel": toonItems[activeToon].panel }}>
                    <span className="toon-ghost">3D SHAPE</span>
                    {toonItems.map((item, index) => <img key={item.id} className={`toon-character toon-${toonRole(index)}`} src={item.src} alt={`${item.name} 3D 角色`} />)}
                    <span className="toon-index">0{activeToon + 1}</span>
                  </div>
                  <div className="toon-footer">
                    <div className="toon-controls">
                      <button aria-label="上一个角色" onClick={() => changeToon(-1)} disabled={toonAnimating}><ArrowLeft weight="bold" /></button>
                      <button aria-label="下一个角色" onClick={() => changeToon(1)} disabled={toonAnimating}><ArrowRight weight="bold" /></button>
                    </div>
                    <p><b>{toonItems[activeToon].name}</b><span>Four attitudes. One playful 3D world.</span></p>
                    <button className="discover-button" onClick={() => setNotice("TOONHUB 案例：主行动按钮反馈正常。")}>DISCOVER IT <ArrowRight weight="bold" /></button>
                  </div>
                </div>
              </section>
            </div>
          </section>

          <aside className="validation-panel window-panel">
            <WindowTitle>VALIDATION</WindowTitle>
            <div className="validation-content">
              <span className="validation-count">检查项（4/4）</span>
              <div className="validation-list">
                {validationItems.map((item, index) => {
                  const Icon = item.icon;
                  return <button key={item.id} className={selectedValidation === index ? "selected" : ""} onClick={() => { setSelectedValidation(index); setNotice(item.description); }} onContextMenu={(event) => openIssueMenu(event, initialIssues.find((issue) => issue.validation === index) ?? initialIssues[0])}>
                    <span className={`validation-status ${item.status}`}><StatusGlyph status={item.status} /></span><Icon weight="duotone" /><span>{item.label}</span>
                  </button>;
                })}
              </div>
              <div className="validation-explanation"><span>说明</span><p>{validationItems[selectedValidation].description}</p><ul><li>要求可以被检查</li><li>资源加载无闪烁</li><li>轮播状态不冲突</li><li>手机端可操作</li></ul><strong>{runState === "done" ? "当前状态：全部通过" : "当前状态：发现 2 个问题"}</strong></div>
            </div>
          </aside>

          <section className="issue-log window-panel" onClick={(event) => event.stopPropagation()}>
            <div className="issue-header"><strong>ISSUE.LOG</strong><span>—　□</span></div>
            <div className="issue-table">
              <div className="issue-row issue-labels"><span>ID</span><span>级别</span><span>位置</span><span>问题描述</span><span /></div>
              {issues.length ? issues.map((issue) => <div className="issue-row" key={issue.id} onContextMenu={(event) => openIssueMenu(event, issue)}>
                <span>{issue.id}</span><b>{issue.level}</b><span>{issue.location}</span><span>{issue.detail}</span><button aria-label={`打开 ${issue.detail} 的操作菜单`} onClick={(event) => openIssueMenu(event, issue)}><DotsThree weight="bold" /></button>
              </div>) : <div className="issue-empty"><CheckSquare weight="duotone" /> 没有待处理问题</div>}
            </div>
          </section>
        </div>

        <footer className="command-bar">
          <span>模式：网页设计课</span><span>案例：TOONHUB</span><span>工具：AI + Open Design</span>
          <button className="run-button" onClick={runChecks} disabled={runState === "running"}>{runState === "running" ? <SpinnerGap className="spin" /> : runState === "done" ? <Check /> : <Play weight="fill" />}{runState === "running" ? "正在检查" : runState === "done" ? "检查已通过" : "运行完整检查"}</button>
          <button className="footer-button" onClick={() => selectStage(Math.max(1, activeStage - 1))}><ArrowLeft /> 上一步</button>
          <button className="footer-button" onClick={() => selectStage(Math.min(7, activeStage + 1))} disabled={activeStage === 7}>下一步 <ArrowRight /></button>
          <span className="save-state">自动保存：已开启 <i /></span>
        </footer>

        <div className="notice-bar" role="status"><List />{notice}</div>
        {contextMenu && <div className="context-menu" style={{ left: contextMenu.x, top: contextMenu.y }} onClick={(event) => event.stopPropagation()} role="menu">
          <button onClick={() => contextAction("explain")}><Question />解释问题</button><button onClick={() => contextAction("locate")}><MapPin />定位到预览</button><button onClick={() => contextAction("suggest")}><Wrench />生成修改建议</button>
        </div>}
      </section>
    </main>
  );
}

import { useState, useEffect } from "react";
import { Mail, Github } from "lucide-react";
import quickmenuAdmin from "@/assets/quickmenu-admin.jpg";
import quickmenuLive from "@/assets/quickmenu-live.jpg";
import domainHub from "@/assets/domain-hub.png";
import prdSite from "@/assets/prd-site.png";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "timeline", "skills", "projects", "how-i-work", "contact"];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "홈" },
    { id: "about", label: "소개" },
    { id: "timeline", label: "타임라인" },
    { id: "skills", label: "스킬" },
    { id: "projects", label: "프로젝트" },
    { id: "how-i-work", label: "일하는 방식" },
    { id: "contact", label: "연락" },
  ];

  return (
    <div style={{ fontFamily: "'Noto Sans KR', sans-serif", backgroundColor: "#1E1E28", color: "#F0F0F0", minHeight: "100vh" }}>

      {/* Nav */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, backgroundColor: "rgba(30,30,40,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700, fontSize: 18, color: "#F5C200", letterSpacing: "-0.5px" }}>Se Young Byun</span>
          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 28 }} className="desktop-nav">
            {navItems.map(item => (
              <button key={item.id} onClick={() => scrollTo(item.id)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: activeSection === item.id ? 700 : 400, color: activeSection === item.id ? "#F5C200" : "#AAAAAA", transition: "color 0.2s", padding: "4px 0" }}>
                {item.label}
              </button>
            ))}
          </div>
          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: "#F0F0F0", display: "none" }} className="hamburger">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ backgroundColor: "#1E1E28", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "12px 24px 20px" }}>
            {navItems.map(item => (
              <button key={item.id} onClick={() => scrollTo(item.id)}
                style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", fontSize: 15, padding: "10px 0", color: activeSection === item.id ? "#F5C200" : "#CCCCCC", fontWeight: activeSection === item.id ? 700 : 400 }}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px 40px", textAlign: "center" }}>
        <div style={{ maxWidth: 720 }}>
          <p style={{ fontSize: 13, letterSpacing: 3, color: "#F5C200", marginBottom: 20, textTransform: "uppercase", fontWeight: 600 }}>Web Developer & Product Planner</p>
          <h1 style={{ fontSize: "clamp(40px, 8vw, 76px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 28, color: "#FFFFFF", letterSpacing: "-2px" }}>
            <span style={{ color: "#F5C200" }}>개발자</span>에서<br />PM으로 성장 중
          </h1>
          <p style={{ fontSize: "clamp(15px, 2.5vw, 19px)", color: "#AAAAAA", lineHeight: 1.8, marginBottom: 48 }}>
            9년간 문제를 <span style={{ color: "#F5C200", fontWeight: 600 }}>코드로 풀어온 개발자</span>,<br />이제 무엇을 만들지 정의하는 <span style={{ color: "#F5C200", fontWeight: 600 }}>PM으로.</span>
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("projects")}
              style={{ backgroundColor: "#F5C200", color: "#1E1E28", border: "none", borderRadius: 40, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "opacity 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
              프로젝트 보기
            </button>
            <button onClick={() => scrollTo("contact")}
              style={{ backgroundColor: "transparent", color: "#F0F0F0", border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: 40, padding: "14px 32px", fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "border-color 0.2s" }}>
              연락하기
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "100px 24px", backgroundColor: "#252530" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#F5C200", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>About Me</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginBottom: 48, color: "#FFFFFF" }}>저를 소개합니다</h2>
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: 24 }}>
            <div style={{ backgroundColor: "#1E1E28", borderRadius: 16, padding: 28, border: "1px solid rgba(255,255,255,0.07)" }}>
              <p style={{ fontSize: 11, letterSpacing: 2, color: "#F5C200", marginBottom: 12, textTransform: "uppercase" }}>학력</p>
              {["한신대 컴퓨터 공학부 졸업"].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                  <span style={{ color: "#F5C200", fontSize: 16 }}>✓</span>
                  <span style={{ fontSize: 14, color: "#DDDDDD", lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: "#1E1E28", borderRadius: 16, padding: 28, border: "1px solid rgba(255,255,255,0.07)" }}>
              <p style={{ fontSize: 11, letterSpacing: 2, color: "#F5C200", marginBottom: 12, textTransform: "uppercase" }}>경력사항</p>
              {[
                "(주) 에이엠아이시스템즈 · 웹디자이너 (2015–2017)",
                "(주) 크리에이터링크 · 웹개발/기획 (2017–현재)",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                  <span style={{ color: "#F5C200", fontSize: 16 }}>✓</span>
                  <span style={{ fontSize: 14, color: "#DDDDDD", lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: "#1E1E28", borderRadius: 16, padding: 28, border: "1px solid rgba(255,255,255,0.07)" }}>
              <p style={{ fontSize: 11, letterSpacing: 2, color: "#F5C200", marginBottom: 12, textTransform: "uppercase" }}>자격사항</p>
              {["정보처리기사", "SQL 개발자 (SQLD)"].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                  <span style={{ color: "#F5C200", fontSize: 16 }}>✓</span>
                  <span style={{ fontSize: 14, color: "#DDDDDD", lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 24, backgroundColor: "#1E1E28", borderRadius: 16, padding: 28, border: "1px solid rgba(245,194,0,0.2)" }}>
            <p style={{ fontSize: 15, color: "#CCCCCC", lineHeight: 1.9 }}>
              웹디자이너로 시작해 개발자를 거쳐 PM으로 전환 중인 <strong style={{ color: "#FFFFFF" }}>변세영</strong>입니다.<br />
              9년간 일하면서 항상 기준은 하나였습니다 — <strong style={{ color: "#F5C200" }}>"이 기능이 CS 문의를 줄이는가."</strong><br />
              디자인·개발·기획 세 직군을 직접 경험하며 각 팀의 언어로 소통하고 조율해 왔습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#F5C200", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>Career Timeline</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginBottom: 56, color: "#FFFFFF" }}>걸어온 길</h2>
          <div style={{ position: "relative", paddingLeft: 32 }}>
            <div style={{ position: "absolute", left: 8, top: 8, bottom: 8, width: 2, backgroundColor: "rgba(245,194,0,0.25)" }} />
            {[
              { period: "2017.12 — 현재", company: "(주) 크리에이터링크", role: "웹 개발 + 기획 겸직", desc: "사이트 빌더/커머스 솔루션 개발, 기능 스펙 정의, 요금제 정책 설계, 디자이너·테스터 조율" },
              { period: "2017.05 — 2017.10", company: "내일배움카드 수료", role: "IoT Java Specialist 양성과정", desc: "IoT환경 정보시스템 구축을 위한 Java Specialist 양성" },
              { period: "2015.09 — 2017.04", company: "(주) 에이엠아이시스템즈", role: "웹 디자이너", desc: "UI/UX 디자인, 웹사이트 디자인 및 퍼블리싱" },
              { period: "2012.02 — 2016.02", company: "한신대학교", role: "컴퓨터공학부 (4년제)", desc: "졸업" },
            ].map((item, i) => (
              <div key={i} style={{ position: "relative", marginBottom: 36, paddingLeft: 24 }}>
                <div style={{ position: "absolute", left: -28, top: 6, width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F5C200", border: "3px solid #1E1E28" }} />
                <p style={{ fontSize: 12, color: "#F5C200", marginBottom: 4, fontWeight: 600 }}>{item.period}</p>
                <p style={{ fontSize: 17, fontWeight: 700, color: "#FFFFFF", marginBottom: 2 }}>{item.company}</p>
                <p style={{ fontSize: 13, color: "#AAAAAA", marginBottom: 6 }}>{item.role}</p>
                <p style={{ fontSize: 13, color: "#888888", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Skills */}
      <section id="skills" style={{ padding: "100px 24px", backgroundColor: "#252530" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#F5C200", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>Core Skills</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginBottom: 16, color: "#FFFFFF" }}>강점을 만드는 기술과 역량</h2>

          <div style={{ marginBottom: 40 }}>
            <p style={{ fontSize: 13, color: "#888888", marginBottom: 20, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>기술 이해 (Technical)</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {[
                { title: "JavaScript / PHP", level: "상", desc: "프론트·백엔드 구조를 이해해 개발자의 요구사항을 정확한 단위로 조율" },
                { title: "웹 빌더 / 커머스 도메인", level: "상", desc: "요금제, 도메인, 결제 정책 등 솔루션 구조 전반 이해" },
                { title: "SQL (SQLD)", level: "중", desc: "데이터를 직접 조회해 기능 우선순위와 개선 근거를 확인" },
              ].map((item, i) => (
                <div key={i} style={{ backgroundColor: "#1E1E28", borderRadius: 14, padding: "22px 24px", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>{item.title}</p>
                    <span style={{ fontSize: 11, fontWeight: 700, color: item.level === "상" ? "#1E1E28" : "#F5C200", backgroundColor: item.level === "상" ? "#F5C200" : "rgba(245,194,0,0.15)", border: item.level === "상" ? "none" : "1px solid rgba(245,194,0,0.4)", borderRadius: 20, padding: "2px 10px", whiteSpace: "nowrap" }}>{item.level}</span>
                  </div>
                  <p style={{ fontSize: 12, color: "#888888", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontSize: 13, color: "#F5C200", marginBottom: 20, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>PM 역량 (Product)</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {[
                { title: "정책 설계", desc: "요금제·설정 조합별 기능 접근 정책을 매트릭스로 설계" },
                { title: "직군 간 조율", desc: "디자이너·테스터·개발 사이에서 일정과 디데이 관리" },
                { title: "CS 기반 우선순위", desc: '"이 기능이 문의를 줄이는가"를 기준으로 한 의사결정' },
              ].map((item, i) => (
                <div key={i} style={{ backgroundColor: "#1E1E28", borderRadius: 14, padding: "22px 24px", border: "1px solid rgba(245,194,0,0.2)" }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#F5C200", marginBottom: 10 }}>{item.title}</p>
                  <p style={{ fontSize: 12, color: "#888888", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#F5C200", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>Projects</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginBottom: 56, color: "#FFFFFF" }}>주요 프로젝트</h2>

          {/* Project 01 */}
          <div style={{ backgroundColor: "#252530", borderRadius: 20, padding: "36px 40px", marginBottom: 32, border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1E1E28", backgroundColor: "#F5C200", borderRadius: 4, padding: "3px 10px" }}># 01</span>
              <span style={{ fontSize: 11, color: "#4CAF50", backgroundColor: "rgba(76,175,80,0.15)", borderRadius: 4, padding: "3px 10px", fontWeight: 600 }}>2025.09 라이브</span>
            </div>
            <h3 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 800, color: "#FFFFFF", marginBottom: 8 }}>퀵메뉴 셀프서비스 기능 출시</h3>
            <p style={{ fontSize: 14, color: "#F5C200", marginBottom: 28, fontWeight: 600 }}>개발팀 수동 작업을 제품 기능으로 전환</p>
            <div style={{ display: "grid", gap: 16 }}>
              {[
                { label: "배경", text: "퀵메뉴·채팅앱 버튼 설치 요청마다 개발자가 스크립트를 수동 삽입 → CS 접수·대기 반복" },
                { label: "역할", text: "기능 스펙 정의, 레거시(모바일 전용 버튼 등) 지원 종료·충돌 방지 정책 수립" },
                { label: "설계", text: "PC/모바일 개별 설정, 최대 10개, 이미지형 지원, 비즈니스 요금제 전용(수익화 연계)" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#F5C200", backgroundColor: "rgba(245,194,0,0.12)", borderRadius: 4, padding: "3px 10px", whiteSpace: "nowrap", marginTop: 2 }}>{item.label}</span>
                  <p style={{ fontSize: 14, color: "#CCCCCC", lineHeight: 1.7 }}>{item.text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, padding: "20px 24px", backgroundColor: "#1E1E28", borderRadius: 12, borderLeft: "3px solid #F5C200" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#AAAAAA", marginBottom: 10 }}>핵심 기여</p>
              {[
                "사용자가 직접 아이콘 등록·링크 연결하는 셀프서비스 구조로 전환",
                "출시 후 관련 수동 작업·CS 문의 0건 — 개발팀 반복 운영 업무 제거",
              ].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ color: "#F5C200", marginTop: 2 }}>✓</span>
                  <p style={{ fontSize: 14, color: "#FFFFFF", lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, padding: "20px 24px", backgroundColor: "#1E1E28", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#AAAAAA", marginBottom: 16 }}>퀵메뉴 관련 수동 처리 건수 (주간)</p>
              {[
                { label: "출시 전", value: 8, color: "#9A9AA5" },
                { label: "출시 직후", value: 2, color: "#F5C200" },
                { label: "출시 후", value: 0, color: "#F5C200" },
              ].map((bar, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: i < 2 ? 10 : 0 }}>
                  <span style={{ fontSize: 12, color: "#AAAAAA", width: 60, flexShrink: 0 }}>{bar.label}</span>
                  <div style={{ flex: 1, height: 18, backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 9, overflow: "hidden" }}>
                    <div style={{ width: `${(bar.value / 8) * 100}%`, height: "100%", backgroundColor: bar.color, borderRadius: 9, transition: "width 0.6s" }} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: bar.value === 0 ? "#F5C200" : "#DDDDDD", width: 34, textAlign: "right", flexShrink: 0 }}>{bar.value}건</span>
                </div>
              ))}
            </div>
            <div className="shot-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 28 }}>
              {[
                { src: quickmenuAdmin, badge: "설정 화면 (편집모드)", caption: "사용자가 직접 아이콘·링크를 등록 —\nPC/모바일 개별 설정, 유형·사이즈·간격까지 세부 조정" },
                { src: quickmenuLive, badge: "적용 화면 (사용자 사이트)", caption: "실제 사이트에 노출된 퀵메뉴 — 별도 개발 작업 없이 적용" },
              ].map((item, i) => (
                <figure key={i} style={{ margin: 0 }}>
                  <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, color: "#1E1E28", backgroundColor: "#F5C200", borderRadius: 20, padding: "4px 14px", marginBottom: 10 }}>{item.badge}</span>
                  <img src={item.src} alt={item.badge} style={{ width: "100%", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", display: "block" }} />
                  <figcaption style={{ fontSize: 12, color: "#888888", lineHeight: 1.6, marginTop: 8, whiteSpace: "pre-line" }}>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Project 02 */}
          <div style={{ backgroundColor: "#252530", borderRadius: 20, padding: "36px 40px", marginBottom: 32, border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1E1E28", backgroundColor: "#F5C200", borderRadius: 4, padding: "3px 10px" }}># 02</span>
              <span style={{ fontSize: 11, color: "#64B5F6", backgroundColor: "rgba(100,181,246,0.15)", borderRadius: 4, padding: "3px 10px", fontWeight: 600 }}>2026.06 기획</span>
            </div>
            <h3 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 800, color: "#FFFFFF", marginBottom: 8 }}>도메인 관리 허브 신규 기획</h3>
            <p style={{ fontSize: 14, color: "#F5C200", marginBottom: 28, fontWeight: 600 }}>분산된 도메인 기능을 사용자 목적 기준으로 재설계</p>
            <div style={{ display: "grid", gap: 16, marginBottom: 28 }}>
              {[
                { label: "배경", text: "기존 도메인 구매 기능 부재 + 연결/기관이전 혼재로 사용자 문의 반복 발생" },
                { label: "역할", text: "UX 원칙 수립, 용어 정의, 케이스별 플로우 설계, MVP 1차/2차 범위 분리" },
                { label: "설계", text: "도메인 없는 사용자도 허브를 먼저 보여 목적을 스스로 선택하게 하는 구조" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#F5C200", backgroundColor: "rgba(245,194,0,0.12)", borderRadius: 4, padding: "3px 10px", whiteSpace: "nowrap", marginTop: 2 }}>{item.label}</span>
                  <p style={{ fontSize: 14, color: "#CCCCCC", lineHeight: 1.7 }}>{item.text}</p>
                </div>
              ))}
            </div>
            <div style={{ padding: "20px 24px", backgroundColor: "#1E1E28", borderRadius: 12, borderLeft: "3px solid #F5C200" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#AAAAAA", marginBottom: 10 }}>핵심 기여</p>
              {[
                '기존 용어를 사용자 관점으로 재정의 (예: "외부 도메인 연결" → "보유 도메인 연결")',
                "구매/연결/관리 3가지 목적별 CTA 우선순위 설계",
                "도메인 전문 업체와 웹빌더 동종업체를 구분해 가격을 비교 분석하고, 확장자별 권장 판매가 정책 수립",
                "v1 초안 → v3 최신까지 버전 관리하며 PRD 고도화",
                "ChatGPT로 구성안 작성 → Figma Make로 인터랙티브 문서 구현 → GitHub Pages 배포",
              ].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ color: "#F5C200", marginTop: 2 }}>✓</span>
                  <p style={{ fontSize: 14, color: "#FFFFFF", lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#AAAAAA", marginBottom: 14 }}>AI 활용 기획 프로세스</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {[
                  { t: "도메인 지식", d: "솔루션 구조 이해", bg: "#3A3A44", fg: "#FFFFFF" },
                  { t: "ChatGPT", d: "기획안 구체화", bg: "#3D4A5C", fg: "#FFFFFF" },
                  { t: "Figma Make", d: "화면·문서 구현", bg: "rgba(245,194,0,0.35)", fg: "#FFFFFF" },
                  { t: "인터랙티브 PRD", d: "v1→v3 관리", bg: "#F5C200", fg: "#1E1E28" },
                ].map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ backgroundColor: s.bg, color: s.fg, borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
                      <p style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{s.t}</p>
                      <p style={{ fontSize: 11, opacity: 0.8, lineHeight: 1.4 }}>{s.d}</p>
                    </div>
                    {i < 3 && <span style={{ color: "#F5C200", fontSize: 18, fontWeight: 700 }}>»</span>}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 13, color: "#AAAAAA", marginTop: 14, fontStyle: "italic" }}>
                "기획 판단과 내용의 주도권은 항상 나에게 — <span style={{ color: "#F5C200", fontWeight: 700 }}>AI는 구체화와 구현의 도구</span>입니다."
              </p>
            </div>
            <div className="shot-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 28 }}>
              {[
                { src: domainHub, badge: "허브 화면", caption: "구매·연결 목적별 CTA를 상단에 배치한 도메인 관리 허브 화면" },
                { src: prdSite, badge: "배포된 인터랙티브 PRD", caption: "v1~v3·가격 정책을 탭 구조로 통합해 웹 문서로 배포" },
              ].map((item, i) => (
                <figure key={i} style={{ margin: 0 }}>
                  <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, color: "#1E1E28", backgroundColor: "#F5C200", borderRadius: 20, padding: "4px 14px", marginBottom: 10 }}>{item.badge}</span>
                  <img src={item.src} alt={item.badge} style={{ width: "100%", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", display: "block" }} />
                  <figcaption style={{ fontSize: 12, color: "#888888", lineHeight: 1.6, marginTop: 8, whiteSpace: "pre-line" }}>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
            <a
              href="https://erinby.github.io/domain-project/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'click', {
                    event_category: 'outbound',
                    event_label: 'domain_prd',
                    value: 1
                  });
                }
              }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8, marginTop: 20,
                backgroundColor: "transparent", color: "#F5C200", border: "1.5px solid rgba(245,194,0,0.4)",
                borderRadius: 40, padding: "10px 22px", fontSize: 13, fontWeight: 700, textDecoration: "none",
                transition: "background-color 0.2s"
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "rgba(245,194,0,0.1)")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              📎 PRD 문서 전문 보기
            </a>
          </div>

          {/* Project 03 */}
          <div style={{ backgroundColor: "#252530", borderRadius: 20, padding: "36px 40px", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1E1E28", backgroundColor: "#F5C200", borderRadius: 4, padding: "3px 10px" }}># 03</span>
              <span style={{ fontSize: 11, color: "#F5C200", backgroundColor: "rgba(245,194,0,0.12)", border: "1px solid rgba(245,194,0,0.4)", borderRadius: 4, padding: "3px 10px", fontWeight: 600 }}>사이드 프로젝트 · 3인 협업</span>
              <span style={{ fontSize: 11, color: "#AAAAAA", backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 4, padding: "3px 10px", fontWeight: 600 }}>Spring Boot · React · Ant Design</span>
            </div>
            <h3 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 800, color: "#FFFFFF", marginBottom: 8 }}>부엉이 연구소 — 센터 예약·이용권 관리</h3>
            <p style={{ fontSize: 14, color: "#F5C200", marginBottom: 28, fontWeight: 600 }}>센터 운영과 회원 예약·취소·대기를 한 곳에서 처리하는 서비스 (2026, 진행)</p>
            <div style={{ display: "grid", gap: 16, marginBottom: 28 }}>
              {[
                { label: "역할", text: "서비스 기획 전체(PRD·기능명세·용어 표준화) + 프론트엔드 개발 일부 (3인 협업 · 개발 2인)" },
                { label: "개요", text: "피트니스·필라테스 센터 운영자와 회원용 웹 서비스. 운영자는 강사·수업·이용권·회원을 여러 곳에서 관리하고, 회원은 예약 때 취소 규정·잔여 이용권을 따로 확인해야 하는 문제 해결" },
                { label: "설계", text: "예약 전 취소 규정·결석 정책·사용 이용권을 한 화면에서 동의 후 확정하는 구조" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#F5C200", backgroundColor: "rgba(245,194,0,0.12)", borderRadius: 4, padding: "3px 10px", whiteSpace: "nowrap", marginTop: 2 }}>{item.label}</span>
                  <p style={{ fontSize: 14, color: "#CCCCCC", lineHeight: 1.7 }}>{item.text}</p>
                </div>
              ))}
            </div>
            <div style={{ padding: "20px 24px", backgroundColor: "#1E1E28", borderRadius: 12, borderLeft: "3px solid #F5C200" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#AAAAAA", marginBottom: 10 }}>핵심 기여</p>
              {[
                "요구사항 6개 → 기능 15개 → 상세 스펙 43개로 기능명세 구조화",
                "대기 확정(자동/수동)·취소 가능 시간·이용권(횟수/기간/중지) 등 예약 정책 정의",
                '용어 표준화로 화면·문서 간 표기 통일 (예: "이용권 잔여 횟수" → "잔여 횟수")',
              ].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ color: "#F5C200", marginTop: 2 }}>✓</span>
                  <p style={{ fontSize: 14, color: "#FFFFFF", lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#AAAAAA", marginBottom: 14 }}>기획 문서 — 요구사항에서 스펙, 배포까지</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {[
                  { t: "요구사항 정의", d: "6개 항목 도출", bg: "#3A3A44", fg: "#FFFFFF" },
                  { t: "기능명세 구조화", d: "기능 15개 · 스펙 43개", bg: "#3D4A5C", fg: "#FFFFFF" },
                  { t: "Figma Make", d: "화면 설계 시안", bg: "rgba(245,194,0,0.35)", fg: "#FFFFFF" },
                  { t: "인터랙티브 문서", d: "GitHub Pages 배포", bg: "#F5C200", fg: "#1E1E28" },
                ].map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ backgroundColor: s.bg, color: s.fg, borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
                      <p style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{s.t}</p>
                      <p style={{ fontSize: 11, opacity: 0.8, lineHeight: 1.4 }}>{s.d}</p>
                    </div>
                    {i < 3 && <span style={{ color: "#F5C200", fontSize: 18, fontWeight: 700 }}>»</span>}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 13, color: "#AAAAAA", marginTop: 14, fontStyle: "italic" }}>
                예약·대기·이용권 정책을 케이스별로 문서화해 <span style={{ color: "#F5C200", fontWeight: 700 }}>3인 협업의 기준</span>을 통일했습니다.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
              <a
                href="https://owl-booking.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'click', {
                      event_category: 'outbound',
                      event_label: 'owl_live_demo',
                      value: 1
                    });
                  }
                }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  backgroundColor: "#F5C200", color: "#1E1E28",
                  borderRadius: 40, padding: "10px 22px", fontSize: 13, fontWeight: 700, textDecoration: "none",
                  transition: "opacity 0.2s"
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                🚀 라이브 데모 보기
              </a>
              <a
                href="https://erinby.github.io/owl-project/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'click', {
                      event_category: 'outbound',
                      event_label: 'owl_planning_doc',
                      value: 1
                    });
                  }
                }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  backgroundColor: "transparent", color: "#F5C200", border: "1.5px solid rgba(245,194,0,0.4)",
                  borderRadius: 40, padding: "10px 22px", fontSize: 13, fontWeight: 700, textDecoration: "none",
                  transition: "background-color 0.2s"
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "rgba(245,194,0,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                📎 기획 문서 전문 보기
              </a>
              <a
                href="https://github.com/ErinBY/owl_booking"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'click', {
                      event_category: 'outbound',
                      event_label: 'owl_repo',
                      value: 1
                    });
                  }
                }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  backgroundColor: "transparent", color: "#F0F0F0", border: "1.5px solid rgba(255,255,255,0.25)",
                  borderRadius: 40, padding: "10px 22px", fontSize: 13, fontWeight: 600, textDecoration: "none",
                  transition: "border-color 0.2s"
                }}
              >
                <Github size={14} /> 팀 저장소
              </a>
            </div>
            <p style={{ fontSize: 12, color: "#888888", marginTop: 12, lineHeight: 1.6 }}>
              ⏱ 데모는 무료 서버(Render)에서 운영 중이라 <span style={{ color: "#CCCCCC" }}>첫 접속 시 30초~1분 정도 로딩</span>될 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section id="how-i-work" style={{ padding: "100px 24px", backgroundColor: "#252530" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#F5C200", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>How I Work</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginBottom: 8, color: "#FFFFFF" }}>CS가 줄어야 좋은 제품이다</h2>
          <p style={{ fontSize: 15, color: "#888888", marginBottom: 56, lineHeight: 1.8 }}>
            디자이너 · 개발자 · 기획, 세 역할을 직접 경험하며 각 팀의 언어로 소통하고 조율해 왔습니다.<br />
            현재 이 포트폴리오도 <span style={{ color: "#F5C200", fontWeight: 600 }}>GA4로 방문·클릭 데이터를 직접 추적</span>하며 개선하고 있습니다.
          </p>

          {/* Flow */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 56, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              "문의·요청 패턴에서\n문제 발견",
              "정책·예외케이스\n직접 정의",
              "디데이 제시하고\n출시까지 완료",
            ].map((text, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  backgroundColor: i === 2 ? "#F5C200" : i === 1 ? "#3D4A5C" : "#2E3545",
                  color: i === 2 ? "#1E1E28" : "#FFFFFF",
                  borderRadius: 40, padding: "16px 24px", fontSize: 13, fontWeight: 700,
                  textAlign: "center", lineHeight: 1.5, whiteSpace: "pre-line", minWidth: 140
                }}>
                  {text}
                </div>
                {i < 2 && <span style={{ color: "#F5C200", fontSize: 18, fontWeight: 700 }}>»</span>}
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: "#1E1E28", borderRadius: 16, padding: "28px 32px", border: "1px solid rgba(245,194,0,0.2)", textAlign: "center" }}>
            <p style={{ fontSize: "clamp(15px, 2.5vw, 18px)", color: "#FFFFFF", lineHeight: 1.9, fontStyle: "italic" }}>
              "개발자의 손을 거치던 일을 제품이 스스로 하게 만드는 것,<br />
              <span style={{ color: "#F5C200", fontWeight: 700 }}>그게 제가 생각하는 PM의 일입니다.</span>"
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "100px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#F5C200", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>Contact</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, marginBottom: 16, color: "#FFFFFF" }}>경청해 주셔서<br />감사합니다.</h2>
          <p style={{ fontSize: 15, color: "#888888", marginBottom: 48, lineHeight: 1.8 }}>
            개발자의 시각으로 제품을 기획하는 PM을 향해 가고 있습니다.<br />
            9년간 CS를 줄이는 제품을 목표로 개발하고 기획해 왔습니다.<br />
            함께 더 좋은 제품을 만들어 갈 기회를 기다리고 있습니다.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:se.young492@gmail.com"
              style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#F5C200", color: "#1E1E28", borderRadius: 40, padding: "14px 28px", fontSize: 14, fontWeight: 700, textDecoration: "none", transition: "opacity 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
              <Mail size={16} /> se.young492@gmail.com
            </a>
            <a href="https://github.com/ErinBY" target="_blank" rel="noopener noreferrer"
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'click', {
                    event_category: 'outbound',
                    event_label: 'github_profile',
                    value: 1
                  });
                }
              }}
              style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "transparent", color: "#F0F0F0", border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: 40, padding: "14px 28px", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#13131A", padding: "24px", textAlign: "center" }}>
        <p style={{ fontSize: 12, color: "#555555" }}>© 2026 변세영 (Se young Byun). All rights reserved.</p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; word-break: keep-all; overflow-wrap: break-word; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .shot-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

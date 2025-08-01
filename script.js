document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ 인터랙티브 script.js 로드 완료");

  // ============================
  // 1️⃣ 네비게이션 메뉴 클릭 시 부드러운 스크롤
  // ============================
  const navLinks = document.querySelectorAll("header.navbar nav ul li a");
  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ============================
  // 2️⃣ Hero 이미지 3D 패럴랙스 효과
  // ============================
  const heroImage = document.querySelector(".hero-image img");
  if (heroImage) {
    document.addEventListener("mousemove", (e) => {
      let x = (window.innerWidth / 2 - e.pageX) / 30;
      let y = (window.innerHeight / 2 - e.pageY) / 30;
      heroImage.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.05)`;
    });

    document.addEventListener("mouseleave", () => {
      heroImage.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
    });
  }

  // ============================
  // 3️⃣ 섹션 등장 시 페이드인 애니메이션
  // ============================
  const sections = document.querySelectorAll(".section, .hero");
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => {
    section.classList.add("fade-hidden");
    observer.observe(section);
  });

  // ============================
  // 4️⃣ 현재 섹션에 맞춰 메뉴 하이라이트
  // ============================
  const highlightMenu = () => {
    let scrollPos = window.scrollY + 100;
    navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section.offsetTop <= scrollPos &&
          (section.offsetTop + section.offsetHeight) > scrollPos) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };
  window.addEventListener("scroll", highlightMenu);

  // ============================
  // 5️⃣ 버튼 클릭 시 부드러운 반짝임 효과
  // ============================
  const buttons = document.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.add("btn-glow");
      setTimeout(() => btn.classList.remove("btn-glow"), 800);
    });
  });
});

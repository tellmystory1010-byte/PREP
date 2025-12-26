function initRightNav(activeKey){
  const map = {
    purpose: "/html/purpose/purpose.html",
    competency: "/html/competency/competency.html",
    structure: "/html/structure/structure.html",
    example: "/html/example/example.html"
  };

  document.querySelectorAll("[data-nav]").forEach(btn => {
    const key = btn.getAttribute("data-nav");
    if(key === activeKey) btn.classList.add("active");
    btn.addEventListener("click", () => location.href = map[key]);
  });
}

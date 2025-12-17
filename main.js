document.addEventListener("DOMContentLoaded", () => {

  /* SECTION SWITCHING */
  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll(".section");

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();

      const target = link.getAttribute("href").substring(1);

      sections.forEach(sec => sec.classList.remove("active"));
      document.getElementById(target).classList.add("active");
    });
  });

  /* TAB SYSTEM */
  document.querySelectorAll(".section").forEach(section => {
    const tabs = section.querySelectorAll(".tab-btn");
    const contents = section.querySelectorAll(".activity-content");

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.target;

        tabs.forEach(t => t.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        tab.classList.add("active");
        section.querySelector("#" + target).classList.add("active");
      });
    });
  });

});

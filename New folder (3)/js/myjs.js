document.addEventListener('DOMContentLoaded', function () {
  console.log("js loaded");

  // Materialize sidenav
  const sidenavElems = document.querySelectorAll('.sidenav');
  M.Sidenav.init(sidenavElems);

  const toggleBtn = document.getElementById('toggleSidebar');
  const sidebar = document.getElementById('sidebar');
  const mobileTrigger = document.querySelector('.sidenav-trigger');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function () {
      console.log("دکمه toggleSidebar کلیک شد!");

      if (window.innerWidth > 992) {
        sidebar.classList.toggle('collapsed');
      } else {
        sidebar.classList.toggle('active');
      }
    });
  }

  //  دکمه همبرگری برای موبایل 
  if (mobileTrigger) {
    mobileTrigger.addEventListener('click', function () {
      console.log("دکمه همبرگری کلیک شد!");

      if (window.innerWidth <= 992) {
        sidebar.classList.toggle('active');
      }
    });
  }
});

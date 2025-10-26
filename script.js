// TABS
const tabsBtns = document.querySelectorAll(".tabs__nav button");
const tabsItems = document.querySelectorAll(".tabs__item");

// Ф-я скрывает табы и убирает active у кнопок
function hideTabs() {
  tabsItems.forEach(item => item.classList.add("hide"));
  tabsBtns.forEach(item => item.classList.remove("active"));
}

// Ф-я показывает переданный номер таба и делает соответствующую ему кнопку активной.
function showTab(index) {
  tabsItems[index].classList.remove("hide");
  tabsBtns[index].classList.add("active");
}

hideTabs();
showTab(0);


tabsBtns.forEach((btn, index) => btn.addEventListener("click", () => {
  hideTabs();
  showTab(index);
}));




// Anchors
const anchors = document.querySelectorAll(".header__nav a");

anchors.forEach(anc => {
  anc.addEventListener("click", function(event) {
    event.preventDefault();

    const id = anc.getAttribute("href");
    const elem = document.querySelector(id);


    window.scroll({
      top: elem.offsetTop - 80,
      behavior: 'smooth'
    });
  });
});
// Получаем все кнопки "Learn more"
const serviceButtons = document.querySelectorAll(".services .link");

// Получаем модальные окна
const modal1 = document.getElementById("modal-service1");
const modal2 = document.getElementById("modal-service2");

// Крестики для закрытия
const closes = document.querySelectorAll(".close");

// Обработчики кнопок
serviceButtons[0].addEventListener("click", (e) => {
  e.preventDefault();
  modal1.style.display = "block";
});

serviceButtons[1].addEventListener("click", (e) => {
  e.preventDefault();
  modal2.style.display = "block";
});

// Закрытие по крестику
closes.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").style.display = "none";
  });
});

// Закрытие по клику вне окна
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.style.display = "none";
  }
});
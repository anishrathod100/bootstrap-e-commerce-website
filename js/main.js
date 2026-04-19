let days = document.getElementById("da");
let hr = document.getElementById("hr");
let minut = document.getElementById("min");
let second = document.getElementById("sec");

const currentDate = () => {
  let futureDate = new Date("2 july 2026");
  let currDate = new Date();
  let myDate = futureDate - currDate;

  let day = Math.floor(myDate / 1000 / 60 / 60 / 24);
  let hour = Math.floor(myDate / 1000 / 60 / 60) % 24;
  let min = Math.floor(myDate / 1000 / 60) % 60;
  let sec = Math.floor(myDate / 1000) % 60;

  days.innerHTML = day;
  hr.innerHTML = hour;
  minut.innerHTML = min;
  second.innerHTML = sec;
};

currentDate();

setInterval(currentDate, 1000);

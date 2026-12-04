const clock = document.querySelector("#clock")

setInterval(() => {
  const time = new Date().toLocaleTimeString();
  clock.innerHTML=`<p>${time}</p>`
}, 1000);
// gackground color changer

const btns = document.querySelectorAll('.button')
const body=document.querySelector("body")
//console.log(btns)

btns.forEach((btn) => {
  btn.addEventListener('click', (evt) => {
    body.style.backgroundColor=`${evt.target.id}`
  })
})
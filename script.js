var popover = document.getElementById("popover")
var popup = document.getElementById("popup")
var bcan = document.getElementById("bcan")
var addbtn = document.getElementById("addbtn")

addbtn.addEventListener("click", function (event) {
    popover.style.display = "block"
    popup.style.display = "block"
})
bcan.addEventListener("click", function (event) {
    event.preventDefault()
    popover.style.display = "none"
    popup.style.display = "none"

})
var badd = document.getElementById("badd")
var container = document.querySelector(".container")
var bname = document.getElementById("bname")
var bauthor = document.getElementById("bauthor")
var des = document.getElementById("des")
var bookone=document.getElementsByClassName("bookone")

badd.addEventListener("click", function (event) {
    event.preventDefault
    popover.style.display = "none"
    popup.style.display = "none"

    
    var div = document.createElement("div")

    div.setAttribute("class", "bookone")
    div.innerHTML = `<h2>${bname.value}</h2>`+`<p>${des.value}</p>` +`<h4>${bauthor.value}</h4>`+`<button class="btndel" onclick="del(event)">delete</button> ` 
  div.style.padding="40px"
    container.append(div)
})

var btndel=document.getElementsByClassName=("btndel")
function del(event){
   event.target.parentElement.remove()
 
   
}
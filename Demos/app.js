let citas=[]

function agendar(){
let nombre=document.getElementById("nombre").value
let servicio=document.getElementById("servicio").value
let fecha=document.getElementById("fecha").value
let hora=document.getElementById("hora").value

if(!nombre || !fecha || !hora){
alert("Completa todos los campos")
return
}

citas.push({nombre,servicio,fecha,hora})
render()
}

function render(){
let lista=document.getElementById("lista")
lista.innerHTML=""

citas.forEach(c=>{
let li=document.createElement("li")
li.innerHTML=`<b>${c.nombre}</b><br>${c.servicio}<br>${c.fecha} — ${c.hora}`
lista.appendChild(li)
})
}
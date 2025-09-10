
function multiplicar(n1,n2){
	res=n1*n2
	console.log("Resultado final: "+ res)
}

const multi=document.getElementById("multi")
multi.addEventListener("submit", function(event){
	event.preventDefault();
	const datos=new FormData(multi)
	console.log(datos.get("num1"))
	console.log(datos.get("num2"))
	multiplicar(datos.get("num1"), datos.get("num2"))
	multi.innerHtml=res
})
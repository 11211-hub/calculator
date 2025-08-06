function display(p) {
document.getElementById("result").value += p;

}
 function calculate(){
    const p = document.getElementById("result").value;
    const q = eval(p);
    document.getElementById("result").value = q;
 };


function clearScreen() {
    document.getElementById("result").value = null
}

function squaredisplay() {
    const p = document.getElementById("result").value;
    document.getElementById("result").value = p ** 2;
}



function squarerootdisplay() {
  const p = document.getElementById("result").value;
  document.getElementById("result").value = Math.sqrt(p)
}


function cubedisplay(){
  const p = document.getElementById("result").value;
  document.getElementById("result").value = Math.cbrt(p)
}


function sin(){
  const p = document.getElementById("result").value
  document.getElementById("result").value = p * (Math.PI / 180);
}


function cos(){
  const p = document.getElementById("result").value
  document.getElementById("result").value = p * (Math.PI / 180);
}

function tan(){
  const p = document.getElementById("result").value
  document.getElementById("result").value = p * (Math.PI / 180);
}













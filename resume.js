
function showSection(id){
  document.querySelectorAll(".section").forEach(sec=>{
    sec.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  document.querySelector(".hero").style.display="none";
  document.querySelector(".container-grid").style.display="none";
}

function goHome(){
  document.querySelectorAll(".section").forEach(sec=>{
    sec.classList.remove("active");
  });

  document.querySelector(".hero").style.display="block";
  document.querySelector(".container-grid").style.display="flex";
}

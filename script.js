AOS.init({once:true});

/* ================= DARK MODE SAVE ================= */
const html=document.documentElement;
if(localStorage.theme==="dark") html.classList.add("dark");

function toggleDark(){
  html.classList.toggle("dark");
  localStorage.theme = html.classList.contains("dark") ? "dark":"light";
  document.getElementById("toggleSound").play();
  document.getElementById("darkBtn").innerHTML=html.classList.contains("dark")?"☀️":"🌙";
}
document.getElementById("darkBtn").innerHTML=html.classList.contains("dark")?"☀️":"🌙";


/* ================= MODAL PROJECT ================= */
const projectData={
1:{title:"Alat Press Manual",desc:"Rancang bangun alat workshop dengan pengujian kekuatan material.",img:["press.jpg"]},
2:{title:"Solar Dryer",desc:"Pengering panas matahari efisien untuk UMKM pangan.",img:["solardryer.jpg"]},
3:{title:"Maintenance Mesin Protos",desc:"Analisa picker roller & optimasi downtime.",img:["maintenance.jpg"]}
};

function openModal(i){
const m=document.getElementById("modal");
m.classList.remove("hidden");
document.getElementById("modalTitle").innerText=projectData[i].title;
document.getElementById("modalDesc").innerText=projectData[i].desc;
document.getElementById("modalImages").innerHTML=
projectData[i].img.map(a=>`<div class='swiper-slide'><img src="${a}" class="w-full rounded-lg"></div>`).join("");
new Swiper(".mySwiper",{pagination:{el:".swiper-pagination"}});
}
function closeModal(){document.getElementById("modal").classList.add("hidden");}


/* ================= WHATSAPP FORM ================= */
document.getElementById("waForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  let n=name.value,s=subject.value,m=msg.value;
  let url=`https://wa.me/6281944388903?text=Halo, saya *${n}* ingin *${s}*.%0A%0A${m}`;
  window.open(url,'_blank');
});

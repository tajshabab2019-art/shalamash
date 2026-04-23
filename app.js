let lang = "en";

const texts = {
  en:{home:"Welcome",desc:"Since 2009 - Cleaning Company",login:"Login",add:"Add Product"},
  ar:{home:"شركة شالمش",desc:"تأسست 2009",login:"تسجيل",add:"إضافة منتج"},
  ku:{home:"شەڵماش",desc:"دامەزراوە 2009",login:"چوونەژوورەوە",add:"زیادکردنی بەرهەم"}
};

let products = JSON.parse(localStorage.getItem("p")) || [];

function save(){
localStorage.setItem("p",JSON.stringify(products));
}

// LANGUAGE
function setLang(l){
lang=l;
document.getElementById("homeTitle").innerText=texts[l].home;
document.getElementById("homeDesc").innerText=texts[l].desc;
document.getElementById("loginTitle").innerText=texts[l].login;
document.getElementById("addTitle").innerText=texts[l].add;
}

// CURSOR
const c=document.getElementById("cursor");
document.addEventListener("mousemove",e=>{
if(c){c.style.left=e.clientX+"px";c.style.top=e.clientY+"px"}
});

// THEME
function toggleTheme(){
document.body.classList.toggle("light");
}

// RENDER
function render(){
let grid=document.getElementById("grid");
if(!grid) return;

let q=document.getElementById("search").value.toLowerCase();
let f=document.getElementById("filter").value;

grid.innerHTML="";

let list=products.filter(p=>(p.name||"").toLowerCase().includes(q));
if(f!="All") list=list.filter(p=>p.brand===f);

list.forEach(p=>{
let d=document.createElement("div");
d.className="card";
d.innerHTML=`<img src='${p.img}'><h4>${p.name}</h4><p>${p.brand}</p>`;
d.onclick=()=>openModal(p);
grid.appendChild(d);
});
}

// MODAL
function openModal(p){
modal.style.display="flex";
mimg.src=p.img;
mname.innerText=p.name;
mbrand.innerText=p.brand;
}

function closeModal(){modal.style.display="none"}

// ADMIN
function openAdmin(){
document.getElementById("admin").style.display="block";
}

function login(){
if(pass.value=="admin"){
panel.style.display="block";
loginBox.style.display="none";
}
}

function addProduct(){
let file=pimg.files[0];
let reader=new FileReader();

reader.onload=()=>{
products.push({
id:Date.now(),
name:pname.value,
brand:pbrand.value,
img:reader.result
});

save();render();
};

reader.readAsDataURL(file);
}

// INIT
setLang("en");
render();

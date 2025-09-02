const burger = document.getElementById('hamburger');
const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('backdrop');

function toggleMenu(){
  burger.classList.toggle('active');
  drawer.classList.toggle('open');
  backdrop.classList.toggle('show');
}

burger.addEventListener('click', toggleMenu);
backdrop.addEventListener('click', toggleMenu);

document.querySelectorAll('.drawer a').forEach(link=>{
  link.addEventListener('click', toggleMenu);
});

// ======= Copiar enlace =======
const copyLinkBtn = document.getElementById('copyLinkBtn');
const copyMsg = document.getElementById('copyMsg');
const pageUrl = window.location.href;

copyLinkBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(pageUrl);
    copyMsg.style.display = "block";
    setTimeout(()=> copyMsg.style.display="none", 3000);
  } catch (err) {
    alert("No se pudo copiar el enlace");
  }
});

/* ============ DATA: CUKUP UBAH BAGIAN INI ============ */
const LOGO = "https://i.ibb.co.com/xq8LBW7q/Gema.png";
const FOTO_BERSAMA = "https://i.ibb.co.com/xq8LBW7q/Gema.png"; // ganti dengan link foto tim

const DIVISI = [
  {nama:"BPH", warna:"#D8BD78", desk:"Mengarahkan, mengoordinasikan, dan memastikan seluruh program kerja di lapangan berjalan sesuai rencana.",
   anggota:["Gartan (Ketua)","Ivan (Wakil Ketua)","Afiyah (Sekretaris)","Ayu (Sekretaris)","Tira (Bendahara)","Desi (Bendahara)"]},
  {nama:"Media & Publikasi", warna:"#176B87", desk:"Mengelola citra program, mendokumentasikan pengabdian, dan menjembatani informasi antara tim lapangan dan publik.",
   anggota:["Hilmy","Ivan","Mul","Caca","Fahmi","Zaidan"]},
  {nama:"Sosial Budaya", warna:"#267565", desk:"Membangun kedekatan dengan masyarakat, melestarikan kearifan lokal, serta peduli kesehatan dan lingkungan.",
   anggota:["Gartan","Muham","Nazwa","Tira","Fadhil","Anugrah"]},
  {nama:"Pendidikan", warna:"#12465C", desk:"Meningkatkan literasi, numerasi, wawasan kebangsaan, dan motivasi belajar anak-anak di wilayah 3T.",
   anggota:["Kafka","Taufiq","Nugrah","Afiyah","Ayu","Suminah","Shely"]},
  {nama:"Ekonomi Kreatif", warna:"#174D43", desk:"Memberdayakan ekonomi warga dengan mengoptimalkan sumber daya alam dan potensi lokal agar bernilai jual lebih.",
   anggota:["Aurel","Desi","Sukma","Salman","Fadhlan","Laura","Annisa"]}
];

const KATEGORI = ["Opening & Welcoming","Community Activities","Division Activities","Work Programs","Collaboration","Closing & Farewell"];
// 12 slot foto. Isi: {src:"link", judul:"", tanggal:"", lokasi:"", kategori:KATEGORI[0]}
const FOTO = Array.from({length:12},(_,i)=>({src:"",judul:"",tanggal:"",lokasi:"",kategori:KATEGORI[i%6]}));

// Isi thumb (link gambar) dan url (link YouTube/Drive/Instagram)
const VIDEO = ["KKN Profile Video","KKN Journey Recap","Event Documentation","Work Program Documentation","Division Activities","Community Stories"]
  .map(k=>({judul:k, kategori:k, thumb:"", url:"", durasi:"", tahun:"2027", desk:""}));
/* ====================================================== */

const $ = s => document.querySelector(s);
document.documentElement.classList.add("js");

// Gambar dengan cadangan bila kosong / gagal dimuat
function gambar(src, alt){
  const fb = document.createElement("span");
  fb.className = "fallback"; fb.textContent = alt;
  if(!src) return fb;
  const img = new Image();
  img.alt = alt; img.loading = "lazy"; img.onerror = () => img.replaceWith(fb); img.src = src;
  return img;
}
document.querySelectorAll("[data-logo]").forEach(i => i.src = LOGO);
$("#heroPhoto").onerror = e => e.target.replaceWith(gambar("", "Foto bersama belum tersedia"));
$("#heroPhoto").src = FOTO_BERSAMA;

const modal = $("#modal"), body = $("#modalBody");
const buka = (...isi) => { body.replaceChildren(...isi); modal.showModal(); };
$("#close").onclick = () => modal.close();
modal.onclick = e => { if(e.target === modal) modal.close(); };
modal.onclose = () => body.replaceChildren(); // menghentikan video
const el = (tag, html) => { const e = document.createElement(tag); e.innerHTML = html; return e; };

DIVISI.forEach(d => {
  const c = el("article", `<h3>${d.nama}</h3><p>${d.desk}</p><button class="btn">Explore Division</button>`);
  c.className = "card"; c.style.setProperty("--accent", d.warna);
  c.querySelector("button").onclick = () => buka(el("div", `<h3>${d.nama}</h3><p>${d.desk}</p><ul>${d.anggota.map(a=>`<li>${a}</li>`).join("")}</ul>`));
  $("#divGrid").append(c);
});

let filter = "All Activities", semua = false;
function galeri(){
  const list = FOTO.filter(f => filter === "All Activities" || f.kategori === filter);
  $("#gallery").replaceChildren(...list.slice(0, semua ? list.length : 8).map(f => {
    const b = document.createElement("button"); b.className = "shot";
    const judul = f.judul || "Foto segera hadir";
    b.append(gambar(f.src, judul));
    b.onclick = () => buka(gambar(f.src, judul), el("p", [f.judul, f.tanggal, f.lokasi, f.kategori].filter(Boolean).join(", ")));
    return b;
  }));
  $("#more").hidden = semua || list.length <= 8;
}
["All Activities", ...KATEGORI].forEach(k => {
  const b = document.createElement("button");
  b.textContent = k; if(k === filter) b.className = "on";
  b.onclick = () => { filter = k; semua = false; document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b)); galeri(); };
  $("#filters").append(b);
});
$("#more").onclick = () => { semua = true; galeri(); };
galeri();

VIDEO.forEach(v => {
  const c = el("article", `<div class="thumb"></div><h3>${v.judul}</h3><p>${[v.kategori, v.durasi, v.tahun].filter(Boolean).join(", ")}</p><p>${v.desk}</p><button class="btn">Watch Video</button>`);
  c.className = "card";
  c.querySelector(".thumb").append(gambar(v.thumb, "Thumbnail belum tersedia"));
  c.querySelector("button").onclick = () => {
    const yt = v.url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    if(!v.url) buka(el("p", "Video belum tersedia"));
    else if(yt) buka(el("div", `<iframe src="https://www.youtube.com/embed/${yt[1]}" allow="autoplay; fullscreen" title="${v.judul}"></iframe>`));
    else window.open(v.url, "_blank", "noopener");
  };
  $("#videoGrid").append(c);
});

$("#burger").onclick = e => e.currentTarget.setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
$("#menu").onclick = () => { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); };
addEventListener("scroll", () => {
  $("#nav").classList.toggle("scrolled", scrollY > 20);
  $("#totop").classList.toggle("show", scrollY > 600);
}, {passive:true});

// Animasi muncul saat scroll + angka berhitung
$("#total").dataset.count = new Set(DIVISI.flatMap(d => d.anggota.map(a => a.split(" (")[0]))).size;
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  e.target.classList.add("visible"); io.unobserve(e.target);
  e.target.querySelectorAll("[data-count]").forEach(n => {
    const akhir = +n.dataset.count, t0 = performance.now();
    requestAnimationFrame(function step(t){
      const p = Math.min(Math.max((t - t0) / 1200, 0), 1);
      n.textContent = Math.round(akhir * p);
      if(p < 1) requestAnimationFrame(step);
    });
  });
}), {threshold:.05});
document.querySelectorAll(".reveal").forEach(s => io.observe(s));
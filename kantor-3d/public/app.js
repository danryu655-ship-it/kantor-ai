// Kantor 3D — ambil status tim + daftar laporan, refresh tiap 5 detik.
const NAMES = { raka: "Raka — Riset", sekar: "Sekar — Naskah", lita: "Lita — Jadwal" };

async function fetchJSON(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(url + " -> " + res.status);
  return res.json();
}

function renderStatus(data) {
  const list = document.getElementById("status-list");
  const agents = data.agents || {};
  document.getElementById("updated").textContent = data.updated_at
    ? "Update terakhir: " + new Date(data.updated_at).toLocaleString("id-ID")
    : "Belum ada update";
  list.innerHTML = "";
  for (const key of ["raka", "sekar", "lita"]) {
    const a = agents[key] || {};
    const status = a.status || "idle";
    const li = document.createElement("li");
    li.innerHTML =
      `<span>${NAMES[key]}<small>${a.tugas_terakhir || "Belum ada tugas"}</small></span>` +
      `<span class="st ${status === "bekerja" ? "working" : status === "selesai" ? "done" : ""}">${status}</span>`;
    list.appendChild(li);
    const desk = document.querySelector(`.desk .pill[data-agent="${key}"]`);
    if (desk) {
      desk.textContent = status;
      desk.closest(".desk").classList.toggle("working", status === "bekerja");
      desk.closest(".desk").classList.toggle("done", status === "selesai");
    }
  }
}

function renderReports(items) {
  const list = document.getElementById("report-list");
  list.innerHTML = "";
  if (!items.length) {
    list.innerHTML = "<li>Belum ada laporan. Jalankan tim dari <code>agy</code>.</li>";
    return;
  }
  for (const it of items.slice(0, 8)) {
    const li = document.createElement("li");
    const when = new Date(it.mtime).toLocaleString("id-ID");
    li.innerHTML =
      `<div class="fname">${it.name}</div>` +
      `<div class="prev">${it.preview}…</div>` +
      `<div class="prev">${when}</div>`;
    list.appendChild(li);
  }
}

async function refresh() {
  try {
    renderStatus(await fetchJSON("/api/status"));
  } catch (e) {
    console.warn("status gagal:", e);
  }
  try {
    renderReports(await fetchJSON("/api/laporan"));
  } catch (e) {
    console.warn("laporan gagal:", e);
  }
}

refresh();
setInterval(refresh, 5000);

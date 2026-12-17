// ส่วน Mobile Application : เปิดกล้องมือถือแล้วแสดงผล MASK / NO MASK พร้อมร้อยละ
const video = document.getElementById("video");
const startBtn = document.getElementById("start");
const flipBtn = document.getElementById("flip");
const resultBox = document.getElementById("result");
const labelEl = document.getElementById("label");
const percentEl = document.getElementById("percent");
const statusEl = document.getElementById("status");

let facingMode = "user";      // user = กล้องหน้า, environment = กล้องหลัง
let stream = null;
let running = false;

async function openCamera() {
  if (stream) stream.getTracks().forEach(t => t.stop());
  stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode, width: { ideal: 640 }, height: { ideal: 640 } },
    audio: false
  });
  video.srcObject = stream;
  video.classList.toggle("mirror", facingMode === "user");
  await video.play();
  document.getElementById("placeholder").style.display = "none";
}

function show(result) {
  const mask = result["MASK"] || 0;
  const noMask = result["NO MASK"] || 0;
  const isMask = mask >= noMask;
  const best = isMask ? mask : noMask;

  labelEl.textContent = isMask ? "MASK" : "NO MASK";
  percentEl.textContent = (best * 100).toFixed(1) + "%";
  resultBox.className = isMask ? "mask" : "nomask";

  document.getElementById("bar-mask").style.width = (mask * 100) + "%";
  document.getElementById("bar-nomask").style.width = (noMask * 100) + "%";
  document.getElementById("p-mask").textContent = Math.round(mask * 100) + "%";
  document.getElementById("p-nomask").textContent = Math.round(noMask * 100) + "%";
}

async function loop() {
  if (!running) return;
  if (video.readyState >= 2) show(await predictMask(video));
  requestAnimationFrame(loop);
}

startBtn.addEventListener("click", async () => {
  if (running) {                       // กดอีกครั้ง = หยุด
    running = false;
    stream.getTracks().forEach(t => t.stop());
    startBtn.textContent = "เริ่มตรวจจับ";
    flipBtn.disabled = true;
    return;
  }
  try {
    startBtn.disabled = true;
    statusEl.textContent = "กำลังโหลดโมเดล...";
    if (!model) await loadMaskModel();
    statusEl.textContent = "กำลังเปิดกล้อง...";
    await openCamera();
    statusEl.textContent = "กำลังตรวจจับ";
    running = true;
    startBtn.textContent = "หยุด";
    flipBtn.disabled = false;
    loop();
  } catch (err) {
    statusEl.textContent = "เปิดกล้องหรือโหลดโมเดลไม่ได้: " + err.message;
  } finally {
    startBtn.disabled = false;
  }
});

flipBtn.addEventListener("click", async () => {
  facingMode = facingMode === "user" ? "environment" : "user";
  await openCamera();
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");

// ส่วน Model การเรียนรู้ (JavaScript)
// โหลดโมเดลที่ฝึกและอัปโหลดจาก Teachable Machine
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/OFsCvqYLg/";

let model = null;

// โหลดไฟล์ model.json และ metadata.json จาก Teachable Machine
async function loadMaskModel() {
  model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
  return model.getClassLabels();          // ["MASK", "NO MASK"]
}

// ทำนายภาพ 1 เฟรม คืนค่าความน่าจะเป็นของแต่ละคลาส
async function predictMask(imageSource) {
  const predictions = await model.predict(imageSource);
  const result = {};
  predictions.forEach(p => { result[p.className] = p.probability; });
  return result;                          // { "MASK": 0.98, "NO MASK": 0.02 }
}

// إعدادات الموقع — عدّل هذا الملف فقط
window.EXAM_CONFIG = {
  // مفتاح OpenRouter من https://openrouter.ai/keys (مجاني، بدون بطاقة)
  openrouterKey: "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",
  // الموديلات المجانية بالترتيب، إذا واحد مشغول يجرب اللي بعده
  openrouterModels: ["google/gemma-4-31b-it:free", "qwen/qwen3.8-27b:free", "openrouter/free"],

  // (اختياري) Gemini — يُستخدم فقط إذا مفتاح OpenRouter فارغ
  geminiKey: "",
  model: "gemini-3.8-flash",

  school: "ثانوية بدر البدور الأهلية"
};

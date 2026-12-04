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

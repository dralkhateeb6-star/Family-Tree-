// الصق هنا إعدادات مشروعك من Firebase:
// Project settings → General → Your apps → Web app → SDK setup and configuration → Config
export const firebaseConfig = {
  apiKey: "AIzaSyC3BvzS1wyCOFWP2Urz1RrrnosuD8pQiPc",
  authDomain: "family-tree-9a462.firebaseapp.com",
  projectId: "family-tree-9a462",
  storageBucket: "family-tree-9a462.firebasestorage.app",
  messagingSenderId: "138141425094",
  appId: "1:138141425094:web:066728ff9ab437c878e6c7"
};

// اسم التطبيق كما يظهر للمستخدمين
export const APP_NAME = "شجرة العائلات";

// الحد الأقصى للمحررين في كل مساحة (غيّره هنا وفي firestore.rules معاً)
export const MAX_EDITORS = 5;

// رابط صفحة الشراء أو التواصل (يظهر لمن لا يملك كود تفعيل). اتركه فارغاً لإخفائه
export const BUY_URL = "";

// لتطبيق أندرويد فقط: «Web client ID» لتسجيل الدخول بحساب Google داخل التطبيق.
// تجده في Firebase: Authentication → Sign-in method → Google → Web SDK configuration → Web client ID
export const GOOGLE_WEB_CLIENT_ID = "";

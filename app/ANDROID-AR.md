# تطبيق أندرويد — خطوات عبدالله (من الهاتف فقط)

التطبيق ينسخ ملف `index.html` و`config.js` من جذر المستودع، مع إضافات صغيرة تعمل داخل التطبيق فقط: الدخول بحساب Google بالطريقة الأصلية، وحفظ النسخة الاحتياطية عبر قائمة المشاركة. الموقع لم يتغير.
عندما تريد تحديث التطبيق: استبدل `index.html` (و`config.js` إن عدّلته)، وارفعه إلى `main`، وسيُبنى تطبيق جديد تلقائياً.

---

## 1) تنزيل ملف APK وتثبيته على هاتفك

1. افتح متصفح الهاتف (Chrome) وادخل إلى صفحة المستودع على GitHub وسجّل الدخول.
2. اضغط تبويب **Actions**.
3. اختر **Android build** ثم آخر تشغيل عليه علامة ✅ خضراء.
4. انزل إلى أسفل الصفحة إلى قسم **Artifacts** واضغط **FamilyTree-debug-apk**. سيُنزَّل ملف ZIP.
   - إذا لم يظهر القسم: من قائمة المتصفح ⋮ فعّل **إصدار سطح المكتب (Desktop site)**.
5. افتح تطبيق **Files** (الملفات) ← **التنزيلات** ← اضغط على ملف ZIP ← **استخراج (Extract)**.
6. اضغط على الملف `FamilyTree-…-debug.apk`.
7. أول مرة سيطلب الهاتف إذناً: اضغط **الإعدادات** ← فعّل **السماح من هذا المصدر (Install unknown apps)** ← ارجع واضغط **تثبيت**.
8. إذا ظهرت رسالة Play Protect: اضغط **مزيد من التفاصيل** ← **التثبيت على أي حال**.

ملاحظة: كل نسخة تجريبية جديدة تُثبَّت فوق القديمة مباشرة، والبيانات المحفوظة تبقى.

---

## 2) إنشاء مفتاح التوقيع (Keystore) لمتجر Google Play — مرة واحدة فقط

⚠️ هذا المفتاح هو "هوية" تطبيقك في المتجر. **إذا ضاع لن تستطيع تحديث التطبيق بسهولة.** احفظه وكلمة سره في مكانين آمنين (مثلاً Google Drive + مدير كلمات سر).

### أ) اختر كلمة سر قوية
- 10 أحرف على الأقل (أحرف إنجليزية وأرقام، بدون مسافات). اكتبها واحفظها.

### ب) أضف 3 أسرار (Secrets) أولاً
في صفحة المستودع: **Settings** ← **Secrets and variables** ← **Actions** ← **New repository secret**. أضف كل سر على حدة:

| الاسم (Name) | القيمة (Secret) |
|---|---|
| `ANDROID_KEYSTORE_PASSWORD` | كلمة السر التي اخترتها |
| `ANDROID_KEY_PASSWORD` | **نفس** كلمة السر تماماً |
| `ANDROID_KEY_ALIAS` | `familytree-upload` |

### ج) شغّل أداة إنشاء المفتاح
1. **Actions** ← من القائمة اختر **Create upload keystore (run once)**.
2. اضغط **Run workflow** ← اكتب `YES` في الخانة ← **Run workflow**.
3. انتظر حتى تظهر ✅، ثم افتح التشغيل ونزّل **FamilyTree-upload-keystore-ENCRYPTED** (يبقى متاحاً يوماً واحداً فقط).
4. داخله ملف `FamilyTree-upload-keystore.7z` مشفّر بكلمة سرك. افتحه بتطبيق **ZArchiver** (مجاني من Google Play) وأدخل كلمة السر.
5. ستجد ملفين:
   - `upload-keystore.jks` ← هذا المفتاح نفسه. **احفظه** في Google Drive (واحفظ ملف 7z المشفر كذلك).
   - `ANDROID_KEYSTORE_BASE64.txt` ← نص طويل ستحتاجه في الخطوة التالية.

### د) أضف السر الرابع
1. افتح `ANDROID_KEYSTORE_BASE64.txt`، اضغط مطولاً ← **تحديد الكل** ← **نسخ**.
2. **Settings** ← **Secrets and variables** ← **Actions** ← **New repository secret**:
   - Name: `ANDROID_KEYSTORE_BASE64`
   - Secret: الصق النص كاملاً.

بعدها كل بناء جديد سيُخرج أيضاً:
- **FamilyTree-release-aab** ← الملف الذي يُرفع إلى Google Play.
- **FamilyTree-release-apk** ← نسخة موقّعة للتجربة.

(لإعادة البناء يدوياً: **Actions** ← **Android build** ← **Run workflow**.)

---

## 3) تفعيل الدخول بحساب Google داخل التطبيق

Google يمنع نافذة الدخول داخل التطبيقات، لذلك يدخل التطبيق بحساب Google بالطريقة الأصلية في أندرويد. يحتاج ذلك:

1. في Firebase: ⚙️ **Project settings** ← **General** ← **Add app** ← أيقونة أندرويد.
   - **Android package name**: `com.athargames.familytree`
   - **SHA-1** للنسخة التجريبية: `56:EF:D0:10:CD:EA:D5:5D:85:73:F4:60:88:13:3E:27:ED:A2:C9:CC`
   - اضغط **Register app**. لا تحتاج رفع ملف `google-services.json`.
2. في Firebase: **Authentication** ← **Sign-in method** ← **Google** ← **Web SDK configuration** ← انسخ **Web client ID**.
3. ضعه في ملف `config.js` في السطر `GOOGLE_WEB_CLIENT_ID = "..."`.
4. عند النشر في Google Play: أضف في نفس صفحة تطبيق أندرويد في Firebase بصمة **SHA-1** لمفتاح الرفع، وبصمة **App signing key** من Play Console ← App integrity.

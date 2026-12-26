/* One language at a time (EN / AR) on every page.
   - "English · عربي" texts are split and only the chosen language is shown.
   - English-only interface texts are translated with the dictionary below.
   - Printed documents (transcript, certificate, slip, ID card, mark list) stay bilingual on purpose.
   The choice is stored in localStorage "acms_lang" and shared by all pages and frames. */
(function () {
  'use strict';
  if (window.I18N) return;
  const AR = /[\u0621-\u064A]/, SKIP = '.page,.sheet,.sl,#printBox,.printslip,[data-nolang],script,style,textarea,noscript';
  let lang = 'en';
  try { lang = localStorage.getItem('acms_lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}

  const D = {};
  `
Student dashboard=لوحة الطالب
Both=كلاهما
Payment=الدفع
Report=التقرير
Unpaid tuition=الرسوم غير المدفوعة
Settings=الإعدادات
All programs=كل البرامج
Name=الاسم
Sex=الجنس
Phone=الهاتف
Total=المجموع
Status=الحالة
Paid=مدفوع
Unpaid=غير مدفوع
Payment status=حالة الدفع
penalty=غرامة
Penalty=الغرامة
Receipt no.=رقم الإيصال
Months paid=الأشهر المدفوعة
Unpaid months=الأشهر غير المدفوعة
Total (Birr)=المجموع (بر)
Birr=بر
Registration fee=رسوم التسجيل
Monthly fee=الرسوم الشهرية
Registrar=المسجل
Bulk upload (Excel)=رفع جماعي (إكسل)
Download sample=تنزيل النموذج
Print now=اطبع الآن
Download now=نزّل الآن
Meskerem=مسكرم
Tikimt=طقمت
Hidar=هدار
Tahsas=تاهساس
Tir=طر
Yekatit=يكاتيت
Megabit=مجابيت
Miazia=ميازيا
Ginbot=جنبوت
Sene=سني
Current=الحاليون
Former=السابقون
Awolia College of Arabic Language and Literature — ARMS=كلية الأولية للغة العربية وآدابها — ARMS
Teacher dashboard=لوحة المعلم
Home=الرئيسية
Students=الطلاب
Teachers=المعلمون
Admin=الإدارة
Awolia College=كلية الأولية
Awolia College · Students=كلية الأولية · الطلاب
Awolia College · Teachers=كلية الأولية · المعلمون
Awolia College · Academic Portal=كلية الأولية · البوابة الأكاديمية
Awolia College of Arabic Language and Literature=كلية الأولية للغة العربية وآدابها
Academic Records Management System (ARMS)=نظام إدارة السجلات الأكاديمية
Dashboard=لوحة المعلومات
Transcript=السجل الأكاديمي
Certificate=الشهادة
Marklist=كشف الدرجات
Marklist & Attendance=كشف الدرجات والحضور
Marklist & attendance=كشف الدرجات والحضور
Online Admission=القبول الإلكتروني
Attendance=الحضور
Registration=التسجيل
Fee collection=تحصيل الرسوم
Classroom assessment=التقييم الصفي
Classroom assessment & attendance=التقييم الصفي والحضور
Teacher / staff ID=رقم المعلم / الموظف
Password=كلمة المرور
Sign in=تسجيل الدخول
Sign out=تسجيل الخروج
Forgot password?=نسيت كلمة المرور؟
Your ID=رقمك
6-digit code from your e-mail=الرمز المكوّن من 6 أرقام من بريدك
New password=كلمة المرور الجديدة
New password (min 6)=كلمة المرور الجديدة (6 على الأقل)
Current password=كلمة المرور الحالية
Send code=إرسال الرمز
Back to sign in=العودة إلى تسجيل الدخول
Change password=تغيير كلمة المرور
Set a new password to continue=عيّن كلمة مرور جديدة للمتابعة
Save new password=حفظ كلمة المرور
Password changed=تم تغيير كلمة المرور
Password changed. Sign in now.=تم تغيير كلمة المرور. سجّل الدخول الآن.
Cancel=إلغاء
Save=حفظ
Close=إغلاق
Print=طباعة
Search=بحث
Edit=تعديل
Delete=حذف
Submit=إرسال
Open=مفتوح
Closed=مغلق
All=الكل
All programs=كل البرامج
Program=البرنامج
Entry batch=دفعة الالتحاق
Entry batch (e.g. 2019)=دفعة الالتحاق (مثل 2019)
Semester=الفصل
Semester no.=رقم الفصل
Year=السنة
Level=المستوى
Show=عرض
Loading…=جارٍ التحميل…
Course=المقرر
Courses=المقررات
Code=الرمز
Batch=الدفعة
Teacher=المعلم
Entry=الدفعة
Status=الحالة
No courses found.=لا توجد مقررات.
← Courses=← المقررات
Confirm & submit=تأكيد وإرسال
Approve=اعتماد
Re-open for editing=إعادة الفتح للتعديل
📋 Copy=📋 نسخ
Marks=الدرجات
No=م
ID No.=الرقم
ID=الرقم
Full Name=الاسم الكامل
Full name=الاسم الكامل
Name=الاسم
Arabic=العربية
Sex=الجنس
Male=ذكر
Female=أنثى
CCA=التقييم المستمر
Total=المجموع
Grade=التقدير
No students are registered for this course yet (Registrar → Students).=لا يوجد طلاب مسجلون في هذا المقرر بعد (المسجل ← الطلاب).
No students are registered for this course yet.=لا يوجد طلاب مسجلون في هذا المقرر بعد.
+ Add date=+ إضافة تاريخ
Attendance is locked.=الحضور مقفل.
all ✓=الكل ✓
Present=حاضر
Absent=غائب
Assign a course to a teacher=تكليف معلم بمقرر
Academic year (E.C.)=العام الدراسي (إثيوبي)
Semester no. (1 = Year I Sem I …)=رقم الفصل (1 = السنة الأولى الفصل الأول)
Section (optional)=الشعبة (اختياري)
— not assigned yet —=— لم يُكلّف بعد —
Save assignment=حفظ التكليف
Create ALL courses of this semester=إنشاء كل مقررات الفصل
Courses come from the ARMS course lists. A teacher must have an account first (Users).=المقررات من قوائم النظام. يجب أن يكون للمعلم حساب أولاً (المستخدمون).
Open / close entry=فتح / إغلاق الإدخال
Applies to all courses of the program, batch and semester chosen above (CCA = Class activity, Assignment, Mid; Final = Final exam). Attendance stays open until the teacher confirms.=يسري على كل مقررات البرنامج والدفعة والفصل المختار. يبقى الحضور مفتوحًا حتى يؤكد المعلم.
Deadline (optional)=آخر موعد (اختياري)
Open CCA=فتح التقييم المستمر
Close CCA=إغلاق التقييم المستمر
Open Final=فتح الاختبار النهائي
Close Final=إغلاق الاختبار النهائي
Set deadline=تحديد الموعد
Assignments of this semester=تكليفات هذا الفصل
— no courses —=— لا توجد مقررات —
No courses assigned for this semester yet.=لم تُوزّع مقررات لهذا الفصل بعد.
Students of a class=طلاب الصف
Paste from Excel / Google Sheets — columns: ID, Full name (English), Full name (Arabic, optional), Sex=الصق من Excel أو Google Sheets — الأعمدة: الرقم، الاسم بالإنجليزية، الاسم بالعربية (اختياري)، الجنس
Import students=استيراد الطلاب
Show current list=عرض القائمة الحالية
Existing IDs are updated. These students appear in the marklists of this program / batch / semester. (Full registration, payment and promotion come in the next stage.)=تُحدَّث الأرقام الموجودة. يظهر هؤلاء الطلاب في كشوف الدرجات لهذا البرنامج والدفعة والفصل.
Add / update a user=إضافة / تحديث مستخدم
ID (e.g. T001)=الرقم (مثل T001)
Role=الدور
Department head (view only)=رئيس القسم (عرض فقط)
Department head=رئيس القسم
Registrar=المسجل
E-mail=البريد الإلكتروني
Education level=المستوى التعليمي
A new user gets a temporary password (shown here once and e-mailed). Using an existing ID updates the user.=يحصل المستخدم الجديد على كلمة مرور مؤقتة تظهر مرة واحدة وتُرسل بالبريد. استخدام رقم موجود يحدّث المستخدم.
Active=نشط
Reset password=إعادة تعيين كلمة المرور
CCA (continuous)=التقييم المستمر
Final=النهائي
Typed by teacher=يدخله المعلم
From attendance=من الحضور
Assessment columns (record setup)=أعمدة التقييم (إعداد السجل)
These columns appear in every marklist. CCA = the sum of the "CCA" columns; Total = CCA + Final columns. Changing columns affects how totals are calculated for all courses that are not yet approved.=تظهر هذه الأعمدة في كل كشف. المجموع = التقييم المستمر + النهائي. تغيير الأعمدة يؤثر على المقررات غير المعتمدة.
Column name=اسم العمود
Max=الحد الأقصى
Group=المجموعة
Source=المصدر
+ Add column=+ إضافة عمود
Calculate the attendance column automatically from daily attendance (present % × max)=احتساب عمود الحضور تلقائيًا من الحضور اليومي
Permitted (P) and Sick (S) count as present=المستأذن (P) والمريض (S) يُحسبان حضورًا
Save setup=حفظ الإعداد
Mark all blank as present=تعليم الفارغ حاضرًا
Courses & review=المقررات والمراجعة
Course assignment=توزيع المقررات
Users=المستخدمون
Setup=الإعداد
My courses=مقرراتي
Draft=مسودة
Confirmed=مؤكد
Approved=معتمد
Error=خطأ
You have unsaved changes. Leave without saving?=لديك تغييرات غير محفوظة. هل تغادر دون حفظ؟
Unsaved changes will be lost. Leave?=ستضيع التغييرات غير المحفوظة. هل تغادر؟
Save your changes first=احفظ التغييرات أولاً
Approve this course? It will be locked.=اعتماد هذا المقرر؟ سيتم قفله.
Re-open this course for editing?=إعادة فتح المقرر للتعديل؟
Nothing to save=لا شيء للحفظ
Saved ✓=تم الحفظ ✓
Done ✓=تم ✓
Updated ✓=تم التحديث ✓
Choose a course=اختر مقررًا
Change the teacher and press Save assignment=غيّر المعلم ثم اضغط حفظ التكليف
Delete this course assignment?=حذف تكليف هذا المقرر؟
Paste at least one row=الصق صفًا واحدًا على الأقل
Reset this password?=إعادة تعيين كلمة المرور؟
Session ended. Please sign in again.=انتهت الجلسة. سجّل الدخول من جديد.
Not connected to the server.=لا يوجد اتصال بالخادم.
New student application=طلب طالب جديد
First year (Degree) or Level I (Diploma). After you apply, pay the registration fee at the finance office and keep your reference number.=السنة الأولى (البكالوريوس) أو المستوى الأول (الدبلوم). بعد التقديم ادفع رسوم التسجيل لدى قسم المالية واحتفظ برقم الطلب.
Submit application=إرسال الطلب
Check status=متابعة الطلب
Reference no.=رقم الطلب
Phone (as applied)=الهاتف (كما في الطلب)
Check=تحقق
Registrar sign in=دخول المسجل
ARMS account with the register permission=حساب النظام بصلاحية التسجيل
ARMS User ID=رقم مستخدم النظام
Student sign in=دخول الطالب
Student ID=رقم الطالب
No account yet, or forgot your password? Use=ليس لديك حساب أو نسيت كلمة المرور؟ استخدم
the Transcript page=صفحة السجل الأكاديمي
(Create account / Forgot password) — the same account works here.=(إنشاء حساب / نسيت كلمة المرور) — الحساب نفسه يعمل هنا.
Enrolment type=نوع الالتحاق
Regular=نظامي
Weekend=عطلة نهاية الأسبوع
Distance (Weekend)=عن بُعد (عطلة نهاية الأسبوع)
Degree=بكالوريوس
Diploma=دبلوم
Diploma (Regular)=دبلوم نظامي
Diploma (Weekend)=دبلوم عطلة نهاية الأسبوع
Application is closed.=التقديم مغلق.
Application is closed now=التقديم مغلق الآن
You already applied.=لقد قدّمت من قبل.
Application received!=تم استلام الطلب!
Keep this number — pay the registration fee at the finance office and check your status here.=احتفظ بهذا الرقم — ادفع رسوم التسجيل ثم تابع طلبك هنا.
Your student ID=رقمك الجامعي
You are not in the class roster yet — contact the Registrar.=لست في قائمة الصف بعد — راجع المسجل.
You are not in the class roster yet.=لست في قائمة الصف بعد.
Latest request=آخر طلب
Registration slip=قسيمة التسجيل
You finished all semesters.=أنهيت كل الفصول.
Registration is closed now.=التسجيل مغلق الآن.
Add / Drop (optional)=إضافة / حذف (اختياري)
+ Add row=+ إضافة سطر
Phone=الهاتف
Submit registration=إرسال التسجيل
Add=إضافة
Drop=حذف
Cr=الساعات
pending=قيد الانتظار
approved=معتمد
returned=معاد للتصحيح
rejected=مرفوض
open=مفتوح
closed=مغلق
overdue=متأخر
Ref=المرجع
Entry · Sem=الدفعة · الفصل
Type=النوع
Fee=الرسوم
Register a student (any level)=تسجيل طالب (أي مستوى)
For students who join at a higher year / level. A new student ID is assigned when you approve (or press "Assign ID").=للطلاب الملتحقين بمستوى أعلى. يُمنح رقم جديد عند الاعتماد.
Create registration=إنشاء التسجيل
Fee collection=تحصيل الرسوم
Assign next=منح الرقم التالي
Student ID (ACBA(R)/001/19)=رقم الطالب (ACBA(R)/001/19)
ARMS ID (old students, optional)=رقم النظام (للطلاب القدامى، اختياري)
Note / reason=ملاحظة / سبب
Approve & transfer to ARMS=اعتماد ونقل إلى النظام
Return for correction=إعادة للتصحيح
Reject=رفض
Slip=القسيمة
— none —=— لا شيء —
Registration settings=إعدادات التسجيل
Current semester=الفصل الحالي
Application (student page)=التقديم (صفحة الطالب)
On=مفعّل
Off=متوقف
Fee before approval=الرسوم قبل الاعتماد
Required=مطلوبة
Not required=غير مطلوبة
ID prefix=بادئة الرقم
Department=القسم
Registrar (printed on slip)=المسجل (يُطبع على القسيمة)
Fees (birr)=الرسوم (بر)
ARMS spreadsheet of each entry year=جدول النظام لكل سنة التحاق
Entry year=سنة الالتحاق
Save settings=حفظ الإعدادات
Reason=السبب
Enter=إدخال
First name=الاسم الأول
Middle name=اسم الأب
Last name=اسم الجد
Name in Arabic=الاسم بالعربية
Date of birth (dd/mm/yyyy)=تاريخ الميلاد (يوم/شهر/سنة)
Place of birth=مكان الميلاد
National ID (Fayda)=الهوية الوطنية (فايدا)
Sub city=المنطقة
Woreda=الوريدا
House no.=رقم المنزل
Grade 10 score=درجة الصف 10
Grade 10 year=سنة الصف 10
Grade 12 entrance score=درجة اختبار الصف 12
Grade 12 year=سنة الصف 12
Letter of equivalence=خطاب المعادلة
TVET / 12+2 attended=التعليم المهني / 12+2
COC ID=رقم شهادة الكفاءة
COC attended date=تاريخ اختبار الكفاءة
Degree attended (years)=سنوات الدراسة الجامعية
Total credit hour=مجموع الساعات
GPA=المعدل
New student=طالب جديد
Old student=طالب قديم
Requests=الطلبات
Register a student=تسجيل طالب
Settings=الإعدادات
Saved=تم الحفظ
Change your temporary password in the main ARMS page first.=غيّر كلمة المرور المؤقتة من صفحة النظام الرئيسية أولاً.
Cashier sign in=دخول أمين الصندوق
Cashier=أمين الصندوق
Search name · ID · reference · phone=ابحث بالاسم أو الرقم أو المرجع أو الهاتف
name · ID · ref · phone=الاسم أو الرقم أو المرجع أو الهاتف
Fee status=حالة الرسوم
Unpaid=غير مدفوع
Partial=مدفوع جزئيًا
Paid=مدفوع
Free=معفى
Student=الطالب
Program · sem=البرنامج · الفصل
Request=الطلب
Due=المستحق
Balance=المتبقي
From=من
To=إلى
Show report=عرض التقرير
Record a payment=تسجيل دفعة
Registration fee=رسوم التسجيل
Other=أخرى
Amount (birr)=المبلغ (بر)
Method=طريقة الدفع
Cash=نقدًا
Bank=مصرف
Mobile money=محفظة الهاتف
Free (waived)=معفى
Note / reason (bank slip no., waiver reason …)=ملاحظة / سبب (رقم الإيصال المصرفي، سبب الإعفاء)
Save payment=حفظ الدفعة
Payments=المدفوعات
Receipt=الإيصال
Date=التاريخ
Amount=المبلغ
By=بواسطة
Note=ملاحظة
Void=إلغاء الإيصال
No payments yet.=لا توجد مدفوعات بعد.
Collect=التحصيل
Report=التقرير
Voided=ملغى
By type=حسب النوع
By method=حسب الطريقة
By cashier=حسب أمين الصندوق
By day=حسب اليوم
registration fee due=رسوم التسجيل المستحقة
paid=مدفوع
balance=المتبقي
receipts=إيصالات
waived=معفاة
voided=ملغاة
Final exam, total and grade appear after the registrar approves the course. Rank = your position in the class (1st, 2nd …). The class classification (Very Good …) is shown on the Transcript.=يظهر الاختبار النهائي والمجموع والتقدير بعد اعتماد المسجل. الترتيب هو موقعك في الصف. التقدير العام يظهر في السجل الأكاديمي.
No courses for you yet=لا توجد لك مقررات بعد
Average=المتوسط
Semester GPA=معدل الفصل
Semester result is pending — some courses are not approved yet.=نتيجة الفصل قيد الانتظار — بعض المقررات لم تُعتمد بعد.
No attendance recorded yet=لم يُسجَّل حضور بعد
X present · A absent · P permitted · S sick=X حاضر · A غائب · P مستأذن · S مريض
No marklist record yet=لا يوجد سجل درجات بعد
The registrar has not added you to a class yet.=لم يضفك المسجل إلى صف بعد.
Open registration=فتح التسجيل
No registration yet.=لا يوجد تسجيل بعد.
No courses yet.=لا توجد مقررات بعد.
average attendance=متوسط الحضور
Open details=التفاصيل
Open transcript=فتح السجل الأكاديمي
Not available yet — transcripts appear after your results are entered in ARMS.=غير متاح بعد — يظهر السجل بعد إدخال نتائجك.
User ID=رقم المستخدم
Teacher sign in=دخول المعلم
Marklist & attendance account=حساب كشف الدرجات والحضور
my courses=مقرراتي
all courses=كل المقررات
courses=مقررات
students=طلاب
in progress=قيد العمل
sent for approval=أُرسلت للاعتماد
To do=المطلوب
Batch · Sem=الدفعة · الفصل
Entry window=فترة الإدخال
Marks entered=الدرجات المدخلة
Deadline=آخر موعد
Nothing is waiting.=لا شيء في الانتظار.
Waiting for approval=بانتظار الاعتماد
All courses=كل المقررات
Sem=الفصل
Attendance days=أيام الحضور
CCA open=التقييم المستمر مفتوح
Final open=النهائي مفتوح
Please change your temporary password first on the Marklist page.=غيّر كلمة المرور المؤقتة أولاً من صفحة كشف الدرجات.
Student Results Portal=بوابة نتائج الطلاب
Teachers data=بيانات المعلمين
Course assign=توزيع المقررات
Period allotment=توزيع الحصص
Semester results=نتائج الفصل
Page permissions=صلاحيات الصفحات
Marklist approval=اعتماد الدرجات
Menu=القائمة
↔ Force landscape=↔ وضع أفقي
↔ Landscape=↔ وضع أفقي
↕ Portrait (auto)=↕ وضع رأسي (تلقائي)
Added=تمت الإضافة
Import=استيراد
Cr.Hr=الساعات المعتمدة
Code · الرمز=الرمز
Course title (English)=عنوان المقرر بالإنجليزية
Super Admin=المشرف العام
Data Entry=مدخل بيانات
Staff=موظف
User=مستخدم
You do not have permission for this=ليست لديك صلاحية
Choose the program=اختر البرنامج
Date of issue=تاريخ الإصدار
Exp. date=تاريخ الانتهاء
First name and last name are required=الاسم الأول واسم الجد مطلوبان
  `.split('\n').forEach(l => { const i = l.indexOf('='); if (i > 0) D[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });

  /* sentences with numbers / names inside */
  const P = [
    [/^Year[- ]([IV]+) · Semester[- ]([IV]+)$/, 'السنة $1 · الفصل $2'], [/^Semester ([IV]+|\d+)$/i, 'الفصل $1'], [/^Year ([IV]+|\d+)$/i, 'السنة $1'],
    [/^(\d+) student\(s\)$/, '$1 طالب'], [/^student\(s\)$/, 'طالب'], [/^Code sent to (.*)$/, 'أُرسل الرمز إلى $1'],
    [/^rank of (\d+) students$/i, 'الترتيب من $1 طالبًا'], [/^Instructor:\s*(.*)$/, 'المعلم: $1'], [/^Course:\s*(.*)$/, 'المقرر: $1'],
    [/^Academic year:\s*(.*)$/, 'العام الدراسي: $1'], [/^Program:\s*(.*)$/, 'البرنامج: $1'], [/^Batch:\s*(.*)$/, 'الدفعة: $1'],
    [/^Section:\s*(.*)$/, 'الشعبة: $1'], [/^Year \/ Semester:\s*(.*)$/, 'السنة / الفصل: $1'], [/^Total of all columns:\s*(.*)$/, 'مجموع كل الأعمدة: $1'],
    [/^Academic year (\d+) E\.C$/, 'العام الدراسي $1 (إثيوبي)'],
    [/^Current (\d+) · Former (\d+)$/, 'الحاليون $1 · السابقون $2'],
    [/^Reference:\s*(.*)$/, 'رقم الطلب: $1'], [/^Unknown action(.*)$/, 'إجراء غير معروف$1']
  ];
  const lookup = s => {
    const m = s.match(/^([^\p{L}\p{N}(←—↔↕+]*)([\s\S]*?)(\s*[:*…]?\s*[▾▶]?\s*)$/u);
    if (D[s]) return D[s];
    if (!m || !m[2]) return s;
    const core = m[2];
    if (D[core]) return m[1] + D[core] + m[3];
    if (D[core + m[3].trim()]) return m[1] + D[core + m[3].trim()];
    for (const [re, to] of P) if (re.test(core)) return m[1] + core.replace(re, to) + m[3];
    return s;
  };

  function line(s) {
    if (AR.test(s) && s.indexOf(' · ') >= 0) {
      // "(former · سابق)" inside a longer label
      s = s.replace(/\(([^()·]+) · ([^()·]+)\)/g, (m, a, b) => AR.test(a) === AR.test(b) ? m : '(' + ((lang === 'ar') === AR.test(a) ? a : b) + ')');
      const en = [], ar = [];
      s.split(' · ').forEach(p => {
        if (AR.test(p)) {
          ar.push(p);
          const tail = p.match(/(\s[—:]\s*[^\u0621-\u064A]+)$/);        // data written after the Arabic half
          if (tail && en.length) en[en.length - 1] += tail[1];
        } else en.push(p);
      });
      if (en.length && ar.length) return (lang === 'ar' ? ar : en).join(' · ');
    }
    if (lang !== 'ar' || AR.test(s)) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    if (!core) return s;
    let out = lookup(core);
    if (out === core && core.indexOf(' · ') >= 0) out = core.split(' · ').map(lookup).join(' · ');
    return lead + out + trail;
  }
  const T = s => String(s == null ? '' : s).split('\n').map(line).join('\n');

  const texts = new WeakMap(), ATTRS = ['placeholder', 'title', 'aria-label'];
  function textNode(n) {
    const p = n.parentElement; if (!p || p.closest(SKIP)) return;
    let o = texts.get(n);
    if (!o || n.nodeValue !== o.out) {          // new, or the page wrote a new text
      const bare = x => x.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]+\s*/gu, '');
      // ui.js only removed the icon from our own output: keep the bilingual source
      o = o && n.nodeValue === bare(o.out) ? { src: bare(o.src) } : { src: n.nodeValue };
    }
    o.out = T(o.src); texts.set(n, o);
    if (n.nodeValue !== o.out) {
      if (p.tagName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', p.value);   // keep the value the code reads
      n.nodeValue = o.out;
    }
  }
  function attrs(el) {
    if (el.closest('.page,.sheet,.sl,[data-nolang]')) return;
    ATTRS.forEach(k => {
      if (!el.hasAttribute(k)) return;
      const v = el.getAttribute(k), store = el._i18n || (el._i18n = {});
      if (!store[k] || store[k].out !== v) store[k] = { src: v };
      store[k].out = T(store[k].src);
      if (store[k].out !== v) el.setAttribute(k, store[k].out);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = root; n; n = w.nextNode()) n.nodeType === 3 ? textNode(n) : attrs(n);
  }
  let title = null;
  const admin = () => !!document.querySelector('.langtgl');              // the admin page has its own button and direction rules
  function apply() {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (title === null) title = document.title;
    document.title = T(title);
    if (document.body) walk(document.body);
  }
  function set(l) {
    l = l === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem('acms_lang', l); } catch (e) {}
    if (l !== lang) { lang = l; apply(); dispatchEvent(new CustomEvent('langchange', { detail: l })); }
    else apply();
  }
  window.I18N = { T, set, get lang() { return lang; } };

  const nativeAlert = window.alert.bind(window), nativeConfirm = window.confirm.bind(window), nativePrompt = window.prompt.bind(window);
  window.alert = m => nativeAlert(T(m)); window.confirm = m => nativeConfirm(T(m)); window.prompt = (m, d) => nativePrompt(T(m), d);
  addEventListener('storage', e => { if (e.key === 'acms_lang' && e.newValue && e.newValue !== lang) { if (window.setAcmsLang) window.setAcmsLang(e.newValue); else set(e.newValue); } });

  function start() {
    // the same EN / AR button, top-right, on every page (top window only; admin.html has its own in the header)
    if (window === top && !admin()) {
      const st = document.createElement('style');
      st.textContent = 'html body{padding-top:52px!important}[data-lang-switch]{display:none!important}' +
        '#langBar{position:absolute;top:0;left:0;right:0;height:52px;background:#076c2a;z-index:9999;direction:ltr;display:flex;justify-content:flex-end;align-items:center;padding:0 10px;box-sizing:border-box}' +
        '#langBtn{width:auto;margin:0;display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.18);color:#fff;border:1.5px solid #fff;border-radius:30px;padding:6px 14px;font:700 14px system-ui;cursor:pointer}' +
        '#langBtn .box{display:grid;perspective:240px}#langBtn b{grid-area:1/1;transition:transform .4s,opacity .3s}' +
        'html[lang=en] #langBtn .ar,html[lang=ar] #langBtn .en{opacity:0;transform:rotateX(90deg)}' +
        '@media print{html body{padding-top:0!important}#langBar{display:none}}';
      document.head.appendChild(st);
      const bar = document.createElement('div'); bar.id = 'langBar'; bar.setAttribute('data-nolang', '');
      bar.innerHTML = '<button type="button" id="langBtn" aria-label="Language">🌐<span class="box"><b class="en">EN</b><b class="ar">AR</b></span></button>';
      bar.firstChild.onclick = () => (window.setAcmsLang || set)(lang === 'ar' ? 'en' : 'ar');
      document.body.appendChild(bar);
    }
    apply();
    new MutationObserver(list => list.forEach(m => {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') textNode(m.target);
      else attrs(m.target);
    })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();

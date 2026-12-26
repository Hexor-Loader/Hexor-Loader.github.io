// ==========================================
// HEXOR GOLDHEN HOST
// مكتب العراب
// ==========================================

const logger = {
  verbose: true,

  init() {
    this.console = document.getElementById('console');

    if (!this.console) {
      try {
        this.console = document.createElement('pre');
        this.console.id = 'console';
        (document.body || document.documentElement).appendChild(this.console);
      } catch (e) {}
    }

    if (this.console) {
      try {
        this.console.setAttribute(
          'style',
          'position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;' +
          'overflow:hidden;opacity:0;pointer-events:none;'
        );
      } catch (e) {}
    }
  },

  info(msg) {
    this.log('[+]', `${msg}`);
  },

  error(msg) {
    this.log('[-]', `${msg}`);
  },

  debug(msg) {
    if (this.verbose) this.log('[*]', `${msg}`);
  },

  log(prefix, msg) {
    if (!this.console) return;

    this.console.append(
      `${prefix} ${String(msg).replace(/\n/g, `\n${prefix} `)}\n`
    );

    this.console.scrollTop = this.console.scrollHeight;
  }
};


// ==========================================
// تصميم واجهة مكتب العراب
// ==========================================

(function createHostUI() {

  function initialize() {

    const body = document.body;

    if (!body) {
      setTimeout(initialize, 50);
      return;
    }

    if (document.getElementById('hexor-progress')) return;

    const oldMessage =
      document.getElementById('msgs') ||
      document.getElementById('msg');

    let brand = null;

    // البحث عن عنوان مكتب العراب
    const headings = document.getElementsByTagName('h1');

    for (let i = 0; i < headings.length; i++) {
      if (headings[i].textContent.indexOf('مكتب العراب') !== -1) {
        brand = headings[i];
        break;
      }
    }

    // إنشاء عنوان احتياطي عند عدم وجوده
    if (!brand) {
      brand = document.createElement('h1');
      brand.textContent = 'مكتب العراب';
      brand.style.textAlign = 'center';

      body.insertBefore(brand, body.firstChild);
    }

    // إنشاء منطقة الحالة
    const status = document.createElement('div');
    status.id = 'hexor-status';

    status.style.cssText =
      'text-align:center;' +
      'direction:rtl;' +
      'color:#ffffff;' +
      'font-size:20px;' +
      'font-weight:bold;' +
      'margin:18px auto 12px;' +
      'opacity:1;' +
      'transition:opacity .5s ease;';

    // إنشاء شريط التحميل
    const progress = document.createElement('div');
    progress.id = 'hexor-progress';

    progress.style.cssText =
      'width:75%;' +
      'max-width:420px;' +
      'height:7px;' +
      'margin:15px auto;' +
      'background:rgba(255,255,255,.13);' +
      'border-radius:20px;' +
      'overflow:hidden;' +
      'position:relative;';

    const bar = document.createElement('div');
    bar.id = 'hexor-bar';

    bar.style.cssText =
      'width:35%;' +
      'height:100%;' +
      'background:#00e676;' +
      'border-radius:20px;' +
      'position:absolute;' +
      'left:0;' +
      'top:0;' +
      'animation:hexorMove 1.5s ease-in-out infinite;';

    progress.appendChild(bar);

    // إضافة الحركة
    const style = document.createElement('style');

    style.textContent =
      '@keyframes hexorMove {' +
      '0% {left:-40%;width:35%;}' +
      '50% {left:35%;width:45%;}' +
      '100% {left:110%;width:35%;}' +
      '}' +
      '#hexor-status {' +
      'font-family:Arial,sans-serif;' +
      'line-height:1.8;' +
      '}' +
      '#hexor-progress {' +
      'box-shadow:0 0 12px rgba(0,230,118,.12);' +
      '}';

    document.head.appendChild(style);

    // وضع العناصر تحت عنوان مكتب العراب
    brand.parentNode.insertBefore(progress, brand.nextSibling);
    brand.parentNode.insertBefore(status, progress.nextSibling);

    // إخفاء عنوان الحالة القديم دون حذفه
    if (oldMessage && oldMessage !== brand) {
      oldMessage.style.display = 'none';
    }

    // عرض رسالة البداية
    status.innerHTML = 'جارٍ تهيئة نظام GoldHEN...';

  }

  initialize();

})();


// ==========================================
// نظام الرسائل
// ==========================================

function showMessage(title, description, color, success) {

  const status = document.getElementById('hexor-status');
  const bar = document.getElementById('hexor-bar');

  if (!status || !bar) return;

  status.style.opacity = '0';

  setTimeout(function () {

    status.innerHTML =
      title +
      '<br><span style="font-size:15px;font-weight:normal;opacity:.85;">' +
      description +
      '</span>';

    status.style.color = color;
    status.style.opacity = '1';

    bar.style.animation = 'none';
    bar.style.background = color;

    if (success) {
      bar.style.width = '100%';
      bar.style.left = '0';
    } else {
      bar.style.width = '100%';
      bar.style.left = '0';
    }

  }, 300);
}


// ==========================================
// نجاح تحميل GoldHEN
// ==========================================

function hostOk() {

  showMessage(
    '✓ تم تحميل GoldHEN بنجاح',
    'الإصدار v2.4b19.3 — جهازك جاهز للاستخدام',
    '#00e676',
    true
  );

  logger.info('تم تحميل GoldHEN بنجاح');
}


// ==========================================
// فشل تحميل GoldHEN
// ==========================================

function hostFail() {

  showMessage(
    '✕ تعذّر تحميل GoldHEN',
    'يرجى إعادة تشغيل جهاز البلايستيشن والمحاولة مجدداً',
    '#ff5252',
    false
  );

  logger.error('فشل تحميل GoldHEN');
}


// ==========================================
// GoldHEN محمّل مسبقاً
// ==========================================

function hostAlready() {

  showMessage(
    '✓ GoldHEN يعمل بالفعل',
    'النظام محمّل مسبقاً ولا يحتاج إلى إعادة التفعيل',
    '#00e676',
    true
  );

  logger.info('GoldHEN محمّل مسبقاً');
}


// ==========================================
// مراقبة أخطاء JavaScript
// ==========================================

window.onerror = function (
  message,
  source,
  line,
  column,
  error
) {

  let msg = message;

  if (error && error.stack) {
    msg += '\n' + error.stack;
  } else {
    msg += '\n@' + source + ':' + line + ':' + column;
  }

  logger.error(msg);

  return true;
};


window.onunhandledrejection = function (event) {

  const err = event.reason;

  let msg = err && err.message
    ? err.message
    : String(err);

  if (err && err.stack) {
    msg += '\n' + err.stack;
  }

  logger.error(msg);
};


// ==========================================
// تحميل ملفات JavaScript
// ==========================================

function load_script(src) {

  return new Promise((resolve, reject) => {

    const script = document.createElement('script');

    script.src = src;

    script.onload = resolve;

    script.onerror = function () {
      reject(new Error('Failed to load script: ' + src));
    };

    document.head.appendChild(script);

  });
}


// ==========================================
// تحميل الملفات
// ==========================================

async function load_file(src) {

  const res = await fetch(src);

  if (!res.ok) {
    throw new Error('HTTP ' + res.status + ': ' + src);
  }

  const buf = await res.arrayBuffer();

  return new Uint8Array(buf);
}


// ==========================================
// تشغيل GoldHEN
// ==========================================

async function main() {

  try {

    await load_script('wobkot/misc.js');

    version.init();

    switch (version.console) {

      case 4:

        logger.info('تم اكتشاف جهاز PS4');

        await load_script('wobkot/ps4/impl.js');

        break;

      case 5:

        logger.info('تم اكتشاف جهاز PS5');

        await load_script('wobkot/ps5/impl.js');

        break;

      default:

        throw new Error(
          'Unsupported console ' + version.console
        );

    }

    await load_script('wobkot/userland.js');

    logger.info('بدء تهيئة Userland');

    await userland_main();

    await load_script('wobkot/kernel.js');

    logger.info('بدء تهيئة Kernel');

    await kernel_main();

  } catch (e) {

    logger.error(
      (e && e.message) || String(e)
    );

    hostFail();

  }

}


// ==========================================
// تهيئة النظام
// ==========================================

logger.init();
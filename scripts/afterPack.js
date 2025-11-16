// Remove most Chromium locale files to shrink Electron runtime size
// Keep only zh-CN and en-US

const fs = require('fs');
const path = require('path');

module.exports = async (context) => {
  try {
    const { appOutDir } = context;
    const localesDir = path.join(appOutDir, 'locales');
    if (!fs.existsSync(localesDir)) {
      return;
    }
    const keep = new Set(['en-US.pak', 'zh-CN.pak']);
    const files = fs.readdirSync(localesDir);
    for (const f of files) {
      if (!keep.has(f) && f.endsWith('.pak')) {
        try {
          fs.unlinkSync(path.join(localesDir, f));
        } catch (e) {
          // ignore individual deletion errors
        }
      }
    }
  } catch (e) {
    // best-effort trimming; do not fail the build
  }
};

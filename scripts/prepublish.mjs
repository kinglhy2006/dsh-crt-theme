import { copyFileSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

// 本地开发包名带 @local/ 前缀，发布前统一换成公开包名，打包后再恢复原文件。
const files = ['client.js', 'cordis.patch.yml'];
const backupSuffix = '.prepack.bak';

if (process.argv[2] === '--restore') {
  for (const file of files) {
    copyFileSync(file + backupSuffix, file);
    rmSync(file + backupSuffix, { force: true });
  }
} else {
  for (const file of files) {
    copyFileSync(file, file + backupSuffix);
    const source = readFileSync(file, 'utf8');
    writeFileSync(file, source.replaceAll('@local/dsh-crt-theme', 'dsh-crt-theme'));
  }
}

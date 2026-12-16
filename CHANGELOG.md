# 更新记录

## 1.1.1 — 2026-12-17

- 修复发布包里的模块名：发布时把 `@local/dsh-crt-theme` 统一替换为 `dsh-crt-theme`，避免安装后补丁与客户端名字对不上。
- `package.json` 补回 `repository`、`license`、`homepage`，让插件市场能把 npm 最新版重新认回本项目。
- 余额配置改为通用默认 `~/.dsh/deepseek-balance.json`，仍可用环境变量 `DSH_BALANCE_CONFIG` 覆盖，并兼容原来的本机 E 盘配置文件。
- 补回 MIT 许可证和本更新记录。

## 1.1.0 — 2026-11-18

- 输入框左侧新增「计划」按钮，点一下等于输入 `/plan`，用来切换计划模式。
- 新增全屏低透明度字符雨背景，不拦截点击，并遵循系统的减少动态效果设置。
- 客户端注入 `remote` 与 `remote.commands` 通道，通过宿主命令切换计划模式。
- 新增 GitHub Actions 的 npm 发布流程与本地测试（smoke、dashboard、preview、spend）。

## 1.0.0 — 2026-10-28

- 首个正式版：CRT 终端皮肤（磷光绿、扫描线、等宽字体），侧栏仪表盘与可选的 DeepSeek 余额显示。

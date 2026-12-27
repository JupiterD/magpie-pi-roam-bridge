<img src="https://raw.githubusercontent.com/JupiterD/magpie-pi-roam-bridge/HEAD/bridge.png" width="80" height="80" alt="Pixel suspension bridge">

# Bridge for Pi Roam

[![GitHub Release](https://img.shields.io/github/v/release/JupiterD/magpie-pi-roam-bridge)](https://github.com/JupiterD/magpie-pi-roam-bridge/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/JupiterD/magpie-pi-roam-bridge/blob/HEAD/LICENSE)

[English](README.md) · **简体中文**

在 [Magpie](https://github.com/yetone/magpie) 的 **Pi Roam Library** 中分配全局指令、Skills 和 MCP 服务。模型由内置的 **Pi Roam** 管理，Bridge 不读写 `models.json`。

## 安装与使用

1. 先启动一次 Pi Roam。在 Magpie 插件市场搜索 **Bridge for Pi Roam**，或从 GitHub 安装。

   ```sh
   # 改动 安装 Bridge for Pi Roam
   magpie plugin add github:JupiterD/magpie-pi-roam-bridge
   ```

2. 在 Magpie Library 中将资源分配给 **Pi Roam Library**。无需连接模型。手动点击这个条目的连接按钮只会在 `~/.config/pi/magpie-library.json` 写入 `enabled` 标记。
3. 需要管理模型时，在 Agents 中连接 **Pi Roam**。请使用已内置 Pi Roam 的 Magpie 版本（已在 0.1.7864 核对）。

**从旧版升级时**，Library 的目标 ID 已从 `pi-roam` 改为 `pi-roam-library`。请将原有资源重新分配给新目标，并检查内置 Pi Roam 的连接状态。旧文件仍在不代表同步已生效。

## 本机共享配置

- 全局指令只更新 `~/.config/pi/AGENTS.md` 中由 Magpie 管理的部分。
- Skills 写入 `~/.config/pi/skills/`，也可通过 `~/.agents/skills/` 与其他 Agent 共享。
- MCP 服务按 Claude Code 的 `mcpServers` 格式写入 `~/.config/pi/mcp.json`。使用 [MCP Better](https://github.com/JupiterD/pi-roam-mcp-better) 加载时，请先停用 Pi Roam 内置的 **MCP servers** 插件（`pi.mcp`）。

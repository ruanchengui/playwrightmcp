# Playwright MCP 服务（Docker）

本项目在 Docker 中部署 Playwright MCP 服务，默认使用 `chromium` 无头模式并监听 `8931` 端口。

## 快速开始

- 构建镜像：

```
docker build -t playwright-mcp .
```

- 启动容器（端口映射到宿主）：

```
docker run -d --name playwright-mcp -p 8931:8931 \
  -e MCP_PORT=8931 -e MCP_BROWSER=chromium -e MCP_HEADLESS=1 \
  playwright-mcp
```

或使用 Compose 一键启动：

```
docker compose up --build -d
```

查看日志：

```
docker logs -f playwright-mcp
```

停止并移除：

```
docker compose down
# 或
# docker rm -f playwright-mcp
```

## 本地运行（非 Docker）

宿主机需安装 Node.js ≥ 18 与浏览器依赖。可以直接使用：

```
npx @playwright/mcp@latest --port 8931 --browser chromium --headless
```

或使用脚本读取环境变量：

```
npm run start
# 可选环境变量：MCP_PORT、MCP_BROWSER、MCP_HEADLESS（1 表示无头，0 表示有头）
```

### 并发/多实例运行

如果需要在同一主机或容器同时运行多个 MCP，或者遇到如下错误：

```
Error: Browser is already in use for /ms-playwright/mcp-chromium, use --isolated to run multiple instances of the same browser
```

请开启隔离模式：

- 通过环境变量：`MCP_ISOLATED=1`
- 或在命令行添加参数：`--isolated`

示例（Linux）：

```bash
MCP_ISOLATED=1 MCP_PORT=18931 MCP_BROWSER=chromium MCP_HEADLESS=1 npm run start
```

示例（Windows PowerShell）：

```powershell
$env:MCP_ISOLATED=1; $env:MCP_PORT=18931; $env:MCP_BROWSER='chromium'; $env:MCP_HEADLESS=1; npm run start
```

## 环境变量

- `MCP_PORT`：MCP 服务端口，默认 `8931`
- `MCP_BROWSER`：浏览器类型，默认 `chromium`（也可用 `firefox`、`webkit`）
- `MCP_HEADLESS`：`1` 无头（默认），`0` 有头
- `MCP_ISOLATED`：`1` 启用隔离模式（允许同一浏览器多实例并行），默认关闭

## 镜像说明

Dockerfile 基于 `mcr.microsoft.com/playwright:<version>-jammy` 官方镜像，已预装浏览器与系统依赖，适合在容器中运行 Playwright。

如需更换 Playwright 版本，可修改 `Dockerfile` 中的镜像标签。

---

如需调整端口或浏览器，将 `docker-compose.yml` 的环境变量改为所需即可。欢迎继续扩展健康检查、日志收集等运维能力。
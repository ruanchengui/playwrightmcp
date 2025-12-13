# 基于 Playwright 官方镜像，内置 Chromium 等浏览器与依赖
FROM mcr.microsoft.com/playwright:v1.48.0-jammy

WORKDIR /app

# 预安装依赖（若有 lock 文件则优先使用）
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

# 拷贝项目文件
COPY . .

# 默认环境变量，可在运行时覆盖
ENV MCP_PORT=8931 \
    MCP_BROWSER=chromium \
    MCP_HEADLESS=1

# 暴露 MCP 端口
EXPOSE 8931

# 启动 MCP 服务
CMD ["npm", "run", "start"]
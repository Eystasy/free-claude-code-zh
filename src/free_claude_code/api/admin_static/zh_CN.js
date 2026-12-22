(() => {
"use strict";
// 完整匹配：英文|中文
const T = `Providers|服务商
Model Config|模型配置
Model Routing|模型路由
Messaging|消息机器人
Integrations|集成
Code sessions|代码会话
Server Control|服务控制台
Free Claude Code Admin|Free Claude Code 管理后台
Admin views|管理页面
Runtime|运行参数
Voice|语音
Web Tools|网络工具
Diagnostics|诊断
Smoke Tests|冒烟测试
Provider keys, local endpoints, and proxy settings.|服务商密钥、本地端点和代理设置。
Choose a model and effort together. Tier overrides can inherit the defaults.|同时选择模型和推理强度。各档位可继承默认设置。
Server API token, rate limits, timeouts, and process settings.|服务 API 令牌、速率限制、超时和进程设置。
Discord, Telegram, CLI workspace, and session settings.|Discord、Telegram、CLI 工作区和会话设置。
Voice note transcription settings.|语音消息转写设置。
Local Anthropic web_search and web_fetch behavior.|本地 web_search 与 web_fetch 的行为。
Logging and debugging flags.|日志与调试开关。
Optional live smoke-test model overrides.|可选：实时冒烟测试所用模型。
Default Model|默认模型
Default Effort|默认推理强度
Fable Override|Fable 档模型
Opus Override|Opus 档模型
Sonnet Override|Sonnet 档模型
Haiku Override|Haiku 档模型
Fable Effort|Fable 推理强度
Opus Effort|Opus 推理强度
Sonnet Effort|Sonnet 推理强度
Haiku Effort|Haiku 推理强度
Fallback Models|备用模型
Provider/model used when no tier-specific override applies.|没有单独指定档位模型时使用的“服务商/模型”。
Select None to use the Default Model for Fable requests.|选“无”则 Fable 请求使用默认模型。
Select None to use the Default Model for Opus requests.|选“无”则 Opus 请求使用默认模型。
Select None to use the Default Model for Sonnet requests.|选“无”则 Sonnet 请求使用默认模型。
Select None to use the Default Model for Haiku requests.|选“无”则 Haiku 请求使用默认模型。
Tried in order when the selected provider/model fails before output starts. Applies to every client. One request may reach multiple providers and consume usage at each. Native Anthropic Messages requests use only other Anthropic models as fallbacks.|所选模型在开始输出前失败时，按顺序尝试。对所有客户端生效。一个请求可能经过多个服务商，并分别消耗额度。原生 Anthropic Messages 请求只用其他 Anthropic 模型作备用。
Used by inherited routes and direct provider/model requests. From client preserves CLI effort. Native Anthropic primary requests use client thinking controls.|用于继承默认值的路由和直接指定模型的请求。“跟随客户端”保留 CLI 的设置。原生 Anthropic 请求使用客户端的思考控制。
None|无
Inherit|继承默认
Off|关闭
From client|跟随客户端
Low|低
Medium|中
High|高
X-High|超高
Max|最高
DEFAULT|默认
Default|默认
Custom|自定义
Require API Authentication|要求 API 认证
Require the retained API/CLI token on FCC API routes.|访问 FCC 接口时必须提供令牌。
API/CLI Auth Token|API/CLI 认证令牌
Retained non-empty token passed to every harness. Authentication can be disabled without clearing it.|传给所有客户端工具的令牌（不能为空）。关闭认证时无需清除。
Proxy Authentication|代理认证
Provider Rate Limit|服务商请求次数上限
Provider Rate Window|限速时间窗口
Provider Max Concurrency|服务商最大并发
Provider Max Attempts|服务商最大尝试次数
Total tries per model for one request, including the first. Retries, mid-stream continuations, and model discovery all count against it.|单个请求对每个模型的总尝试次数（含首次）。重试、中途续传和模型发现都计入。
HTTP Read Timeout|HTTP 读取超时
HTTP Write Timeout|HTTP 写入超时
HTTP Connect Timeout|HTTP 连接超时
Server Host|监听地址
127.0.0.1 accepts connections only from this computer. Use 0.0.0.0 to allow other devices, and require API authentication with your own token.|127.0.0.1 只接受本机连接。若要允许其他设备访问，请用 0.0.0.0，并开启 API 认证、设置自己的令牌。
Server Port|监听端口
Open Admin on Startup|启动时打开管理页
Open the Admin UI after the next fcc-server launch becomes healthy.|下次 fcc-server 启动就绪后打开管理页。
Messaging Platform|消息平台
Messaging Rate Limit|消息次数上限
Messaging Rate Window|消息限速窗口
Telegram Bot Token|Telegram 机器人令牌
Allowed Telegram User ID|允许的 Telegram 用户 ID
Telegram Proxy URL|Telegram 代理地址
Optional Telegram-only proxy, e.g. socks5://127.0.0.1:1080.|可选：仅供 Telegram 使用的代理，如 socks5://127.0.0.1:1080。
Discord Bot Token|Discord 机器人令牌
Allowed Discord Channels|允许的 Discord 频道
Allowed Directory|允许访问的目录
Max Tracked Messages Per Chat|每个聊天最多跟踪消息数
Voice Notes|语音消息
Whisper Device|Whisper 运行设备
Whisper Model|Whisper 模型
Web Server Tools|服务端网络工具
Let Claude Code use WebSearch through FCC and allow forced local web tools. Disable to prevent local web access.|允许 Claude Code 经 FCC 使用网页搜索和本地网络工具。关闭可禁止本地访问网络。
Allowed Web Fetch Schemes|网页抓取允许的协议
Allow Private Networks|允许访问内网
Log Level|日志级别
Debug Platform Edits|调试：平台消息编辑
Debug Subagent Stack|调试：子代理堆栈
Log Raw API Payloads|记录原始 API 内容
Log Raw SSE Events|记录原始 SSE 事件
Log API Error Tracebacks|记录 API 错误堆栈
Log Raw Messaging Content|记录原始消息内容
Log Raw CLI Diagnostics|记录原始 CLI 诊断信息
Log Messaging Error Details|记录消息错误详情
OAuth providers|OAuth 账号类服务商
Cloud providers|云端服务商
Local providers|本地服务商
Custom providers|自定义服务商
Connected|已连接
Not connected|未连接
Configured|已配置
Not configured|未配置
Checking account status|正在检查账号状态
Checking account status…|正在检查账号状态…
No custom providers yet.|还没有自定义服务商。
Add provider|添加服务商
Edit|编辑
Configure|配置
Refresh models|刷新模型
Refreshing|刷新中
Remove provider|删除服务商
Remove|移除
Undo removal|撤销移除
Test|测试
Checking...|检查中…
Checking models…|正在检查模型…
Checking API keys…|正在检查密钥…
Open sign-in|打开登录页
Copy code|复制代码
Cancel sign-in|取消登录
Finish signing in, then return to this page.|完成登录后回到本页。
Device code copied.|设备代码已复制。
Name|名称
Base URL|接口地址 (Base URL)
API keys|API 密钥
API key|API 密钥
API format|接口格式
Reasoning format|推理参数格式
Reasoning history format|推理历史格式
Model IDs|模型 ID
Include the API path, for example https://gateway.example/v1.|需包含接口路径，例如 https://gateway.example/v1。
Key 1 is used. Leave the list empty for endpoints that do not require a key.|使用第 1 个密钥。端点不需要密钥时留空。
Select the API exposed by your endpoint.|选择端点提供的接口类型。
How FCC sends reasoning controls. Provider default leaves computation to the upstream.|FCC 发送推理控制的方式。“服务商默认”表示由上游决定。
How previous reasoning is sent to a Chat Completions endpoint.|历史推理内容发送给 Chat Completions 端点的方式。
Optional, one upstream model ID per line. Leave empty to discover models automatically.|可选，每行一个上游模型 ID。留空则自动发现。
Provider default|服务商默认
Thinking on/off|思考开关
Native reasoning|原生推理
Token-budget thinking|按 Token 预算思考
Adaptive thinking|自适应思考
Add key|添加密钥
Enter API key|输入 API 密钥
No keys configured.|尚未配置密钥。
Configured - enter a new key to replace|已配置，输入新密钥可替换
Configured - enter a new value to replace|已配置，输入新值可替换
Enter a key or remove this row.|请输入密钥或删除此行。
Default authentication|默认认证
Add fallback|添加备用模型
New fallback model|新备用模型
Fallback reasoning effort|备用模型推理强度
Fallback API key|备用模型密钥
Enter a full provider/model fallback.|请输入完整的“服务商/模型”。
That model and API key are already in the fallback list.|该模型与密钥已在备用列表中。
Drag to reorder, or use the up and down arrow keys.|拖动排序，或用上下方向键。
No matching models. You can still enter a custom slug.|没有匹配的模型，仍可手动输入。
No discovered models. Refresh models or enter a custom slug.|尚未发现模型。请刷新或手动输入。
Show advanced|显示高级选项
Hide advanced|隐藏高级选项
No changes|无改动
Changes saved|改动已保存
Apply|应用
Applying…|应用中…
Applied|已应用
Save|保存
Saving…|保存中…
Cancel|取消
Close|关闭
Close provider settings|关闭服务商设置
Reconnect|重新连接
Reconnecting…|正在重连…
Open Admin|打开管理页
Retry|重试
Retry update|重试更新
Retry disconnect|重试断开
Loading…|加载中…
Loading admin config|正在加载配置
Connect|连接
Disconnect|断开
Completed|已完成
Complete onboarding|完成初始化
Files to modify|将修改的文件
Claude Code onboarding|Claude Code 初始化
Complete Claude Code's first-time setup for this user.|为当前用户完成 Claude Code 首次设置。
Mark Claude Code onboarding as completed for this user.|将当前用户的 Claude Code 初始化标记为已完成。
Claude onboarding completed.|Claude 初始化已完成。
Use FCC models in VS Code's built-in chat and agent mode.|在 VS Code 内置聊天和代理模式中使用 FCC 模型。
Claude Code in VS Code|VS Code 中的 Claude Code
Use FCC's models in the Claude Code extension for VS Code.|在 VS Code 的 Claude Code 扩展中使用 FCC 模型。
Codex in VS Code and App|VS Code 与桌面应用中的 Codex
Use FCC's models in the Codex VS Code extension and desktop app.|在 Codex 扩展和桌面应用中使用 FCC 模型。
Claude Code in JetBrains ACP|JetBrains ACP 中的 Claude Code
Use FCC's models in Claude Code through JetBrains ACP.|通过 JetBrains ACP 在 Claude Code 中使用 FCC 模型。
Claude Code in App|桌面应用中的 Claude Code
Use FCC's models in the Claude desktop app.|在 Claude 桌面应用中使用 FCC 模型。
Use FCC's models in the DeepSeek Harness desktop app.|在 DeepSeek Harness 桌面应用中使用 FCC 模型。
Add FCC models to VS Code Chat. Your selected models stay unchanged.|把 FCC 模型添加到 VS Code Chat，已选模型不变。
Will set FCC's URL and token, enable model discovery, skip VS Code login, and complete Claude onboarding.|将设置 FCC 地址和令牌、启用模型发现、跳过 VS Code 登录并完成 Claude 初始化。
Configure Codex to use FCC. Your selected model stays unchanged.|配置 Codex 使用 FCC，已选模型不变。
Route Claude Code in JetBrains through your FCC server.|让 JetBrains 中的 Claude Code 走你的 FCC 服务。
Set FCC as Claude Desktop's gateway. Fully quit Claude Desktop before connecting, then reopen it.|将 FCC 设为 Claude Desktop 网关。连接前请完全退出该应用，之后重新打开。
Install and open DSH Desktop once, then connect FCC as the default for new sessions.|先安装并打开一次 DSH Desktop，再连接 FCC 作为新会话默认值。
New code session|新建代码会话
Start your first code session.|开始第一个代码会话。
Work with Codex in a project folder.|在项目文件夹中使用 Codex。
Search titles and folders|搜索标题和文件夹
No matching sessions.|没有匹配的会话。
Loading sessions…|正在加载会话…
Load more sessions|加载更多会话
Load older messages|加载更早消息
Create session|创建会话
Delete session|删除会话
Delete session?|删除会话？
Delete|删除
Deleting…|删除中…
This deletes the conversation from FCC and Codex history. Your project files stay in place.|将从 FCC 和 Codex 历史中删除此对话，项目文件保留。
Folder|文件夹
Browse…|浏览…
Choose…|选择…
Enter path manually|手动输入路径
Choose an existing folder on the computer running FCC. You can also enter its path manually.|选择运行 FCC 的机器上的现有文件夹，也可手动输入路径。
Choose a model|选择模型
Choose a model for the selected provider.|为所选服务商选择模型。
Provider|服务商
Model|模型
Effort|推理强度
Mode|模式
Harness|工具
Ask|询问
Auto-review|自动审查
Full access|完全访问
Use config|使用配置文件
Send|发送
Stop|停止
Message|消息
Thinking|思考
Thinking…|思考中…
You|你
Submit|提交
Submit answers|提交回答
Your answer|你的回答
Decline|拒绝
Running|运行中
Connecting…|连接中…
No models available.|没有可用模型。
No matching models.|没有匹配的模型。`;
const exact = new Map(T.split("\n").map((l) => l.split("|")));
// 较长的服务商说明：按开头匹配
const P = `Anthropic API access|Anthropic API，单独按量计费。
API key for the OpenAI Platform|OpenAI Platform 的 API 密钥，与 ChatGPT 登录分开。
Optional network proxy|可选网络代理，不用请留空。
API key for the Azure|Azure OpenAI 资源的 API 密钥。
Resource-specific OpenAI|资源专属的 OpenAI v1 接口地址，如 https://资源名.openai.azure.com/openai/v1/。
Used by NVIDIA NIM|用于 NVIDIA NIM 对话及可选的语音转写。
Mistral La Plateforme|Mistral 平台 (api.mistral.ai)，Experiment 免费套餐有速率限制。
Mistral Codestral|Codestral 端点 (codestral.mistral.ai)，与 Mistral 平台的密钥不同。
OpenCode Zen|OpenCode Zen 与 Go 订阅网关共用一个密钥，在 opencode.ai/auth 获取。
Google AI Studio Gemini|Google AI Studio 的 Gemini 密钥。免费层按模型限速；英国、瑞士、欧洲经济区和欧盟以外，数据可能用于改进产品。
Shared Z.ai key|Z.ai 密钥，Coding Plan (zai/) 与通用 API (zai_api/) 共用，由模型前缀决定扣费方式。
Cloudflare API token|Cloudflare AI 的 API 令牌，需配合账户 ID 使用。
Cloudflare account ID|Cloudflare 账户 ID。
Google Cloud project|Vertex AI 使用的 Google Cloud 项目，通过应用默认凭据认证。
Use global for|填 global 或区域名（如 us-central1）。
Optional for workspace|工作区级密钥可不填；多工作区密钥必填。
GroqCloud|GroqCloud 的 API 密钥，在 console.groq.com/keys 获取。
Hugging Face token|有 Inference Providers 权限的 Hugging Face 令牌。`;
const prefix = P.split("\n").map((l) => l.split("|"));
const E = { "Provider": "服务商", "Model": "模型" };
const patterns = [
  [/^(\d+) models? available$/, "$1 个可用模型"],
  [/^(\d+) models? available; could not refresh (.+)$/, "$1 个可用模型；以下刷新失败：$2"],
  [/^(\d+) unsaved changes?$/, "$1 项改动未保存"],
  [/^Fallback model (\d+)$/, "备用模型 $1"],
  [/^Reasoning effort for (.+)$/, "$1 的推理强度"],
  [/^API key for (.+)$/, "$1 的密钥"],
  [/^Move Key (\d+)$/, "移动密钥 $1"], [/^Remove Key (\d+)$/, "移除密钥 $1"],
  [/^Key (\d+) \(unavailable\)$/, "密钥 $1（不可用）"], [/^Key (\d+)$/, "密钥 $1"],
  [/^Duplicates Key (\d+)\.$/, "与密钥 $1 重复。"],
  [/^Move (.+\/.+)$/, "移动 $1"], [/^Remove (.+\/.+)$/, "移除 $1"],
  [/^Show (.+) options$/, "显示$1选项"],
  [/^(.+) model and effort$/, "$1 的模型与强度"],
  [/^Shared with (.+)\.$/, "与 $1 共用。"],
  [/^Connect your (.+) account to discover models\.$/, "连接你的 $1 账号以获取模型。"],
  [/^Enter code (\S+) at (\S+)$/, "在 $2 输入代码 $1"],
  [/^Server Control · (.+)$/, "服务控制台 · $1"],
  [/^Could not refresh models: (.+)$/, "刷新模型失败：$1"],
  [/^Could not apply settings: (.+)$/, "应用设置失败：$1"],
  [/^Could not reload settings: (.+)$/, "重新加载设置失败：$1"],
  [/^Unavailable: (.+)$/, "不可用：$1"],
  [/^Applied\. Restart fcc-server to use: (.+)$/, "已应用。重启 fcc-server 后生效：$1"],
];
function tr(s) {
  const k = s.replace(/\s+/g, " ").trim();
  if (!k) return s;
  let out = exact.get(k);
  if (out === undefined) out = prefix.find(([p]) => k.startsWith(p))?.[1];
  if (out === undefined) {
    const hit = patterns.find(([re]) => re.test(k));
    if (hit) out = k.replace(hit[0], hit[1]);
  }
  return out === undefined ? s : s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
}
// 对话内容、代码、文件路径不翻译
const SKIP = "script,style,textarea,code,pre,.session-markdown,.session-message-plain,.session-title,.code-item-detail";
const ATTRS = ["placeholder", "title", "aria-label"];
function walk(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!node.parentElement || node.parentElement.closest(SKIP)) return;
    const v = tr(node.nodeValue);
    if (v !== node.nodeValue) node.nodeValue = v;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  for (const a of ATTRS) {
    const old = node.getAttribute(a);
    if (old) { const v = tr(old); if (v !== old) node.setAttribute(a, v); }
  }
  if (node.matches(SKIP)) return;
  node.childNodes.forEach(walk);
}
document.documentElement.lang = "zh-CN";
walk(document.documentElement);
new MutationObserver((list) => {
  for (const m of list) {
    if (m.type === "childList") m.addedNodes.forEach(walk);
    else walk(m.target);
  }
}).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();

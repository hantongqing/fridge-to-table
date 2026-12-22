import{_ as s,o as n,c as e,a5 as p}from"./chunks/framework.pyKVaCNN.js";const u=JSON.parse('{"title":"推广文案模板","description":"","frontmatter":{},"headers":[],"relativePath":"docs/promotion-templates.md","filePath":"docs/promotion-templates.md","lastUpdated":1796808335000}'),i={name:"docs/promotion-templates.md"};function t(l,a,o,c,r,d){return n(),e("div",null,[...a[0]||(a[0]=[p(`<h1 id="推广文案模板" tabindex="-1">推广文案模板 <a class="header-anchor" href="#推广文案模板" aria-label="Permalink to &quot;推广文案模板&quot;">​</a></h1><blockquote><p>发各种平台时直接复制改两笔即可。都写好了钩子和链接，别改动「一句是什么」那行。</p></blockquote><h2 id="简短版-评论区-群聊-即刻" tabindex="-1">简短版（评论区 / 群聊 / 即刻） <a class="header-anchor" href="#简短版-评论区-群聊-即刻" aria-label="Permalink to &quot;简短版（评论区 / 群聊 / 即刻）&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>做了个「打开就能做饭」的站：709 道家常菜，问一句「今天吃什么」直接出菜谱；</span></span>
<span class="line"><span>开冰箱勾手头食材能反查出菜；做菜时还有多计时器和打印模式。</span></span>
<span class="line"><span>PWA 能装手机，AI 党还可以接 MCP 让 Cursor/Claude 帮你选菜。</span></span>
<span class="line"><span>https://cook.alexander.xin</span></span></code></pre></div><h2 id="掘金-v2ex-版-技术向-建议配三张截图" tabindex="-1">掘金 / V2EX 版（技术向，建议配三张截图） <a class="header-anchor" href="#掘金-v2ex-版-技术向-建议配三张截图" aria-label="Permalink to &quot;掘金 / V2EX 版（技术向，建议配三张截图）&quot;">​</a></h2><p>标题选项：</p><ul><li>《把两个 10 万 star 的菜谱项目合并成一个 AI 就绪的厨房站》</li><li>《给 Cursor 装了个菜谱 MCP：今天吃什么让 AI 替我想》</li></ul><p>正文骨架：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>背景：HowToCook（10w+ star）按食材组织，CookLikeHOC（老乡鸡溯源）按做法组织，</span></span>
<span class="line"><span>两边都好，但查一道菜要开两个站。于是合并成一个静态站，再补上现代 Web 该有的东西。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>做了什么：</span></span>
<span class="line"><span>1. 双源合一：按做法逛 / 按食材逛 / 4K 图片版三条入口，每日 CI 自动同步上游</span></span>
<span class="line"><span>2. 厨助手：检索优先的厨房 AI——问「冰箱里有鸡蛋番茄能做什么」直接出可点的菜谱链接</span></span>
<span class="line"><span>3. MCP Server：任何 MCP 客户端（Cursor/Claude Desktop/Copilot）可查菜、读正文、按食材反查</span></span>
<span class="line"><span>4. 工程细节：VitePress + PWA + Service Worker 缓存治理、每日构建、Docker 一行自托管</span></span>
<span class="line"><span></span></span>
<span class="line"><span>踩的坑（可展开小节）：</span></span>
<span class="line"><span>- 索引里 192 个链接是坏的：目录菜「文件夹名=菜名」被折叠成 4 段路径，实际 301→404</span></span>
<span class="line"><span>- /ask 免鉴权端点的限流被伪造 X-Forwarded-For 绕过（直通付费 LLM）</span></span>
<span class="line"><span>- 744MB dist 的 IO 削减：763 个 markdown 镜像按 mtime 跳过，generate 全量 → 1.1s</span></span>
<span class="line"><span></span></span>
<span class="line"><span>开源：https://github.com/AlexanderJ-Carter/MyCook</span></span>
<span class="line"><span>在线：https://cook.alexander.xin</span></span></code></pre></div><h2 id="小红书-朋友圈版-终端用户向-配截图" tabindex="-1">小红书 / 朋友圈版（终端用户向，配截图） <a class="header-anchor" href="#小红书-朋友圈版-终端用户向-配截图" aria-label="Permalink to &quot;小红书 / 朋友圈版（终端用户向，配截图）&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>今晚吃什么？打开这个网站问一句就行 🍳</span></span>
<span class="line"><span></span></span>
<span class="line"><span>709 道家常菜，手贱党福音：</span></span>
<span class="line"><span>✅ 开冰箱模式：勾选你有的食材，告诉你可以做什么菜</span></span>
<span class="line"><span>✅ 做菜模式：计时器、打印模式（贴冰箱上照着做）</span></span>
<span class="line"><span>✅ 手机能装成 App（PWA），做饭时不弹广告</span></span>
<span class="line"><span></span></span>
<span class="line"><span>搜索：MyCook 老乡鸡菜谱</span></span></code></pre></div><h2 id="mcp-相关社区版-mcp-官方-discussions-reddit-r-mcp-等" tabindex="-1">MCP 相关社区版（MCP 官方 Discussions / Reddit r/mcp 等） <a class="header-anchor" href="#mcp-相关社区版-mcp-官方-discussions-reddit-r-mcp-等" aria-label="Permalink to &quot;MCP 相关社区版（MCP 官方 Discussions / Reddit r/mcp 等）&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>I built an MCP server that gives AI agents a Chinese home-cooking knowledge</span></span>
<span class="line"><span>base: 709 recipes searchable by keyword, full Markdown bodies, fridge</span></span>
<span class="line"><span>matching (&quot;what can I make with eggs and tomatoes&quot;), and kitchen tips.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Remote: https://cook-mcp.alexander.xin/mcp (Bearer)</span></span>
<span class="line"><span>Local: git clone + npm run mcp (stdio, no auth)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>It&#39;s the backend of MyCook, an open-source recipe site that merges HowToCook</span></span>
<span class="line"><span>(100k+ stars) and CookLikeHOC. Try asking Cursor &quot;what should I eat today&quot;.</span></span></code></pre></div><h2 id="提交到聚合目录时的一句话" tabindex="-1">提交到聚合目录时的一句话 <a class="header-anchor" href="#提交到聚合目录时的一句话" aria-label="Permalink to &quot;提交到聚合目录时的一句话&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>MyCook — kitchen toolbox for AI agents: 709 Chinese home recipes with search,</span></span>
<span class="line"><span>full Markdown bodies, and fridge matching.</span></span></code></pre></div>`,15)])])}const m=s(i,[["render",t]]);export{u as __pageData,m as default};

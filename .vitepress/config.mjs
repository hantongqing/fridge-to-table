import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateNavAndSidebar } from './navSidebar.mjs';
import { agentReadyPlugin } from './agentReady.mjs';
import {
    buildRecipeSchema,
    extractRecipeExtras,
    pageUrlFromRelativePath,
    recipeCategoryFromSegments,
    recipePageMeta,
} from './recipeJsonLd.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.resolve(__dirname, '../public');
const base = process.env.VITEPRESS_BASE || '/';
const staticDemo = process.env.MYCOOK_STATIC_DEMO === '1';
const repository = 'https://github.com/hantongqing/fridge-to-table';
const originalSite = 'https://cook.alexander.xin';
const demoSite = 'https://hantongqing.github.io/fridge-to-table';
const siteUrl = staticDemo ? demoSite : originalSite;
const description = staticDemo
    ? '勾选冰箱里的食材，查找家常菜谱，规划一周菜单并使用烹饪计时器。'
    : '老乡鸡风格菜谱 + 程序员做饭指南，在家做饭一站搞定';

const { nav, sidebar } = generateNavAndSidebar(process.cwd());

function moreNav(lang) {
    const en = lang === 'en';
    return {
        text: en ? 'More' : '更多',
        items: [
            {
                text: en ? 'alexander.xin' : '站群',
                items: [
                    {
                        text: en ? 'Folio (main)' : 'Folio 主站',
                        link: 'https://alexander.xin',
                    },
                    {
                        text: 'IT-Tools',
                        link: 'https://tools.alexander.xin',
                    },
                    {
                        text: 'Gitea',
                        link: 'https://git.alexander.xin',
                    },
                    {
                        text: en ? 'MCP endpoint' : 'MCP 服务',
                        link: 'https://cook-mcp.alexander.xin',
                    },
                ],
            },
            {
                text: en ? 'Upstream' : '源项目',
                items: [
                    {
                        text: 'CookLikeHOC',
                        link: 'https://github.com/Gar-b-age/CookLikeHOC',
                    },
                    {
                        text: 'HowToCook',
                        link: 'https://github.com/Anduin2017/HowToCook',
                    },
                ],
            },
            {
                text: en ? 'HowToCook Images' : 'HowToCook 图片版',
                link: 'https://mycook.alexander.xin/howtocook-images/',
            },
            {
                text: en ? 'Source repo' : '本站仓库',
                link: repository,
            },
            {
                text: en ? 'Author' : '作者主页',
                link: 'https://alexander.xin',
            },
        ],
    };
}


/** 构建期写入 Recipe JSON-LD（正文图 / 步骤 / 营养优先），供无 JS 爬虫读取。 */
function recipeJsonLdHead(pageData, content = '') {
    const meta = recipePageMeta(pageData.relativePath);
    if (!meta) return [];

    const rawTitle = String(
        pageData.title || meta.segments[meta.segments.length - 1] || '菜谱',
    );
    const name = rawTitle.replace(/的做法$/, '');
    const pageUrl = pageUrlFromRelativePath(pageData.relativePath, siteUrl);
    const extras = extractRecipeExtras(content, pageUrl);
    const schema = buildRecipeSchema({
        name,
        source: meta.source,
        category: recipeCategoryFromSegments(meta.segments, meta.isCooklike),
        pageUrl,
        extras,
    });

    return [
        [
            'script',
            { type: 'application/ld+json', 'data-mycook-recipe-schema': '1' },
            JSON.stringify(schema),
        ],
    ];
}

const HOME_JSON_PRELOADS = [
    'stats.json',
    'tips-index.json',
    'recent.json',
    'recipes-index.json',
];

function homeDataPreloads(pageData) {
    const rel = String(pageData.relativePath || '').replace(/\\/g, '/');
    if (rel !== 'index.md' && rel !== 'en/index.md') return [];
    return HOME_JSON_PRELOADS.map((file) => [
        'link',
        { rel: 'preload', href: `${base}${file}`, as: 'fetch', crossorigin: 'anonymous' },
    ]);
}

function transformPageHead(pageData, content = '') {
    return [...recipeJsonLdHead(pageData, content), ...homeDataPreloads(pageData)];
}

function rewriteHowToCookImages(req) {
    const url = req.url?.split('?')[0] || '';
    if (url === '/howtocook-images/' || url === '/howtocook-images') {
        req.url = '/howtocook-images/index.html';
    } else if (url.startsWith('/howtocook-images/') && !url.includes('.')) {
        req.url = '/howtocook-images/index.html';
    }
}

export default defineConfig({
    lang: 'zh-CN',
    title: 'MyCook',
    description,
    lastUpdated: true,
    cleanUrls: true,
    base,
    ignoreDeadLinks: true,
    transformPageData(pageData) {
        if (!staticDemo || pageData.frontmatter.layout !== 'home') return;
        const en = pageData.relativePath === 'en/index.md';
        pageData.frontmatter.hero.tagline = en
            ? 'Find recipes for what you have and plan your meals for the week.'
            : '勾选冰箱里的食材找菜谱，再安排一周菜单。';
        pageData.frontmatter.hero.actions = [
            { theme: 'brand', text: en ? 'Open the fridge' : '开冰箱', link: '#kitchen-play' },
            { theme: 'alt', text: en ? 'Plan the week' : '安排一周菜单', link: '#meal-planner' },
        ];
    },
    transformHead({ pageData, content }) {
        return transformPageHead(pageData, content);
    },
    buildEnd({ outDir }) {
        if (!staticDemo) return;
        for (const file of ['CNAME', '_headers', 'sync-info.json']) {
            fs.rmSync(path.join(outDir, file), { force: true });
        }
        fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
        fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nSitemap: ${siteUrl}/sitemap.xml\n`);
    },
    srcExclude: [
        'README.md',
        'AGENTS.md',
        'CLAUDE.md',
        'CHANGELOG.md',
        'CONTRIBUTING.md',
        'SECURITY.md',
        'demo.md',
        'cooklikehoc/README.md',
        'howtocook/*.md',
        'upstream/**',
        '**/public/**',
        'public/**/*.md',
    ],

    // 注意：不设 label，避免 VitePress 内置语言下拉把菜谱页映射到不存在的 /en/ 路径（404）。
    // 语言切换由主题内的 LangSwitch 组件按 localeRoutes 显式映射处理。
    locales: {
        root: { lang: 'zh-CN' },
        en: {
            lang: 'en-US',
            description:
                staticDemo
                    ? 'Find recipes for what you have, plan meals and set cooking timers.'
                    : 'CookLikeHOC-style recipes + HowToCook guide — home cooking in one place',
            themeConfig: {
                nav: [
                    { text: 'Home', link: '/en/' },
                    ...nav,
                    moreNav('en'),
                    { text: 'Help', link: '/en/help' },
                    { text: 'MCP', link: staticDemo ? `${originalSite}/en/mcp-guide` : '/en/mcp-guide' },
                    { text: 'Setup', link: staticDemo ? `${originalSite}/en/mcp-setup` : '/en/mcp-setup' },
                    { text: 'Agent', link: staticDemo ? `${originalSite}/en/ai-agents` : '/en/ai-agents' },
                    { text: 'About', link: '/en/about' },
                ],
                notFound: {
                    code: '404',
                    title: 'Page not found',
                    quote: 'This link may be wrong, or the recipe is not synced yet.',
                    linkLabel: 'Back home',
                    linkText: 'Back home',
                },
                returnToTopLabel: 'Return to top',
                sidebarMenuLabel: 'Menu',
                skipToContentLabel: 'Skip to content',
                darkModeSwitchLabel: 'Appearance',
                lightModeSwitchTitle: 'Switch to light theme',
                darkModeSwitchTitle: 'Switch to dark theme',
                outline: { level: [2, 3], label: 'On this page' },
                docFooter: { prev: 'Previous', next: 'Next' },
                lastUpdated: {
                    text: 'Last updated',
                    formatOptions: { dateStyle: 'short', timeStyle: 'short' },
                },
                editLink: {
                    pattern:
                        'https://github.com/AlexanderJ-Carter/MyCook/edit/main/:path',
                    text: 'Edit this page on GitHub',
                },
                footer: {
                    message:
                        'Recipes from CookLikeHOC & HowToCook · Part of <a href="https://alexander.xin" rel="noopener">alexander.xin</a> (<a href="https://alexander.xin" rel="noopener">Folio</a>)',
                    copyright: `Copyright © ${new Date().getFullYear()} MyCook · Eat well, live well`,
                },
                search: {
                    provider: 'local',
                    options: {
                        translations: {
                            button: {
                                buttonText: 'Search recipes',
                                buttonAriaLabel: 'Search recipes',
                            },
                            modal: {
                                noResultsText: 'No results found',
                                resetButtonTitle: 'Clear search',
                                footer: {
                                    selectText: 'Select',
                                    navigateText: 'Navigate',
                                    closeText: 'Close',
                                },
                            },
                        },
                    },
                },
            },
        },
    },

    head: [
        // DNS 预连接优化
        ['link', { rel: 'dns-prefetch', href: 'https://fonts.loli.net' }],
        ['link', { rel: 'preconnect', href: 'https://fonts.loli.net', crossorigin: '' }],
        [
            'link',
            {
                rel: 'stylesheet',
                href: 'https://fonts.loli.net/css2?family=Noto+Sans+SC:wght@400;500;600&display=swap',
            },
        ],
        // LCP 预加载优化
        ['link', { rel: 'preload', href: `${base}logo.svg`, as: 'image' }],
        // 主题色
        ['meta', { name: 'theme-color', content: '#b83a28', media: '(prefers-color-scheme: light)' }],
        ['meta', { name: 'theme-color', content: '#1e1c19', media: '(prefers-color-scheme: dark)' }],
        // 移动端优化
        ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:locale', content: 'zh_CN' }],
        ['meta', { property: 'og:title', content: 'MyCook · 打开就能做饭' }],
        ['meta', { property: 'og:description', content: description }],
        ['meta', { property: 'og:site_name', content: 'MyCook' }],
        ['meta', { property: 'og:url', content: `${siteUrl}/` }],
        // 品牌分享卡（1280×640）；banner.png 是上游内容引用，不用于社交分享
        ['meta', { property: 'og:image', content: `${siteUrl}/og-card.png` }],
        ['meta', { property: 'og:image:width', content: '1280' }],
        ['meta', { property: 'og:image:height', content: '640' }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        ['meta', { name: 'twitter:title', content: 'MyCook · 打开就能做饭' }],
        ['meta', { name: 'twitter:description', content: description }],
        ['meta', { name: 'twitter:image', content: `${siteUrl}/og-card.png` }],
        ['link', { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/en/` }],
        ['link', { rel: 'alternate', hreflang: 'zh-CN', href: `${siteUrl}/` }],
        ...(!staticDemo ? [['link', { rel: 'canonical', href: `${siteUrl}/` }]] : []),
        ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
        // PWA manifest
        ['link', { rel: 'manifest', href: `${base}manifest.json` }],
        ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
        ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
        ['meta', { name: 'apple-mobile-web-app-title', content: 'MyCook' }],
        ['link', { rel: 'apple-touch-icon', href: `${base}logo.svg` }],
    ],

    themeConfig: {
        staticDemo,
        siteUrl,
        logo: '/logo.svg',
        siteTitle: 'MyCook',

        nav: [
            { text: '首页', link: '/' },
            ...nav,
            moreNav('zh'),
            { text: '帮助', link: '/help' },
            { text: 'MCP', link: staticDemo ? `${originalSite}/mcp-guide` : '/mcp-guide' },
            { text: '一键接入', link: staticDemo ? `${originalSite}/mcp-setup` : '/mcp-setup' },
            { text: 'Agent', link: staticDemo ? `${originalSite}/ai-agents` : '/ai-agents' },
            { text: '关于', link: '/about' },
        ],

        notFound: {
            code: '404',
            title: '找不到这个页面',
            quote: '地址可能写错了，或这道菜还没同步上来。回首页继续找菜就好。',
            linkLabel: '回首页',
            linkText: '回首页',
        },

        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        skipToContentLabel: '跳到正文',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',

        sidebar,

        search: {
            provider: 'local',
            options: {
                translations: {
                    button: {
                        buttonText: '搜索菜谱 Search…',
                        buttonAriaLabel: '搜索菜谱 Search recipes',
                    },
                    modal: {
                        noResultsText: '没有找到结果',
                        resetButtonTitle: '清除搜索条件',
                        footer: {
                            selectText: '选择',
                            navigateText: '切换',
                            closeText: '关闭',
                        },
                    },
                },
            },
        },

        outline: {
            level: [2, 3],
            label: '目录',
        },

        docFooter: {
            prev: '上一道菜',
            next: '下一道菜',
        },

        lastUpdated: {
            text: '更新于',
            formatOptions: {
                dateStyle: 'short',
                timeStyle: 'short',
            },
        },

        editLink: {
            pattern:
                'https://github.com/AlexanderJ-Carter/MyCook/edit/main/:path',
            text: '在 GitHub 上编辑此页',
        },

        footer: {
            message:
                '菜谱来自 CookLikeHOC 与 HowToCook · <a href="https://alexander.xin" rel="noopener">alexander.xin</a> 站群 · <a href="https://alexander.xin" rel="noopener">Folio 主站</a>',
            copyright: `Copyright © ${new Date().getFullYear()} MyCook · 好好吃饭，好好生活`,
        },

        socialLinks: [
            {
                icon: 'github',
                link: repository,
            },
        ],
    },

    // Cloudflare Rocket Loader 会把 type="module" 改写成哈希前缀，导致 VitePress 无法水合。
    // data-cfasync="false" 让 Rocket Loader 跳过这些脚本（橙色云域名必需）。
    // VitePress 的 404.html 默认 #app 为空，脚本失败时用户只见空白——注入静态兜底。
    transformHtml(code, _id, ctx) {
        let html = code.replace(
            /<script(?![^>]*\bdata-cfasync=)/gi,
            '<script data-cfasync="false"',
        );
        const is404 =
            ctx?.pageData?.relativePath === '404.md' ||
            ctx?.pageData?.relativePath === 'en/404.md';
        if (is404 && html.includes('<div id="app"></div>')) {
            const en = ctx.pageData.relativePath.startsWith('en/');
            const methodLink = staticDemo
                ? '<a href="https://github.com/Gar-b-age/CookLikeHOC">CookLikeHOC 源项目</a>'
                : '<a href="/cooklikehoc/炒菜/README">按做法找</a>';
            const fallback = en
                ? `<div class="not-found" data-ssr-fallback="1"><p class="not-found-kicker">MyCook</p><h1 class="not-found-title">Page not found</h1><p class="not-found-desc">This link may be wrong or the recipe is not synced yet.</p><div class="not-found-actions"><a class="primary" href="/en/">Home</a><a href="/en/help">Help</a></div></div>`
                : `<div class="not-found" data-ssr-fallback="1"><p class="not-found-kicker">MyCook</p><h1 class="not-found-title">找不到这个页面</h1><p class="not-found-desc">地址可能写错了，或这道菜还没同步上来。从下面入口继续即可。</p><div class="not-found-suggestions"><a href="/">首页</a>${methodLink}<a href="/mcp-guide">MCP 指南</a><a href="/help">帮助</a></div><div class="not-found-actions"><a class="primary" href="/">回首页</a></div></div>`;
            const siteFallback = fallback.replace(/href="\/(?!\/)/g, `href="${base}`);
            html = html.replace(
                '<div id="app"></div>',
                `<div id="app">${siteFallback}</div>`,
            );
        }
        return html;
    },

    vite: {
        server: {
            host: true,
        },
        plugins: [
            agentReadyPlugin(publicRoot),
            {
                name: 'serve-spa-subpath',
                configureServer(server) {
                    server.middlewares.use((req, res, next) => {
                        rewriteHowToCookImages(req);
                        next();
                    });
                },
                configurePreviewServer(server) {
                    server.middlewares.use((req, res, next) => {
                        rewriteHowToCookImages(req);
                        next();
                    });
                },
            },
        ],
        assetsInclude: [
            '**/*.jpg',
            '**/*.jpeg',
            '**/*.JPG',
            '**/*.png',
            '**/*.gif',
            '**/*.webp',
            '**/*.svg',
        ],
        build: {
            target: 'es2022',
            // 性能优化：代码分割
            chunkSizeWarningLimit: 1000,
            cssMinify: true,
            minify: 'esbuild',
            // 启用 CSS 代码分割
            cssCodeSplit: true,
        },
    },
});

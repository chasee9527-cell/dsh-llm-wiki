// 由 scripts/build.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: "dsh-llm-wiki",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
    (function (module, exports, require) {
      var __create = Object.create;
      var __defProp = Object.defineProperty;
      var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
      var __getOwnPropNames = Object.getOwnPropertyNames;
      var __getProtoOf = Object.getPrototypeOf;
      var __hasOwnProp = Object.prototype.hasOwnProperty;
      var __export = (target, all) => {
        for (var name in all)
          __defProp(target, name, { get: all[name], enumerable: true });
      };
      var __copyProps = (to, from, except, desc) => {
        if (from && typeof from === "object" || typeof from === "function") {
          for (let key of __getOwnPropNames(from))
            if (!__hasOwnProp.call(to, key) && key !== except)
              __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
        }
        return to;
      };
      var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
        // If the importer is in node compatibility mode or this is not an ESM
        // file that has been converted to a CommonJS file using a Babel-
        // compatible transform (i.e. "__esModule" has not been set), then set
        // "default" to the CommonJS "module.exports" for node compatibility.
        isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
        mod
      ));
      var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

      // src/entry.tsx
      var entry_exports = {};
      __export(entry_exports, {
        apply: () => apply,
        inject: () => inject
      });
      module.exports = __toCommonJS(entry_exports);

      // src/react-shim.ts
      var React = __toESM(require("react"), 1);

      // locale/en.json
      var en_default = {
        meta: {
          title: "LLM Wiki Space",
          description: "Local Markdown knowledge learning portal with AI signal radar, Ebbinghaus recall feed, and bi-directional wiki reader."
        },
        "panel.title": "LLM Wiki",
        "tab.vault": "Library",
        "tab.dashboard": "Home",
        "state.loading": "Loading…",
        "state.retry": "Retry",
        "state.refresh": "Refresh",
        "state.empty": "Nothing here",
        "vault.sections": "Vault directories",
        "vault.search": "Search title / tag / author",
        "vault.searchAll": "Search vault",
        "vault.filterPlatform": "Filter by platform",
        "vault.filterStatus": "Filter by digestion status",
        "vault.unlabeled": "Unlabeled",
        "vault.pickDoc": "Pick a document on the left to start reading",
        "vault.askDoc": "Ask about this note",
        "vault.backlinks": "Backlinks",
        "vault.source": "Source",
        "vault.path": "Path",
        "vault.emptyBody": "This document has no body yet.",
        "vault.prev": "Previous",
        "vault.next": "Next",
        "digest.label": "Digestion",
        "digest.ingested": "To digest",
        "digest.linked": "Linked",
        "digest.practiced": "Practiced",
        "digest.filterAll": "All",
        "digest.advance": "Advance status",
        "dashboard.kpiActive": "Active notes",
        "dashboard.kpiActiveSub": "Excludes archive",
        "dashboard.kpiInbox": "Inbox pending",
        "dashboard.kpiInboxSub": "Unfiled notes in inbox",
        "dashboard.kpiCollected": "Collected",
        "dashboard.kpiCollectedSub": "Sources with platform or URL",
        "dashboard.kpiRate": "Digestion rate",
        "dashboard.kpiRateSub": "Linked + practiced share",
        "dashboard.platforms": "Sources",
        "dashboard.authors": "Top authors",
        "dashboard.sections": "Vault map",
        "dashboard.heatmap": "Activity",
        "dashboard.flow": "Knowledge stream",
        "dashboard.viewBoard": "Board",
        "dashboard.viewGrid": "Cards",
        "dashboard.viewList": "List",
        "dashboard.read": "Read",
        "dashboard.quiz": "Quiz me",
        "dashboard.quizPrompt": "Based on this note's core thesis and boundaries, ask me one challenging practical Feynman follow-up question.",
        "dashboard.loading": "Loading home…",
        "dashboard.clearFilters": "Clear filters",
        "home.stripDepth": "Deep reading",
        "home.stripMemory": "Memory curve",
        "home.stripRadar": "Signal Radar",
        "home.stripVault": "Vault overview",
        "home.analyticsOpen": "Hide analytics",
        "home.analyticsClosed": "Analytics",
        "memory.all": "All",
        "memory.anchored": "Anchored",
        "memory.fresh": "Fresh",
        "memory.fading": "Fading",
        "memory.dormant": "Dormant",
        "memory.unread": "Unread",
        "radar.title": "AI Signal Radar",
        "radar.patrolNow": "Patrol now",
        "radar.patrolling": "Scanning…",
        "radar.manageSources": "Sources",
        "radar.backToQueue": "Queue",
        "radar.ingest": "Save to vault",
        "radar.later": "Later",
        "radar.dismiss": "Dismiss",
        "radar.relations": "Connected to your vault",
        "radar.emptyTitle": "Radar queue is clear",
        "radar.emptyHint": "Filters news noise; keeps reusable engineering guides, research, and methodology.",
        "radar.relCorroborates": "Corroborates",
        "radar.relExtends": "Extends",
        "radar.relContrasts": "Contrasts",
        "radar.relNovel": "New angle",
        "matrix.eyebrow": "Live Tag Matrix",
        "matrix.hint": "Hover to decode · Click any tag to search",
        "feed.title": "Radar & Deep Reads",
        "feed.subtitle": "Calm recall on Ebbinghaus curve with high-signal curation radar",
        "feed.channelRadar": "Radar",
        "feed.channelFading": "Recall",
        "feed.channelUnread": "New reads",
        "feed.channelAll": "Mix",
        "feed.channelStale": "New reads",
        "feed.channelInsight": "Recall",
        "feed.next": "Next",
        "feed.prev": "Prev",
        "feed.shuffle": "Shuffle",
        "feed.markLinked": "Mark linked",
        "feed.markPracticed": "Mark practiced",
        "feed.empty": "Nothing in this channel yet",
        "feed.seen": "Viewed",
        "pane.rail": "Directory pane width",
        "pane.middle": "List pane width",
        "pane.expandRail": "Show directory pane",
        "ask.label": "Actions for selection",
        "ask.ask": "Ask",
        "ask.close": "Close",
        "ask.send": "Send",
        "ask.questionPlaceholder": "Type your question"
      };

      // locale/zh.json
      var zh_default = {
        meta: {
          title: "LLM Wiki 知识空间",
          description: "本地 Markdown 知识库浏览、AI 干货雷达筛选精读与艾宾浩斯温故学习入口。"
        },
        "panel.title": "LLM Wiki 知识空间",
        "tab.vault": "知识库",
        "tab.dashboard": "主页",
        "state.loading": "读取中…",
        "state.retry": "重试",
        "state.refresh": "刷新",
        "state.empty": "暂无内容",
        "vault.sections": "知识库目录",
        "vault.search": "搜索标题 / 标签 / 作者",
        "vault.searchAll": "全库搜索",
        "vault.filterPlatform": "按平台筛选",
        "vault.filterStatus": "按消化状态筛选",
        "vault.unlabeled": "未标注",
        "vault.pickDoc": "左侧选一篇文档开始阅读",
        "vault.askDoc": "就地问答",
        "vault.backlinks": "反向链接",
        "vault.source": "原文",
        "vault.path": "路径",
        "vault.emptyBody": "这篇文档还没有正文。",
        "vault.prev": "上一页",
        "vault.next": "下一页",
        "digest.label": "消化状态",
        "digest.ingested": "待消化",
        "digest.linked": "已关联",
        "digest.practiced": "已实战",
        "digest.filterAll": "全部",
        "digest.advance": "推进状态",
        "dashboard.kpiActive": "活跃笔记",
        "dashboard.kpiActiveSub": "不含归档目录",
        "dashboard.kpiInbox": "收件箱待处理",
        "dashboard.kpiInboxSub": "收件箱里待整理的笔记",
        "dashboard.kpiCollected": "外部收录",
        "dashboard.kpiCollectedSub": "带平台或原文链接的资料",
        "dashboard.kpiRate": "已消化转化率",
        "dashboard.kpiRateSub": "已关联 + 已实战 的占比",
        "dashboard.platforms": "信息源分布",
        "dashboard.authors": "作者排行",
        "dashboard.sections": "全库结构版图",
        "dashboard.heatmap": "摄入脉动",
        "dashboard.flow": "知识卡片流",
        "dashboard.viewBoard": "看板",
        "dashboard.viewGrid": "卡片墙",
        "dashboard.viewList": "列表",
        "dashboard.read": "去精读",
        "dashboard.quiz": "考考我",
        "dashboard.quizPrompt": "基于这篇笔记的核心论点与适用边界，结合真实实践场景给我出 1 道有深度的费曼追问题。",
        "dashboard.loading": "正在载入知识主页…",
        "dashboard.clearFilters": "清除筛选",
        "home.stripDepth": "精读沉淀",
        "home.stripMemory": "艾宾浩斯记忆",
        "home.stripRadar": "每日干货雷达",
        "home.stripVault": "全库总览",
        "home.analyticsOpen": "收起统计透视",
        "home.analyticsClosed": "统计透视",
        "memory.all": "全部状态",
        "memory.anchored": "常读基石",
        "memory.fresh": "记忆鲜活",
        "memory.fading": "渐渐淡去",
        "memory.dormant": "久未重温",
        "memory.unread": "待初遇",
        "radar.title": "每日干货雷达",
        "radar.patrolNow": "立即巡检",
        "radar.patrolling": "巡检精编中…",
        "radar.manageSources": "订阅源",
        "radar.backToQueue": "返回待审",
        "radar.ingest": "收入知识库",
        "radar.later": "稍后",
        "radar.dismiss": "忽略",
        "radar.relations": "与你已有知识的联动",
        "radar.emptyTitle": "今日雷达已清空",
        "radar.emptyHint": "只筛可长期复用的实战教程、架构拆解与方法论，自动过滤快讯噪音。",
        "radar.relCorroborates": "互相印证",
        "radar.relExtends": "补充演进",
        "radar.relContrasts": "观点碰撞",
        "radar.relNovel": "新视角",
        "matrix.eyebrow": "高频知识标签阵",
        "matrix.hint": "悬停感应解码 · 点击任意标签检索",
        "feed.title": "每日雷达与精读",
        "feed.subtitle": "按艾宾浩斯曲线温故知新，用干货雷达减少刷信息流",
        "feed.channelRadar": "每日雷达",
        "feed.channelFading": "温故知新",
        "feed.channelUnread": "精读初遇",
        "feed.channelAll": "综合",
        "feed.channelStale": "精读初遇",
        "feed.channelInsight": "温故知新",
        "feed.next": "下一条",
        "feed.prev": "上一条",
        "feed.shuffle": "换一批",
        "feed.markLinked": "标为已关联",
        "feed.markPracticed": "标为已实战",
        "feed.empty": "当前频道暂无可刷内容",
        "feed.seen": "本次已刷",
        "pane.rail": "目录栏宽度",
        "pane.middle": "列表栏宽度",
        "pane.expandRail": "展开目录栏",
        "ask.label": "选中内容操作",
        "ask.ask": "问一问",
        "ask.close": "关闭",
        "ask.send": "发送",
        "ask.questionPlaceholder": "输入你的问题"
      };

      // src/icon.tsx
      var import_react = __toESM(require("react"), 1);
      function WorkbenchIcon({ size }) {
        return /* @__PURE__ */ import_react.default.createElement(
          "svg",
          {
            width: size,
            height: size,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.6,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            focusable: "false",
            style: { display: "block" }
          },
          /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "5", r: "2.2" }),
          /* @__PURE__ */ import_react.default.createElement("circle", { cx: "5", cy: "18", r: "2.2" }),
          /* @__PURE__ */ import_react.default.createElement("circle", { cx: "19", cy: "18", r: "2.2" }),
          /* @__PURE__ */ import_react.default.createElement("path", { d: "M10.6 6.9 6.4 16m11.2-9.1L13.4 16M7.2 18h9.6" })
        );
      }

      // src/app-shell.tsx
      var import_react40 = __toESM(require("react"), 1);

      // node_modules/@remixicon/react/index.mjs
      var import_react2 = __toESM(require("react"), 1);
      var p = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" }));
      var f1 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" }));
      var b1 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M5.82843 6.99955L8.36396 9.53509L6.94975 10.9493L2 5.99955L6.94975 1.0498L8.36396 2.46402L5.82843 4.99955H13C17.4183 4.99955 21 8.58127 21 12.9996C21 17.4178 17.4183 20.9996 13 20.9996H4V18.9996H13C16.3137 18.9996 19 16.3133 19 12.9996C19 9.68584 16.3137 6.99955 13 6.99955H5.82843Z" }));
      var K1 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M7.82843 10.9999H20V12.9999H7.82843L13.1924 18.3638L11.7782 19.778L4 11.9999L11.7782 4.22168L13.1924 5.63589L7.82843 10.9999Z" }));
      var J1 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z" }));
      var i2 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" }));
      var r2 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z" }));
      var o2 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z" }));
      var V2 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11.9999 10.8284L7.0502 15.7782L5.63599 14.364L11.9999 8L18.3639 14.364L16.9497 15.7782L11.9999 10.8284Z" }));
      var Y2 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M2 12H4V21H2V12ZM5 14H7V21H5V14ZM16 8H18V21H16V8ZM19 10H21V21H19V10ZM9 2H11V21H9V2ZM12 4H14V21H12V4Z" }));
      var $0 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M21 18H6C5.44772 18 5 18.4477 5 19C5 19.5523 5.44772 20 6 20H21V22H6C4.34315 22 3 20.6569 3 19V4C3 2.89543 3.89543 2 5 2H21V18ZM5 16.05C5.16156 16.0172 5.32877 16 5.5 16H19V4H5V16.05ZM16 9H8V7H16V9Z" }));
      var c4 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M13 21V23H11V21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H9C10.1947 3 11.2671 3.52375 12 4.35418C12.7329 3.52375 13.8053 3 15 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H13ZM20 19V5H15C13.8954 5 13 5.89543 13 7V19H20ZM11 19V7C11 5.89543 10.1046 5 9 5H4V19H11Z" }));
      var a4 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M2 3.9934C2 3.44476 2.45531 3 2.9918 3H21.0082C21.556 3 22 3.44495 22 3.9934V20.0066C22 20.5552 21.5447 21 21.0082 21H2.9918C2.44405 21 2 20.5551 2 20.0066V3.9934ZM11 5H4V19H11V5ZM13 5V19H20V5H13ZM14 7H19V9H14V7ZM14 10H19V12H14V10Z" }));
      var V4 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2Z" }));
      var g4 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z" }));
      var y4 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M4.92893 2.92896L6.34315 4.34317C4.89543 5.79088 4 7.79088 4 10C4 12.2092 4.89543 14.2092 6.34315 15.6569L4.92893 17.0711C3.11929 15.2614 2 12.7614 2 10C2 7.2386 3.11929 4.7386 4.92893 2.92896ZM19.0711 2.92896C20.8807 4.7386 22 7.2386 22 10C22 12.7614 20.8807 15.2614 19.0711 17.0711L17.6569 15.6569C19.1046 14.2092 20 12.2092 20 10C20 7.79088 19.1046 5.79088 17.6569 4.34317L19.0711 2.92896ZM7.75736 5.75738L9.17157 7.1716C8.44771 7.89545 8 8.89545 8 10C8 11.1046 8.44771 12.1046 9.17157 12.8285L7.75736 14.2427C6.67157 13.1569 6 11.6569 6 10C6 8.34317 6.67157 6.84317 7.75736 5.75738ZM16.2426 5.75738C17.3284 6.84317 18 8.34317 18 10C18 11.6569 17.3284 13.1569 16.2426 14.2427L14.8284 12.8285C15.5523 12.1046 16 11.1046 16 10C16 8.89545 15.5523 7.89545 14.8284 7.1716L16.2426 5.75738ZM12 12C10.8954 12 10 11.1046 10 10C10 8.89545 10.8954 8.00002 12 8.00002C13.1046 8.00002 14 8.89545 14 10C14 11.1046 13.1046 12 12 12ZM11 14H13V22H11V14Z" }));
      var N5 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M9 1V3H15V1H17V3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H7V1H9ZM20 10H4V19H20V10ZM15.0355 11.136L16.4497 12.5503L11.5 17.5L7.96447 13.9645L9.37868 12.5503L11.5 14.6716L15.0355 11.136ZM7 5H4V8H20V5H17V6H15V5H9V6H7V5Z" }));
      var l7 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11.602 13.7599L13.014 15.1719L21.4795 6.7063L22.8938 8.12051L13.014 18.0003L6.65 11.6363L8.06421 10.2221L10.189 12.3469L11.6025 13.7594L11.602 13.7599ZM11.6037 10.9322L16.5563 5.97949L17.9666 7.38977L13.014 12.3424L11.6037 10.9322ZM8.77698 16.5873L7.36396 18.0003L1 11.6363L2.41421 10.2221L3.82723 11.6352L3.82604 11.6363L8.77698 16.5873Z" }));
      var s7 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" }));
      var P7 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z" }));
      var M3 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM16.5 7.5L14 14L7.5 16.5L10 10L16.5 7.5ZM12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z" }));
      var M6 = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM9 11H11V17H9V11ZM13 11H15V17H13V11ZM9 4V6H15V4H9Z" }));
      var Rt = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM11 15H13V17H11V15ZM11 7H13V13H11V7Z" }));
      var Wt = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19L18.9999 6.413L11.2071 14.2071L9.79289 12.7929L17.5849 5H13V3H21Z" }));
      var BC = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M6.9998 6V3C6.9998 2.44772 7.44752 2 7.9998 2H19.9998C20.5521 2 20.9998 2.44772 20.9998 3V17C20.9998 17.5523 20.5521 18 19.9998 18H16.9998V20.9991C16.9998 21.5519 16.5499 22 15.993 22H4.00666C3.45059 22 3 21.5554 3 20.9991L3.0026 7.00087C3.0027 6.44811 3.45264 6 4.00942 6H6.9998ZM5.00242 8L5.00019 20H14.9998V8H5.00242ZM8.9998 6H16.9998V16H18.9998V4H8.9998V6Z" }));
      var $C = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M19 22H5C3.34315 22 2 20.6569 2 19V3C2 2.44772 2.44772 2 3 2H17C17.5523 2 18 2.44772 18 3V15H22V19C22 20.6569 20.6569 22 19 22ZM18 17V19C18 19.5523 18.4477 20 19 20C19.5523 20 20 19.5523 20 19V17H18ZM16 20V4H4V19C4 19.5523 4.44772 20 5 20H16ZM6 7H14V9H6V7ZM6 11H14V13H6V11ZM6 15H11V17H6V15Z" }));
      var Fl = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M21 8V20.9932C21 21.5501 20.5552 22 20.0066 22H3.9934C3.44495 22 3 21.556 3 21.0082V2.9918C3 2.45531 3.4487 2 4.00221 2H14.9968L21 8ZM19 9H14V4H5V20H19V9ZM8 7H11V9H8V7ZM8 11H16V13H8V11ZM8 15H16V17H8V15Z" }));
      var $l = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M10 18H14V16H10V18ZM3 6V8H21V6H3ZM6 13H18V11H6V13Z" }));
      var bi = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M13 1L13.001 4.06201C16.6192 4.51365 19.4869 7.38163 19.9381 11L23 11V13L19.938 13.001C19.4864 16.6189 16.6189 19.4864 13.001 19.938L13 23H11L11 19.9381C7.38163 19.4869 4.51365 16.6192 4.06201 13.001L1 13V11L4.06189 11C4.51312 7.38129 7.38129 4.51312 11 4.06189L11 1H13ZM12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6ZM12 10C13.1046 10 14 10.8954 14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10Z" }));
      var yn = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11 5H5V19H11V5ZM13 5V19H19V5H13ZM4 3H20C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3Z" }));
      var Un = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M21 3C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H21ZM11 13H4V19H11V13ZM20 13H13V19H20V13ZM11 5H4V11H11V5ZM20 5H13V11H20V5Z" }));
      var nm = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M9.97308 18H14.0269C14.1589 16.7984 14.7721 15.8065 15.7676 14.7226C15.8797 14.6006 16.5988 13.8564 16.6841 13.7501C17.5318 12.6931 18 11.385 18 10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10C6 11.3843 6.46774 12.6917 7.31462 13.7484C7.40004 13.855 8.12081 14.6012 8.23154 14.7218C9.22766 15.8064 9.84103 16.7984 9.97308 18ZM14 20H10V21H14V20ZM5.75395 14.9992C4.65645 13.6297 4 11.8915 4 10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10C20 11.8925 19.3428 13.6315 18.2443 15.0014C17.624 15.7748 16 17 16 18.5V21C16 22.1046 15.1046 23 14 23H10C8.89543 23 8 22.1046 8 21V18.5C8 17 6.37458 15.7736 5.75395 14.9992ZM13 10.0048H15.5L11 16.0048V12.0048H8.5L13 6V10.0048Z" }));
      var um = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M13.0607 8.11097L14.4749 9.52518C17.2086 12.2589 17.2086 16.691 14.4749 19.4247L14.1214 19.7782C11.3877 22.5119 6.95555 22.5119 4.22188 19.7782C1.48821 17.0446 1.48821 12.6124 4.22188 9.87874L5.6361 11.293C3.68348 13.2456 3.68348 16.4114 5.6361 18.364C7.58872 20.3166 10.7545 20.3166 12.7072 18.364L13.0607 18.0105C15.0133 16.0578 15.0133 12.892 13.0607 10.9394L11.6465 9.52518L13.0607 8.11097ZM19.7782 14.1214L18.364 12.7072C20.3166 10.7545 20.3166 7.58872 18.364 5.6361C16.4114 3.68348 13.2456 3.68348 11.293 5.6361L10.9394 5.98965C8.98678 7.94227 8.98678 11.1081 10.9394 13.0607L12.3536 14.4749L10.9394 15.8891L9.52518 14.4749C6.79151 11.7413 6.79151 7.30911 9.52518 4.57544L9.87874 4.22188C12.6124 1.48821 17.0446 1.48821 19.7782 4.22188C22.5119 6.95555 22.5119 11.3877 19.7782 14.1214Z" }));
      var Bm = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M11 4H21V6H11V4ZM11 8H17V10H11V8ZM11 14H21V16H11V14ZM11 18H17V20H11V18ZM3 4H9V10H3V4ZM5 6V8H7V6H5ZM3 14H9V20H3V14ZM5 16V18H7V16H5Z" }));
      var Nh = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M18 3C19.6569 3 21 4.34315 21 6C21 7.65685 19.6569 9 18 9H15C13.6941 9 12.5831 8.16562 12.171 7.0009L11 7C9.9 7 9 7.9 9 9L9.0009 9.17102C10.1656 9.58312 11 10.6941 11 12C11 13.3059 10.1656 14.4169 9.0009 14.829L9 15C9 16.1 9.9 17 11 17L12.1707 17.0001C12.5825 15.8349 13.6937 15 15 15H18C19.6569 15 21 16.3431 21 18C21 19.6569 19.6569 21 18 21H15C13.6941 21 12.5831 20.1656 12.171 19.0009L11 19C8.79 19 7 17.21 7 15H5C3.34315 15 2 13.6569 2 12C2 10.3431 3.34315 9 5 9H7C7 6.79086 8.79086 5 11 5L12.1707 5.00009C12.5825 3.83485 13.6937 3 15 3H18ZM18 17H15C14.4477 17 14 17.4477 14 18C14 18.5523 14.4477 19 15 19H18C18.5523 19 19 18.5523 19 18C19 17.4477 18.5523 17 18 17ZM8 11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H8C8.55228 13 9 12.5523 9 12C9 11.4477 8.55228 11 8 11ZM18 5H15C14.4477 5 14 5.44772 14 6C14 6.55228 14.4477 7 15 7H18C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" }));
      var $h = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z" }));
      var OV = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M6 5H8V19H6V5ZM16 5H18V19H16V5Z" }));
      var xg = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12 0.5C18.3513 0.5 23.5 5.64873 23.5 12C23.5 12.3369 23.4855 12.6704 23.4571 13H21.9506C21.4489 18.0533 17.1853 22 12 22C6.47715 22 2 17.5228 2 12C2 6.81465 5.94668 2.5511 11 2.04938V0.542876C11.3296 0.514488 11.6631 0.5 12 0.5ZM11 4.06189C7.05369 4.55399 4 7.92038 4 12C4 16.4183 7.58172 20 12 20C16.0796 20 19.446 16.9463 19.9381 13H11V4.06189ZM13 2.552V11H21.448C20.9827 6.55197 17.448 3.01732 13 2.552Z" }));
      var Gg = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M16.3944 12.0001L10 7.7371V16.263L16.3944 12.0001ZM19.376 12.4161L8.77735 19.4818C8.54759 19.635 8.23715 19.5729 8.08397 19.3432C8.02922 19.261 8 19.1645 8 19.0658V4.93433C8 4.65818 8.22386 4.43433 8.5 4.43433C8.59871 4.43433 8.69522 4.46355 8.77735 4.5183L19.376 11.584C19.6057 11.7372 19.6678 12.0477 19.5146 12.2774C19.478 12.3323 19.4309 12.3795 19.376 12.4161Z" }));
      var mM = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M10.9042 2.10025L20.8037 3.51446L22.2179 13.414L13.0255 22.6063C12.635 22.9969 12.0019 22.9969 11.6113 22.6063L1.71184 12.7069C1.32131 12.3163 1.32131 11.6832 1.71184 11.2926L10.9042 2.10025ZM11.6113 4.22157L3.83316 11.9997L12.3184 20.485L20.0966 12.7069L19.036 5.28223L11.6113 4.22157ZM13.7327 10.5855C12.9516 9.80448 12.9516 8.53815 13.7327 7.7571C14.5137 6.97606 15.78 6.97606 16.5611 7.7571C17.3421 8.53815 17.3421 9.80448 16.5611 10.5855C15.78 11.3666 14.5137 11.3666 13.7327 10.5855Z" }));
      var _M = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12.5065 3.62326L11.4835 5.39501C8.57378 4.51629 5.96968 4.94531 5.07207 6.50001C3.89477 8.53915 5.86239 12.1524 9.75027 14.3971C13.6382 16.6418 17.7512 16.5392 18.9285 14.5C19.8261 12.9453 18.8956 10.4756 16.6797 8.39501L17.7026 6.62326C20.7847 9.33196 22.1654 12.8934 20.6605 15.5C18.8003 18.7221 13.4717 18.8551 8.75027 16.1292C4.0289 13.4033 1.47976 8.72208 3.34002 5.50001C4.84492 2.89344 8.61964 2.30849 12.5065 3.62326ZM15.8842 1.77277L17.6163 2.77277L12.6163 11.433L10.8842 10.433L15.8842 1.77277ZM6.73233 20H17.0003V22H5.01761C4.94008 22.0014 4.86194 21.9938 4.78481 21.9768C4.77025 21.9735 4.7558 21.97 4.74147 21.9662C4.6589 21.944 4.57784 21.9108 4.50028 21.866C4.47106 21.8492 4.44301 21.831 4.41616 21.8118C4.30161 21.7292 4.20524 21.623 4.1342 21.5003C4.06328 21.3772 4.01939 21.2404 4.00518 21.0997C4.00446 21.0924 4.00381 21.085 4.00325 21.0777C3.98786 20.883 4.02924 20.6819 4.13425 20.5L6.38425 16.6029L8.1163 17.6029L6.73233 20Z" }));
      var dZ = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M5.46257 4.43262C7.21556 2.91688 9.5007 2 12 2C17.5228 2 22 6.47715 22 12C22 14.1361 21.3302 16.1158 20.1892 17.7406L17 12H20C20 7.58172 16.4183 4 12 4C9.84982 4 7.89777 4.84827 6.46023 6.22842L5.46257 4.43262ZM18.5374 19.5674C16.7844 21.0831 14.4993 22 12 22C6.47715 22 2 17.5228 2 12C2 9.86386 2.66979 7.88416 3.8108 6.25944L7 12H4C4 16.4183 7.58172 20 12 20C14.1502 20 16.1022 19.1517 17.5398 17.7716L18.5374 19.5674Z" }));
      var pv = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" }));
      var zv = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M3.5 1.34558C3.58425 1.34558 3.66714 1.36687 3.74096 1.40747L22.2034 11.5618C22.4454 11.6949 22.5337 11.9989 22.4006 12.2409C22.3549 12.324 22.2865 12.3924 22.2034 12.4381L3.74096 22.5924C3.499 22.7255 3.19497 22.6372 3.06189 22.3953C3.02129 22.3214 3 22.2386 3 22.1543V1.84558C3 1.56944 3.22386 1.34558 3.5 1.34558ZM5 4.38249V10.9999H10V12.9999H5V19.6174L18.8499 11.9999L5 4.38249Z" }));
      var Ov = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M3.33946 17.0002C2.90721 16.2515 2.58277 15.4702 2.36133 14.6741C3.3338 14.1779 3.99972 13.1668 3.99972 12.0002C3.99972 10.8345 3.3348 9.824 2.36353 9.32741C2.81025 7.71651 3.65857 6.21627 4.86474 4.99001C5.7807 5.58416 6.98935 5.65534 7.99972 5.072C9.01009 4.48866 9.55277 3.40635 9.4962 2.31604C11.1613 1.8846 12.8847 1.90004 14.5031 2.31862C14.4475 3.40806 14.9901 4.48912 15.9997 5.072C17.0101 5.65532 18.2187 5.58416 19.1346 4.99007C19.7133 5.57986 20.2277 6.25151 20.66 7.00021C21.0922 7.7489 21.4167 8.53025 21.6381 9.32628C20.6656 9.82247 19.9997 10.8336 19.9997 12.0002C19.9997 13.166 20.6646 14.1764 21.6359 14.673C21.1892 16.2839 20.3409 17.7841 19.1347 19.0104C18.2187 18.4163 17.0101 18.3451 15.9997 18.9284C14.9893 19.5117 14.4467 20.5941 14.5032 21.6844C12.8382 22.1158 11.1148 22.1004 9.49633 21.6818C9.55191 20.5923 9.00929 19.5113 7.99972 18.9284C6.98938 18.3451 5.78079 18.4162 4.86484 19.0103C4.28617 18.4205 3.77172 17.7489 3.33946 17.0002ZM8.99972 17.1964C10.0911 17.8265 10.8749 18.8227 11.2503 19.9659C11.7486 20.0133 12.2502 20.014 12.7486 19.9675C13.1238 18.8237 13.9078 17.8268 14.9997 17.1964C16.0916 16.5659 17.347 16.3855 18.5252 16.6324C18.8146 16.224 19.0648 15.7892 19.2729 15.334C18.4706 14.4373 17.9997 13.2604 17.9997 12.0002C17.9997 10.74 18.4706 9.5632 19.2729 8.6665C19.1688 8.4405 19.0538 8.21822 18.9279 8.00021C18.802 7.78219 18.667 7.57148 18.5233 7.36842C17.3457 7.61476 16.0911 7.43414 14.9997 6.80405C13.9083 6.17395 13.1246 5.17768 12.7491 4.03455C12.2509 3.98714 11.7492 3.98646 11.2509 4.03292C10.8756 5.17671 10.0916 6.17364 8.99972 6.80405C7.9078 7.43447 6.65245 7.61494 5.47428 7.36803C5.18485 7.77641 4.93463 8.21117 4.72656 8.66637C5.52881 9.56311 5.99972 10.74 5.99972 12.0002C5.99972 13.2604 5.52883 14.4372 4.72656 15.3339C4.83067 15.5599 4.94564 15.7822 5.07152 16.0002C5.19739 16.2182 5.3324 16.4289 5.47612 16.632C6.65377 16.3857 7.90838 16.5663 8.99972 17.1964ZM11.9997 15.0002C10.3429 15.0002 8.99972 13.6571 8.99972 12.0002C8.99972 10.3434 10.3429 9.00021 11.9997 9.00021C13.6566 9.00021 14.9997 10.3434 14.9997 12.0002C14.9997 13.6571 13.6566 15.0002 11.9997 15.0002ZM11.9997 13.0002C12.552 13.0002 12.9997 12.5525 12.9997 12.0002C12.9997 11.4479 12.552 11.0002 11.9997 11.0002C11.4474 11.0002 10.9997 11.4479 10.9997 12.0002C10.9997 12.5525 11.4474 13.0002 11.9997 13.0002Z" }));
      var _d = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M18 17.8832V16L23 19L18 22V19.9095C14.9224 19.4698 12.2513 17.4584 11.0029 14.5453L11 14.5386L10.9971 14.5453C9.57893 17.8544 6.32508 20 2.72483 20H2V18H2.72483C5.52503 18 8.05579 16.3312 9.15885 13.7574L9.91203 12L9.15885 10.2426C8.05579 7.66878 5.52503 6 2.72483 6H2V4H2.72483C6.32508 4 9.57893 6.14557 10.9971 9.45473L11 9.46141L11.0029 9.45473C12.2513 6.5416 14.9224 4.53022 18 4.09051V2L23 5L18 8V6.11684C15.7266 6.53763 13.7737 8.0667 12.8412 10.2426L12.088 12L12.8412 13.7574C13.7737 15.9333 15.7266 17.4624 18 17.8832Z" }));
      var QN = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z" }));
      var gB = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM13 12H17V14H11V7H13V12Z" }));
      var LR = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M12 14V16C8.68629 16 6 18.6863 6 22H4C4 17.5817 7.58172 14 12 14ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11ZM18 21.5L15.0611 23.0451L15.6224 19.7725L13.2447 17.4549L16.5305 16.9775L18 14L19.4695 16.9775L22.7553 17.4549L20.3776 19.7725L20.9389 23.0451L18 21.5Z" }));
      var OA = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M14 4.4375C15.3462 4.4375 16.4375 3.34619 16.4375 2H17.5625C17.5625 3.34619 18.6538 4.4375 20 4.4375V5.5625C18.6538 5.5625 17.5625 6.65381 17.5625 8H16.4375C16.4375 6.65381 15.3462 5.5625 14 5.5625V4.4375ZM1 11C4.31371 11 7 8.31371 7 5H9C9 8.31371 11.6863 11 15 11V13C11.6863 13 9 15.6863 9 19H7C7 15.6863 4.31371 13 1 13V11ZM4.87601 12C6.18717 12.7276 7.27243 13.8128 8 15.124 8.72757 13.8128 9.81283 12.7276 11.124 12 9.81283 11.2724 8.72757 10.1872 8 8.87601 7.27243 10.1872 6.18717 11.2724 4.87601 12ZM17.25 14C17.25 15.7949 15.7949 17.25 14 17.25V18.75C15.7949 18.75 17.25 20.2051 17.25 22H18.75C18.75 20.2051 20.2051 18.75 22 18.75V17.25C20.2051 17.25 18.75 15.7949 18.75 14H17.25Z" }));
      var hy = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M4 5H20V3H4V5ZM20 9H4V7H20V9ZM3 11H10V13H14V11H21V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V11ZM16 13V15H8V13H5V19H19V13H16Z" }));
      var wb = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M5 5H13V19H5V5ZM19 19H15V5H19V19ZM4 3C3.44772 3 3 3.44772 3 4V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V4C21 3.44772 20.5523 3 20 3H4ZM7 12L11 8.5V15.5L7 12Z" }));
      var hb = ({ color: C = "currentColor", size: e = 24, className: l, ...i }) => import_react2.default.createElement("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", width: e, height: e, fill: C, ...i, className: "remixicon " + (l || "") }, import_react2.default.createElement("path", { d: "M5 5H13V19H5V5ZM19 19H15V5H19V19ZM4 3C3.44772 3 3 3.44772 3 4V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V4C21 3.44772 20.5523 3 20 3H4ZM11 12L7 8.5V15.5L11 12Z" }));

      // node_modules/tailwind-merge/dist/bundle-mjs.mjs
      var concatArrays = (array1, array2) => {
        const combinedArray = new Array(array1.length + array2.length);
        for (let i = 0; i < array1.length; i++) {
          combinedArray[i] = array1[i];
        }
        for (let i = 0; i < array2.length; i++) {
          combinedArray[array1.length + i] = array2[i];
        }
        return combinedArray;
      };
      var createClassValidatorObject = (classGroupId, validator) => ({
        classGroupId,
        validator
      });
      var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
        nextPart,
        validators,
        classGroupId
      });
      var CLASS_PART_SEPARATOR = "-";
      var EMPTY_CONFLICTS = [];
      var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
      var createClassGroupUtils = (config) => {
        const classMap = createClassMap(config);
        const {
          conflictingClassGroups,
          conflictingClassGroupModifiers
        } = config;
        const getClassGroupId = (className) => {
          if (className.startsWith("[") && className.endsWith("]")) {
            return getGroupIdForArbitraryProperty(className);
          }
          const classParts = className.split(CLASS_PART_SEPARATOR);
          const startIndex = classParts[0] === "" && classParts.length > 1 ? 1 : 0;
          return getGroupRecursive(classParts, startIndex, classMap);
        };
        const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
          if (hasPostfixModifier) {
            const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
            const baseConflicts = conflictingClassGroups[classGroupId];
            if (modifierConflicts) {
              if (baseConflicts) {
                return concatArrays(baseConflicts, modifierConflicts);
              }
              return modifierConflicts;
            }
            return baseConflicts || EMPTY_CONFLICTS;
          }
          return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
        };
        return {
          getClassGroupId,
          getConflictingClassGroupIds
        };
      };
      var getGroupRecursive = (classParts, startIndex, classPartObject) => {
        const classPathsLength = classParts.length - startIndex;
        if (classPathsLength === 0) {
          return classPartObject.classGroupId;
        }
        const currentClassPart = classParts[startIndex];
        const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
        if (nextClassPartObject) {
          const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
          if (result) return result;
        }
        const validators = classPartObject.validators;
        if (validators === null) {
          return void 0;
        }
        const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
        const validatorsLength = validators.length;
        for (let i = 0; i < validatorsLength; i++) {
          const validatorObj = validators[i];
          if (validatorObj.validator(classRest)) {
            return validatorObj.classGroupId;
          }
        }
        return void 0;
      };
      var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
        const content = className.slice(1, -1);
        const colonIndex = content.indexOf(":");
        const property = content.slice(0, colonIndex);
        return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
      })();
      var createClassMap = (config) => {
        const {
          theme,
          classGroups
        } = config;
        return processClassGroups(classGroups, theme);
      };
      var processClassGroups = (classGroups, theme) => {
        const classMap = createClassPartObject();
        for (const classGroupId in classGroups) {
          const group = classGroups[classGroupId];
          processClassesRecursively(group, classMap, classGroupId, theme);
        }
        return classMap;
      };
      var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
        const len = classGroup.length;
        for (let i = 0; i < len; i++) {
          const classDefinition = classGroup[i];
          processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
        }
      };
      var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
        if (typeof classDefinition === "string") {
          processStringDefinition(classDefinition, classPartObject, classGroupId);
          return;
        }
        if (typeof classDefinition === "function") {
          processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
          return;
        }
        processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
      };
      var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
        const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
        classPartObjectToEdit.classGroupId = classGroupId;
      };
      var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
        if (isThemeGetter(classDefinition)) {
          processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
          return;
        }
        if (classPartObject.validators === null) {
          classPartObject.validators = [];
        }
        classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
      };
      var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
        const entries = Object.entries(classDefinition);
        const len = entries.length;
        for (let i = 0; i < len; i++) {
          const [key, value] = entries[i];
          processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
        }
      };
      var getPart = (classPartObject, path) => {
        let current = classPartObject;
        const parts = path.split(CLASS_PART_SEPARATOR);
        const len = parts.length;
        for (let i = 0; i < len; i++) {
          const part = parts[i];
          let next = current.nextPart.get(part);
          if (!next) {
            next = createClassPartObject();
            current.nextPart.set(part, next);
          }
          current = next;
        }
        return current;
      };
      var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
      var createLruCache = (maxCacheSize) => {
        if (maxCacheSize < 1) {
          return {
            get: () => void 0,
            set: () => {
            }
          };
        }
        let cacheSize = 0;
        let cache = /* @__PURE__ */ Object.create(null);
        let previousCache = /* @__PURE__ */ Object.create(null);
        const update = (key, value) => {
          cache[key] = value;
          cacheSize++;
          if (cacheSize > maxCacheSize) {
            cacheSize = 0;
            previousCache = cache;
            cache = /* @__PURE__ */ Object.create(null);
          }
        };
        return {
          get(key) {
            let value = cache[key];
            if (value !== void 0) {
              return value;
            }
            if ((value = previousCache[key]) !== void 0) {
              update(key, value);
              return value;
            }
          },
          set(key, value) {
            if (key in cache) {
              cache[key] = value;
            } else {
              update(key, value);
            }
          }
        };
      };
      var IMPORTANT_MODIFIER = "!";
      var MODIFIER_SEPARATOR = ":";
      var EMPTY_MODIFIERS = [];
      var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
        modifiers,
        hasImportantModifier,
        baseClassName,
        maybePostfixModifierPosition,
        isExternal
      });
      var createParseClassName = (config) => {
        const {
          prefix,
          experimentalParseClassName
        } = config;
        let parseClassName = (className) => {
          const modifiers = [];
          let bracketDepth = 0;
          let parenDepth = 0;
          let modifierStart = 0;
          let postfixModifierPosition;
          const len = className.length;
          for (let index = 0; index < len; index++) {
            const currentCharacter = className[index];
            if (bracketDepth === 0 && parenDepth === 0) {
              if (currentCharacter === MODIFIER_SEPARATOR) {
                modifiers.push(className.slice(modifierStart, index));
                modifierStart = index + 1;
                continue;
              }
              if (currentCharacter === "/") {
                postfixModifierPosition = index;
                continue;
              }
            }
            if (currentCharacter === "[") bracketDepth++;
            else if (currentCharacter === "]") bracketDepth--;
            else if (currentCharacter === "(") parenDepth++;
            else if (currentCharacter === ")") parenDepth--;
            else if (currentCharacter === "\\") index++;
            else if (currentCharacter === '"' || currentCharacter === "'") {
              while (++index < len) {
                const quotedCharacter = className[index];
                if (quotedCharacter === "\\") index++;
                else if (quotedCharacter === currentCharacter) break;
              }
            }
          }
          const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
          let baseClassName = baseClassNameWithImportantModifier;
          let hasImportantModifier = false;
          if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
            baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
            hasImportantModifier = true;
          } else if (
            /**
             * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
             * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
             */
            baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)
          ) {
            baseClassName = baseClassNameWithImportantModifier.slice(1);
            hasImportantModifier = true;
          }
          const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? IMPORTANT_MODIFIER.length : 0;
          const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
          return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
        };
        if (prefix) {
          const fullPrefix = prefix + MODIFIER_SEPARATOR;
          const parseClassNameOriginal = parseClassName;
          parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
        }
        if (experimentalParseClassName) {
          const parseClassNameOriginal = parseClassName;
          parseClassName = (className) => experimentalParseClassName({
            className,
            parseClassName: parseClassNameOriginal
          });
        }
        return parseClassName;
      };
      var createSortModifiers = (config) => {
        const modifierWeights = /* @__PURE__ */ new Map();
        config.orderSensitiveModifiers.forEach((mod, index) => {
          modifierWeights.set(mod, 1e6 + index);
        });
        return (modifiers) => {
          const result = [];
          let currentSegment = [];
          for (let i = 0; i < modifiers.length; i++) {
            const modifier = modifiers[i];
            const isArbitrary = modifier[0] === "[";
            const isOrderSensitive = modifierWeights.has(modifier);
            if (isArbitrary || isOrderSensitive) {
              if (currentSegment.length > 0) {
                currentSegment.sort();
                result.push(...currentSegment);
                currentSegment = [];
              }
              result.push(modifier);
            } else {
              currentSegment.push(modifier);
            }
          }
          if (currentSegment.length > 0) {
            currentSegment.sort();
            result.push(...currentSegment);
          }
          return result;
        };
      };
      var createConfigUtils = (config) => ({
        cache: createLruCache(config.cacheSize),
        parseClassName: createParseClassName(config),
        sortModifiers: createSortModifiers(config),
        postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
        ...createClassGroupUtils(config)
      });
      var createPostfixLookupClassGroupIds = (config) => {
        const lookup = /* @__PURE__ */ Object.create(null);
        const classGroupIds = config.postfixLookupClassGroups;
        if (classGroupIds) {
          for (let i = 0; i < classGroupIds.length; i++) {
            lookup[classGroupIds[i]] = true;
          }
        }
        return lookup;
      };
      var SPLIT_CLASSES_REGEX = /\s+/;
      var mergeClassList = (classList, configUtils) => {
        const {
          parseClassName,
          getClassGroupId,
          getConflictingClassGroupIds,
          sortModifiers,
          postfixLookupClassGroupIds
        } = configUtils;
        const classGroupsInConflict = [];
        const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
        let result = "";
        for (let index = classNames.length - 1; index >= 0; index -= 1) {
          const originalClassName = classNames[index];
          const {
            isExternal,
            modifiers,
            hasImportantModifier,
            baseClassName,
            maybePostfixModifierPosition
          } = parseClassName(originalClassName);
          if (isExternal) {
            result = originalClassName + (result.length > 0 ? " " + result : result);
            continue;
          }
          let hasPostfixModifier = !!maybePostfixModifierPosition;
          let classGroupId;
          if (hasPostfixModifier) {
            const baseClassNameWithoutPostfix = baseClassName.substring(0, maybePostfixModifierPosition);
            classGroupId = getClassGroupId(baseClassNameWithoutPostfix);
            const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
            if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
              classGroupId = classGroupIdWithPostfix;
              hasPostfixModifier = false;
            }
          } else {
            classGroupId = getClassGroupId(baseClassName);
          }
          if (!classGroupId) {
            if (!hasPostfixModifier) {
              result = originalClassName + (result.length > 0 ? " " + result : result);
              continue;
            }
            classGroupId = getClassGroupId(baseClassName);
            if (!classGroupId) {
              result = originalClassName + (result.length > 0 ? " " + result : result);
              continue;
            }
            hasPostfixModifier = false;
          }
          const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
          const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
          const classId = modifierId + classGroupId;
          if (classGroupsInConflict.indexOf(classId) > -1) {
            continue;
          }
          classGroupsInConflict.push(classId);
          const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
          for (let i = 0; i < conflictGroups.length; ++i) {
            const group = conflictGroups[i];
            classGroupsInConflict.push(modifierId + group);
          }
          result = originalClassName + (result.length > 0 ? " " + result : result);
        }
        return result;
      };
      var twJoin = (...classLists) => {
        let index = 0;
        let argument;
        let resolvedValue;
        let string = "";
        while (index < classLists.length) {
          if (argument = classLists[index++]) {
            if (resolvedValue = toValue(argument)) {
              string && (string += " ");
              string += resolvedValue;
            }
          }
        }
        return string;
      };
      var toValue = (mix) => {
        if (typeof mix === "string") {
          return mix;
        }
        let resolvedValue;
        let string = "";
        for (let k = 0; k < mix.length; k++) {
          if (mix[k]) {
            if (resolvedValue = toValue(mix[k])) {
              string && (string += " ");
              string += resolvedValue;
            }
          }
        }
        return string;
      };
      var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
        let configUtils;
        let cacheGet;
        let cacheSet;
        let functionToCall;
        const initTailwindMerge = (classList) => {
          const config = createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst());
          configUtils = createConfigUtils(config);
          cacheGet = configUtils.cache.get;
          cacheSet = configUtils.cache.set;
          functionToCall = tailwindMerge;
          return tailwindMerge(classList);
        };
        const tailwindMerge = (classList) => {
          const cachedResult = cacheGet(classList);
          if (cachedResult) {
            return cachedResult;
          }
          const result = mergeClassList(classList, configUtils);
          cacheSet(classList, result);
          return result;
        };
        functionToCall = initTailwindMerge;
        return (...args) => functionToCall(twJoin(...args));
      };
      var fallbackThemeArr = [];
      var fromTheme = (key) => {
        const themeGetter = (theme) => theme[key] || fallbackThemeArr;
        themeGetter.isThemeGetter = true;
        themeGetter.themeKey = key;
        return themeGetter;
      };
      var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
      var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
      var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
      var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
      var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
      var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
      var maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
      var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
      var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
      var isFraction = (value) => fractionRegex.test(value);
      var isNumber = (value) => !!value && !Number.isNaN(Number(value));
      var isInteger = (value) => !!value && Number.isInteger(Number(value));
      var isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
      var isTshirtSize = (value) => tshirtUnitRegex.test(value);
      var isAny = () => true;
      var isLengthOnly = (value) => (
        // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
        // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
        // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
        lengthUnitRegex.test(value) && !colorFunctionRegex.test(value)
      );
      var isMaskPosition = (value) => (
        // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
        maskPositionRegex.test(value) && !colorFunctionRegex.test(value)
      );
      var isNever = () => false;
      var isShadow = (value) => shadowRegex.test(value);
      var isImage = (value) => imageRegex.test(value);
      var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
      var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
      var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
      var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
      var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
      var isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
      var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
      var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
      var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
      var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
      var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
      var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
      var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
      var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
      var isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
      var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
      var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
      var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
      var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
      var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
      var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
      var getIsArbitraryValue = (value, testLabel, testValue) => {
        const result = arbitraryValueRegex.exec(value);
        if (result) {
          if (result[1]) {
            return testLabel(result[1]);
          }
          return testValue(result[2]);
        }
        return false;
      };
      var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
        const result = arbitraryVariableRegex.exec(value);
        if (result) {
          if (result[1]) {
            return testLabel(result[1]);
          }
          return shouldMatchNoLabel;
        }
        return false;
      };
      var isLabelPosition = (label) => label === "position" || label === "percentage";
      var isLabelImage = (label) => label === "image" || label === "url";
      var isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
      var isLabelLength = (label) => label === "length";
      var isLabelMaskPosition = (label) => label !== "color";
      var isLabelNumber = (label) => label === "number";
      var isLabelFamilyName = (label) => label === "family-name";
      var isLabelWeight = (label) => label === "number" || label === "weight";
      var isLabelShadow = (label) => label === "shadow";
      var getDefaultConfig = () => {
        const themeColor = fromTheme("color");
        const themeFont = fromTheme("font");
        const themeText = fromTheme("text");
        const themeFontWeight = fromTheme("font-weight");
        const themeTracking = fromTheme("tracking");
        const themeLeading = fromTheme("leading");
        const themeBreakpoint = fromTheme("breakpoint");
        const themeContainer = fromTheme("container");
        const themeSpacing = fromTheme("spacing");
        const themeRadius = fromTheme("radius");
        const themeShadow = fromTheme("shadow");
        const themeInsetShadow = fromTheme("inset-shadow");
        const themeTextShadow = fromTheme("text-shadow");
        const themeDropShadow = fromTheme("drop-shadow");
        const themeBlur = fromTheme("blur");
        const themePerspective = fromTheme("perspective");
        const themeAspect = fromTheme("aspect");
        const themeEase = fromTheme("ease");
        const themeAnimate = fromTheme("animate");
        const scaleBreak = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
        const scalePosition = () => [
          "center",
          "top",
          "bottom",
          "left",
          "right",
          "top-left",
          // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
          "left-top",
          "top-right",
          // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
          "right-top",
          "bottom-right",
          // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
          "right-bottom",
          "bottom-left",
          // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
          "left-bottom"
        ];
        const scalePositionWithArbitrary = () => [...scalePosition(), isArbitraryVariable, isArbitraryValue];
        const scaleOverflow = () => ["auto", "hidden", "clip", "visible", "scroll"];
        const scaleOverscroll = () => ["auto", "contain", "none"];
        const scaleUnambiguousSpacing = () => [isArbitraryVariable, isArbitraryValue, themeSpacing];
        const scaleInset = () => [isFraction, "full", "auto", ...scaleUnambiguousSpacing()];
        const scaleGridTemplateColsRows = () => [isInteger, "none", "subgrid", isArbitraryVariable, isArbitraryValue];
        const scaleGridColRowStartAndEnd = () => ["auto", {
          span: ["full", isInteger, isArbitraryVariable, isArbitraryValue]
        }, isInteger, isArbitraryVariable, isArbitraryValue];
        const scaleGridColRowStartOrEnd = () => [isInteger, "auto", isArbitraryVariable, isArbitraryValue];
        const scaleGridAutoColsRows = () => ["auto", "min", "max", "fr", isArbitraryVariable, isArbitraryValue];
        const scaleAlignPrimaryAxis = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"];
        const scaleAlignSecondaryAxis = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"];
        const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
        const scaleSizing = () => [isFraction, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
        const scaleSizingInline = () => [themeContainer, isFraction, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...scaleUnambiguousSpacing()];
        const scaleSizingBlock = () => [isFraction, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
        const scaleColor = () => [themeColor, isArbitraryVariable, isArbitraryValue];
        const scaleBgPosition = () => [...scalePosition(), isArbitraryVariablePosition, isArbitraryPosition, {
          position: [isArbitraryVariable, isArbitraryValue]
        }];
        const scaleBgRepeat = () => ["no-repeat", {
          repeat: ["", "x", "y", "space", "round"]
        }];
        const scaleBgSize = () => ["auto", "cover", "contain", isArbitraryVariableSize, isArbitrarySize, {
          size: [isArbitraryVariable, isArbitraryValue]
        }];
        const scaleGradientStopPosition = () => [isPercent, isArbitraryVariableLength, isArbitraryLength];
        const scaleRadius = () => [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          "full",
          themeRadius,
          isArbitraryVariable,
          isArbitraryValue
        ];
        const scaleBorderWidth = () => ["", isNumber, isArbitraryVariableLength, isArbitraryLength];
        const scaleLineStyle = () => ["solid", "dashed", "dotted", "double"];
        const scaleBlendMode = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
        const scaleMaskImagePosition = () => [isNumber, isPercent, isArbitraryVariableMaskPosition, isArbitraryMaskPosition];
        const scaleBlur = () => [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          themeBlur,
          isArbitraryVariable,
          isArbitraryValue
        ];
        const scaleRotate = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
        const scaleScale = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
        const scaleSkew = () => [isNumber, isArbitraryVariable, isArbitraryValue];
        const scaleTranslate = () => [isFraction, "full", ...scaleUnambiguousSpacing()];
        return {
          cacheSize: 500,
          theme: {
            animate: ["spin", "ping", "pulse", "bounce"],
            aspect: ["video"],
            blur: [isTshirtSize],
            breakpoint: [isTshirtSize],
            color: [isAny],
            container: [isTshirtSize],
            "drop-shadow": [isTshirtSize],
            ease: ["in", "out", "in-out"],
            font: [isAnyNonArbitrary],
            "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
            "inset-shadow": [isTshirtSize],
            leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
            perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
            radius: [isTshirtSize],
            shadow: [isTshirtSize],
            spacing: ["px", isNumber],
            text: [isTshirtSize],
            "text-shadow": [isTshirtSize],
            tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
          },
          classGroups: {
            // --------------
            // --- Layout ---
            // --------------
            /**
             * Aspect Ratio
             * @see https://tailwindcss.com/docs/aspect-ratio
             */
            aspect: [{
              aspect: ["auto", "square", isFraction, isArbitraryValue, isArbitraryVariable, themeAspect]
            }],
            /**
             * Container
             * @see https://tailwindcss.com/docs/container
             * @deprecated since Tailwind CSS v4.0.0
             */
            container: ["container"],
            /**
             * Container Type
             * @see https://tailwindcss.com/docs/responsive-design#container-queries
             */
            "container-type": [{
              "@container": ["", "normal", "size", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Container Name
             * @see https://tailwindcss.com/docs/responsive-design#named-containers
             */
            "container-named": [isNamedContainerQuery],
            /**
             * Columns
             * @see https://tailwindcss.com/docs/columns
             */
            columns: [{
              columns: [isNumber, "auto", isArbitraryValue, isArbitraryVariable, themeContainer]
            }],
            /**
             * Break After
             * @see https://tailwindcss.com/docs/break-after
             */
            "break-after": [{
              "break-after": scaleBreak()
            }],
            /**
             * Break Before
             * @see https://tailwindcss.com/docs/break-before
             */
            "break-before": [{
              "break-before": scaleBreak()
            }],
            /**
             * Break Inside
             * @see https://tailwindcss.com/docs/break-inside
             */
            "break-inside": [{
              "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            /**
             * Box Decoration Break
             * @see https://tailwindcss.com/docs/box-decoration-break
             */
            "box-decoration": [{
              "box-decoration": ["slice", "clone"]
            }],
            /**
             * Box Sizing
             * @see https://tailwindcss.com/docs/box-sizing
             */
            box: [{
              box: ["border", "content"]
            }],
            /**
             * Display
             * @see https://tailwindcss.com/docs/display
             */
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            /**
             * Screen Reader Only
             * @see https://tailwindcss.com/docs/display#screen-reader-only
             */
            sr: ["sr-only"],
            /**
             * Not Screen Reader Only
             * @see https://tailwindcss.com/docs/display#screen-reader-only
             */
            "not-sr": ["not-sr-only"],
            /**
             * Floats
             * @see https://tailwindcss.com/docs/float
             */
            float: [{
              float: ["right", "left", "none", "start", "end"]
            }],
            /**
             * Clear
             * @see https://tailwindcss.com/docs/clear
             */
            clear: [{
              clear: ["left", "right", "both", "none", "start", "end"]
            }],
            /**
             * Isolation
             * @see https://tailwindcss.com/docs/isolation
             */
            isolation: ["isolate", "isolation-auto"],
            /**
             * Object Fit
             * @see https://tailwindcss.com/docs/object-fit
             */
            "object-fit": [{
              object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            /**
             * Object Position
             * @see https://tailwindcss.com/docs/object-position
             */
            "object-position": [{
              object: scalePositionWithArbitrary()
            }],
            /**
             * Overflow
             * @see https://tailwindcss.com/docs/overflow
             */
            overflow: [{
              overflow: scaleOverflow()
            }],
            /**
             * Overflow X
             * @see https://tailwindcss.com/docs/overflow
             */
            "overflow-x": [{
              "overflow-x": scaleOverflow()
            }],
            /**
             * Overflow Y
             * @see https://tailwindcss.com/docs/overflow
             */
            "overflow-y": [{
              "overflow-y": scaleOverflow()
            }],
            /**
             * Overscroll Behavior
             * @see https://tailwindcss.com/docs/overscroll-behavior
             */
            overscroll: [{
              overscroll: scaleOverscroll()
            }],
            /**
             * Overscroll Behavior X
             * @see https://tailwindcss.com/docs/overscroll-behavior
             */
            "overscroll-x": [{
              "overscroll-x": scaleOverscroll()
            }],
            /**
             * Overscroll Behavior Y
             * @see https://tailwindcss.com/docs/overscroll-behavior
             */
            "overscroll-y": [{
              "overscroll-y": scaleOverscroll()
            }],
            /**
             * Position
             * @see https://tailwindcss.com/docs/position
             */
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            /**
             * Inset
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            inset: [{
              inset: scaleInset()
            }],
            /**
             * Inset Inline
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            "inset-x": [{
              "inset-x": scaleInset()
            }],
            /**
             * Inset Block
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            "inset-y": [{
              "inset-y": scaleInset()
            }],
            /**
             * Inset Inline Start
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             * @todo class group will be renamed to `inset-s` in next major release
             */
            start: [{
              "inset-s": scaleInset(),
              /**
               * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
               * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
               */
              start: scaleInset()
            }],
            /**
             * Inset Inline End
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             * @todo class group will be renamed to `inset-e` in next major release
             */
            end: [{
              "inset-e": scaleInset(),
              /**
               * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
               * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
               */
              end: scaleInset()
            }],
            /**
             * Inset Block Start
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            "inset-bs": [{
              "inset-bs": scaleInset()
            }],
            /**
             * Inset Block End
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            "inset-be": [{
              "inset-be": scaleInset()
            }],
            /**
             * Top
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            top: [{
              top: scaleInset()
            }],
            /**
             * Right
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            right: [{
              right: scaleInset()
            }],
            /**
             * Bottom
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            bottom: [{
              bottom: scaleInset()
            }],
            /**
             * Left
             * @see https://tailwindcss.com/docs/top-right-bottom-left
             */
            left: [{
              left: scaleInset()
            }],
            /**
             * Visibility
             * @see https://tailwindcss.com/docs/visibility
             */
            visibility: ["visible", "invisible", "collapse"],
            /**
             * Z-Index
             * @see https://tailwindcss.com/docs/z-index
             */
            z: [{
              z: [isInteger, "auto", isArbitraryVariable, isArbitraryValue]
            }],
            // ------------------------
            // --- Flexbox and Grid ---
            // ------------------------
            /**
             * Flex Basis
             * @see https://tailwindcss.com/docs/flex-basis
             */
            basis: [{
              basis: [isFraction, "full", "auto", themeContainer, ...scaleUnambiguousSpacing()]
            }],
            /**
             * Flex Direction
             * @see https://tailwindcss.com/docs/flex-direction
             */
            "flex-direction": [{
              flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            /**
             * Flex Wrap
             * @see https://tailwindcss.com/docs/flex-wrap
             */
            "flex-wrap": [{
              flex: ["nowrap", "wrap", "wrap-reverse"]
            }],
            /**
             * Flex
             * @see https://tailwindcss.com/docs/flex
             */
            flex: [{
              flex: [isNumber, isFraction, "auto", "initial", "none", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Flex Grow
             * @see https://tailwindcss.com/docs/flex-grow
             */
            grow: [{
              grow: ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Flex Shrink
             * @see https://tailwindcss.com/docs/flex-shrink
             */
            shrink: [{
              shrink: ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Order
             * @see https://tailwindcss.com/docs/order
             */
            order: [{
              order: [isInteger, "first", "last", "none", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Grid Template Columns
             * @see https://tailwindcss.com/docs/grid-template-columns
             */
            "grid-cols": [{
              "grid-cols": scaleGridTemplateColsRows()
            }],
            /**
             * Grid Column Start / End
             * @see https://tailwindcss.com/docs/grid-column
             */
            "col-start-end": [{
              col: scaleGridColRowStartAndEnd()
            }],
            /**
             * Grid Column Start
             * @see https://tailwindcss.com/docs/grid-column
             */
            "col-start": [{
              "col-start": scaleGridColRowStartOrEnd()
            }],
            /**
             * Grid Column End
             * @see https://tailwindcss.com/docs/grid-column
             */
            "col-end": [{
              "col-end": scaleGridColRowStartOrEnd()
            }],
            /**
             * Grid Template Rows
             * @see https://tailwindcss.com/docs/grid-template-rows
             */
            "grid-rows": [{
              "grid-rows": scaleGridTemplateColsRows()
            }],
            /**
             * Grid Row Start / End
             * @see https://tailwindcss.com/docs/grid-row
             */
            "row-start-end": [{
              row: scaleGridColRowStartAndEnd()
            }],
            /**
             * Grid Row Start
             * @see https://tailwindcss.com/docs/grid-row
             */
            "row-start": [{
              "row-start": scaleGridColRowStartOrEnd()
            }],
            /**
             * Grid Row End
             * @see https://tailwindcss.com/docs/grid-row
             */
            "row-end": [{
              "row-end": scaleGridColRowStartOrEnd()
            }],
            /**
             * Grid Auto Flow
             * @see https://tailwindcss.com/docs/grid-auto-flow
             */
            "grid-flow": [{
              "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            /**
             * Grid Auto Columns
             * @see https://tailwindcss.com/docs/grid-auto-columns
             */
            "auto-cols": [{
              "auto-cols": scaleGridAutoColsRows()
            }],
            /**
             * Grid Auto Rows
             * @see https://tailwindcss.com/docs/grid-auto-rows
             */
            "auto-rows": [{
              "auto-rows": scaleGridAutoColsRows()
            }],
            /**
             * Gap
             * @see https://tailwindcss.com/docs/gap
             */
            gap: [{
              gap: scaleUnambiguousSpacing()
            }],
            /**
             * Gap X
             * @see https://tailwindcss.com/docs/gap
             */
            "gap-x": [{
              "gap-x": scaleUnambiguousSpacing()
            }],
            /**
             * Gap Y
             * @see https://tailwindcss.com/docs/gap
             */
            "gap-y": [{
              "gap-y": scaleUnambiguousSpacing()
            }],
            /**
             * Justify Content
             * @see https://tailwindcss.com/docs/justify-content
             */
            "justify-content": [{
              justify: [...scaleAlignPrimaryAxis(), "normal"]
            }],
            /**
             * Justify Items
             * @see https://tailwindcss.com/docs/justify-items
             */
            "justify-items": [{
              "justify-items": [...scaleAlignSecondaryAxis(), "normal"]
            }],
            /**
             * Justify Self
             * @see https://tailwindcss.com/docs/justify-self
             */
            "justify-self": [{
              "justify-self": ["auto", ...scaleAlignSecondaryAxis()]
            }],
            /**
             * Align Content
             * @see https://tailwindcss.com/docs/align-content
             */
            "align-content": [{
              content: ["normal", ...scaleAlignPrimaryAxis()]
            }],
            /**
             * Align Items
             * @see https://tailwindcss.com/docs/align-items
             */
            "align-items": [{
              items: [...scaleAlignSecondaryAxis(), {
                baseline: ["", "last"]
              }]
            }],
            /**
             * Align Self
             * @see https://tailwindcss.com/docs/align-self
             */
            "align-self": [{
              self: ["auto", ...scaleAlignSecondaryAxis(), {
                baseline: ["", "last"]
              }]
            }],
            /**
             * Place Content
             * @see https://tailwindcss.com/docs/place-content
             */
            "place-content": [{
              "place-content": scaleAlignPrimaryAxis()
            }],
            /**
             * Place Items
             * @see https://tailwindcss.com/docs/place-items
             */
            "place-items": [{
              "place-items": [...scaleAlignSecondaryAxis(), "baseline"]
            }],
            /**
             * Place Self
             * @see https://tailwindcss.com/docs/place-self
             */
            "place-self": [{
              "place-self": ["auto", ...scaleAlignSecondaryAxis()]
            }],
            // Spacing
            /**
             * Padding
             * @see https://tailwindcss.com/docs/padding
             */
            p: [{
              p: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Inline
             * @see https://tailwindcss.com/docs/padding
             */
            px: [{
              px: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Block
             * @see https://tailwindcss.com/docs/padding
             */
            py: [{
              py: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Inline Start
             * @see https://tailwindcss.com/docs/padding
             */
            ps: [{
              ps: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Inline End
             * @see https://tailwindcss.com/docs/padding
             */
            pe: [{
              pe: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Block Start
             * @see https://tailwindcss.com/docs/padding
             */
            pbs: [{
              pbs: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Block End
             * @see https://tailwindcss.com/docs/padding
             */
            pbe: [{
              pbe: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Top
             * @see https://tailwindcss.com/docs/padding
             */
            pt: [{
              pt: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Right
             * @see https://tailwindcss.com/docs/padding
             */
            pr: [{
              pr: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Bottom
             * @see https://tailwindcss.com/docs/padding
             */
            pb: [{
              pb: scaleUnambiguousSpacing()
            }],
            /**
             * Padding Left
             * @see https://tailwindcss.com/docs/padding
             */
            pl: [{
              pl: scaleUnambiguousSpacing()
            }],
            /**
             * Margin
             * @see https://tailwindcss.com/docs/margin
             */
            m: [{
              m: scaleMargin()
            }],
            /**
             * Margin Inline
             * @see https://tailwindcss.com/docs/margin
             */
            mx: [{
              mx: scaleMargin()
            }],
            /**
             * Margin Block
             * @see https://tailwindcss.com/docs/margin
             */
            my: [{
              my: scaleMargin()
            }],
            /**
             * Margin Inline Start
             * @see https://tailwindcss.com/docs/margin
             */
            ms: [{
              ms: scaleMargin()
            }],
            /**
             * Margin Inline End
             * @see https://tailwindcss.com/docs/margin
             */
            me: [{
              me: scaleMargin()
            }],
            /**
             * Margin Block Start
             * @see https://tailwindcss.com/docs/margin
             */
            mbs: [{
              mbs: scaleMargin()
            }],
            /**
             * Margin Block End
             * @see https://tailwindcss.com/docs/margin
             */
            mbe: [{
              mbe: scaleMargin()
            }],
            /**
             * Margin Top
             * @see https://tailwindcss.com/docs/margin
             */
            mt: [{
              mt: scaleMargin()
            }],
            /**
             * Margin Right
             * @see https://tailwindcss.com/docs/margin
             */
            mr: [{
              mr: scaleMargin()
            }],
            /**
             * Margin Bottom
             * @see https://tailwindcss.com/docs/margin
             */
            mb: [{
              mb: scaleMargin()
            }],
            /**
             * Margin Left
             * @see https://tailwindcss.com/docs/margin
             */
            ml: [{
              ml: scaleMargin()
            }],
            /**
             * Space Between X
             * @see https://tailwindcss.com/docs/margin#adding-space-between-children
             */
            "space-x": [{
              "space-x": scaleUnambiguousSpacing()
            }],
            /**
             * Space Between X Reverse
             * @see https://tailwindcss.com/docs/margin#adding-space-between-children
             */
            "space-x-reverse": ["space-x-reverse"],
            /**
             * Space Between Y
             * @see https://tailwindcss.com/docs/margin#adding-space-between-children
             */
            "space-y": [{
              "space-y": scaleUnambiguousSpacing()
            }],
            /**
             * Space Between Y Reverse
             * @see https://tailwindcss.com/docs/margin#adding-space-between-children
             */
            "space-y-reverse": ["space-y-reverse"],
            // --------------
            // --- Sizing ---
            // --------------
            /**
             * Size
             * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
             */
            size: [{
              size: scaleSizing()
            }],
            /**
             * Inline Size
             * @see https://tailwindcss.com/docs/inline-size
             */
            "inline-size": [{
              inline: ["auto", ...scaleSizingInline()]
            }],
            /**
             * Min-Inline Size
             * @see https://tailwindcss.com/docs/min-inline-size
             */
            "min-inline-size": [{
              "min-inline": ["auto", ...scaleSizingInline()]
            }],
            /**
             * Max-Inline Size
             * @see https://tailwindcss.com/docs/max-inline-size
             */
            "max-inline-size": [{
              "max-inline": ["none", ...scaleSizingInline()]
            }],
            /**
             * Block Size
             * @see https://tailwindcss.com/docs/block-size
             */
            "block-size": [{
              block: ["auto", ...scaleSizingBlock()]
            }],
            /**
             * Min-Block Size
             * @see https://tailwindcss.com/docs/min-block-size
             */
            "min-block-size": [{
              "min-block": ["auto", ...scaleSizingBlock()]
            }],
            /**
             * Max-Block Size
             * @see https://tailwindcss.com/docs/max-block-size
             */
            "max-block-size": [{
              "max-block": ["none", ...scaleSizingBlock()]
            }],
            /**
             * Width
             * @see https://tailwindcss.com/docs/width
             */
            w: [{
              w: [themeContainer, "screen", ...scaleSizing()]
            }],
            /**
             * Min-Width
             * @see https://tailwindcss.com/docs/min-width
             */
            "min-w": [{
              "min-w": [
                themeContainer,
                "screen",
                /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
                "none",
                ...scaleSizing()
              ]
            }],
            /**
             * Max-Width
             * @see https://tailwindcss.com/docs/max-width
             */
            "max-w": [{
              "max-w": [
                themeContainer,
                "screen",
                "none",
                /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
                "prose",
                /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
                {
                  screen: [themeBreakpoint]
                },
                ...scaleSizing()
              ]
            }],
            /**
             * Height
             * @see https://tailwindcss.com/docs/height
             */
            h: [{
              h: ["screen", "lh", ...scaleSizing()]
            }],
            /**
             * Min-Height
             * @see https://tailwindcss.com/docs/min-height
             */
            "min-h": [{
              "min-h": ["screen", "lh", "none", ...scaleSizing()]
            }],
            /**
             * Max-Height
             * @see https://tailwindcss.com/docs/max-height
             */
            "max-h": [{
              "max-h": ["screen", "lh", "none", ...scaleSizing()]
            }],
            // ------------------
            // --- Typography ---
            // ------------------
            /**
             * Font Size
             * @see https://tailwindcss.com/docs/font-size
             */
            "font-size": [{
              text: ["base", themeText, isArbitraryVariableLength, isArbitraryLength]
            }],
            /**
             * Font Smoothing
             * @see https://tailwindcss.com/docs/font-smoothing
             */
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            /**
             * Font Style
             * @see https://tailwindcss.com/docs/font-style
             */
            "font-style": ["italic", "not-italic"],
            /**
             * Font Weight
             * @see https://tailwindcss.com/docs/font-weight
             */
            "font-weight": [{
              font: [themeFontWeight, isArbitraryVariableWeight, isArbitraryWeight]
            }],
            /**
             * Font Stretch
             * @see https://tailwindcss.com/docs/font-stretch
             */
            "font-stretch": [{
              "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", isPercent, isArbitraryValue]
            }],
            /**
             * Font Family
             * @see https://tailwindcss.com/docs/font-family
             */
            "font-family": [{
              font: [isArbitraryVariableFamilyName, isArbitraryFamilyName, themeFont]
            }],
            /**
             * Font Feature Settings
             * @see https://tailwindcss.com/docs/font-feature-settings
             */
            "font-features": [{
              "font-features": [isArbitraryValue]
            }],
            /**
             * Font Variant Numeric
             * @see https://tailwindcss.com/docs/font-variant-numeric
             */
            "fvn-normal": ["normal-nums"],
            /**
             * Font Variant Numeric
             * @see https://tailwindcss.com/docs/font-variant-numeric
             */
            "fvn-ordinal": ["ordinal"],
            /**
             * Font Variant Numeric
             * @see https://tailwindcss.com/docs/font-variant-numeric
             */
            "fvn-slashed-zero": ["slashed-zero"],
            /**
             * Font Variant Numeric
             * @see https://tailwindcss.com/docs/font-variant-numeric
             */
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            /**
             * Font Variant Numeric
             * @see https://tailwindcss.com/docs/font-variant-numeric
             */
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            /**
             * Font Variant Numeric
             * @see https://tailwindcss.com/docs/font-variant-numeric
             */
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            /**
             * Letter Spacing
             * @see https://tailwindcss.com/docs/letter-spacing
             */
            tracking: [{
              tracking: [themeTracking, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Line Clamp
             * @see https://tailwindcss.com/docs/line-clamp
             */
            "line-clamp": [{
              "line-clamp": [isNumber, "none", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Line Height
             * @see https://tailwindcss.com/docs/line-height
             */
            leading: [{
              leading: [
                "none",
                /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
                themeLeading,
                ...scaleUnambiguousSpacing()
              ]
            }],
            /**
             * List Style Image
             * @see https://tailwindcss.com/docs/list-style-image
             */
            "list-image": [{
              "list-image": ["none", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * List Style Position
             * @see https://tailwindcss.com/docs/list-style-position
             */
            "list-style-position": [{
              list: ["inside", "outside"]
            }],
            /**
             * List Style Type
             * @see https://tailwindcss.com/docs/list-style-type
             */
            "list-style-type": [{
              list: ["disc", "decimal", "none", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Text Alignment
             * @see https://tailwindcss.com/docs/text-align
             */
            "text-alignment": [{
              text: ["left", "center", "right", "justify", "start", "end"]
            }],
            /**
             * Placeholder Color
             * @deprecated since Tailwind CSS v3.0.0
             * @see https://v3.tailwindcss.com/docs/placeholder-color
             */
            "placeholder-color": [{
              placeholder: scaleColor()
            }],
            /**
             * Text Color
             * @see https://tailwindcss.com/docs/text-color
             */
            "text-color": [{
              text: scaleColor()
            }],
            /**
             * Text Decoration
             * @see https://tailwindcss.com/docs/text-decoration
             */
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            /**
             * Text Decoration Style
             * @see https://tailwindcss.com/docs/text-decoration-style
             */
            "text-decoration-style": [{
              decoration: [...scaleLineStyle(), "wavy"]
            }],
            /**
             * Text Decoration Thickness
             * @see https://tailwindcss.com/docs/text-decoration-thickness
             */
            "text-decoration-thickness": [{
              decoration: [isNumber, "from-font", "auto", isArbitraryVariableLength, isArbitraryVariablePosition, isArbitraryLength]
            }],
            /**
             * Text Decoration Color
             * @see https://tailwindcss.com/docs/text-decoration-color
             */
            "text-decoration-color": [{
              decoration: scaleColor()
            }],
            /**
             * Text Underline Offset
             * @see https://tailwindcss.com/docs/text-underline-offset
             */
            "underline-offset": [{
              "underline-offset": [isNumber, "auto", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Text Transform
             * @see https://tailwindcss.com/docs/text-transform
             */
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            /**
             * Text Overflow
             * @see https://tailwindcss.com/docs/text-overflow
             */
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            /**
             * Text Wrap
             * @see https://tailwindcss.com/docs/text-wrap
             */
            "text-wrap": [{
              text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            /**
             * Text Indent
             * @see https://tailwindcss.com/docs/text-indent
             */
            indent: [{
              indent: scaleUnambiguousSpacing()
            }],
            /**
             * Tab Size
             * @see https://tailwindcss.com/docs/tab-size
             */
            "tab-size": [{
              tab: [isInteger, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Vertical Alignment
             * @see https://tailwindcss.com/docs/vertical-align
             */
            "vertical-align": [{
              align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Whitespace
             * @see https://tailwindcss.com/docs/whitespace
             */
            whitespace: [{
              whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            /**
             * Word Break
             * @see https://tailwindcss.com/docs/word-break
             */
            break: [{
              break: ["normal", "words", "all", "keep"]
            }],
            /**
             * Overflow Wrap
             * @see https://tailwindcss.com/docs/overflow-wrap
             */
            wrap: [{
              wrap: ["break-word", "anywhere", "normal"]
            }],
            /**
             * Hyphens
             * @see https://tailwindcss.com/docs/hyphens
             */
            hyphens: [{
              hyphens: ["none", "manual", "auto"]
            }],
            /**
             * Content
             * @see https://tailwindcss.com/docs/content
             */
            content: [{
              content: ["none", isArbitraryVariable, isArbitraryValue]
            }],
            // -------------------
            // --- Backgrounds ---
            // -------------------
            /**
             * Background Attachment
             * @see https://tailwindcss.com/docs/background-attachment
             */
            "bg-attachment": [{
              bg: ["fixed", "local", "scroll"]
            }],
            /**
             * Background Clip
             * @see https://tailwindcss.com/docs/background-clip
             */
            "bg-clip": [{
              "bg-clip": ["border", "padding", "content", "text"]
            }],
            /**
             * Background Origin
             * @see https://tailwindcss.com/docs/background-origin
             */
            "bg-origin": [{
              "bg-origin": ["border", "padding", "content"]
            }],
            /**
             * Background Position
             * @see https://tailwindcss.com/docs/background-position
             */
            "bg-position": [{
              bg: scaleBgPosition()
            }],
            /**
             * Background Repeat
             * @see https://tailwindcss.com/docs/background-repeat
             */
            "bg-repeat": [{
              bg: scaleBgRepeat()
            }],
            /**
             * Background Size
             * @see https://tailwindcss.com/docs/background-size
             */
            "bg-size": [{
              bg: scaleBgSize()
            }],
            /**
             * Background Image
             * @see https://tailwindcss.com/docs/background-image
             */
            "bg-image": [{
              bg: ["none", {
                linear: [{
                  to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, isInteger, isArbitraryVariable, isArbitraryValue],
                radial: ["", isArbitraryVariable, isArbitraryValue],
                conic: ["", isInteger, isArbitraryVariable, isArbitraryValue]
              }, isArbitraryVariableImage, isArbitraryImage]
            }],
            /**
             * Background Color
             * @see https://tailwindcss.com/docs/background-color
             */
            "bg-color": [{
              bg: scaleColor()
            }],
            /**
             * Gradient Color Stops From Position
             * @see https://tailwindcss.com/docs/gradient-color-stops
             */
            "gradient-from-pos": [{
              from: scaleGradientStopPosition()
            }],
            /**
             * Gradient Color Stops Via Position
             * @see https://tailwindcss.com/docs/gradient-color-stops
             */
            "gradient-via-pos": [{
              via: scaleGradientStopPosition()
            }],
            /**
             * Gradient Color Stops To Position
             * @see https://tailwindcss.com/docs/gradient-color-stops
             */
            "gradient-to-pos": [{
              to: scaleGradientStopPosition()
            }],
            /**
             * Gradient Color Stops From
             * @see https://tailwindcss.com/docs/gradient-color-stops
             */
            "gradient-from": [{
              from: scaleColor()
            }],
            /**
             * Gradient Color Stops Via
             * @see https://tailwindcss.com/docs/gradient-color-stops
             */
            "gradient-via": [{
              via: scaleColor()
            }],
            /**
             * Gradient Color Stops To
             * @see https://tailwindcss.com/docs/gradient-color-stops
             */
            "gradient-to": [{
              to: scaleColor()
            }],
            // ---------------
            // --- Borders ---
            // ---------------
            /**
             * Border Radius
             * @see https://tailwindcss.com/docs/border-radius
             */
            rounded: [{
              rounded: scaleRadius()
            }],
            /**
             * Border Radius Start
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-s": [{
              "rounded-s": scaleRadius()
            }],
            /**
             * Border Radius End
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-e": [{
              "rounded-e": scaleRadius()
            }],
            /**
             * Border Radius Top
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-t": [{
              "rounded-t": scaleRadius()
            }],
            /**
             * Border Radius Right
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-r": [{
              "rounded-r": scaleRadius()
            }],
            /**
             * Border Radius Bottom
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-b": [{
              "rounded-b": scaleRadius()
            }],
            /**
             * Border Radius Left
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-l": [{
              "rounded-l": scaleRadius()
            }],
            /**
             * Border Radius Start Start
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-ss": [{
              "rounded-ss": scaleRadius()
            }],
            /**
             * Border Radius Start End
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-se": [{
              "rounded-se": scaleRadius()
            }],
            /**
             * Border Radius End End
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-ee": [{
              "rounded-ee": scaleRadius()
            }],
            /**
             * Border Radius End Start
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-es": [{
              "rounded-es": scaleRadius()
            }],
            /**
             * Border Radius Top Left
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-tl": [{
              "rounded-tl": scaleRadius()
            }],
            /**
             * Border Radius Top Right
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-tr": [{
              "rounded-tr": scaleRadius()
            }],
            /**
             * Border Radius Bottom Right
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-br": [{
              "rounded-br": scaleRadius()
            }],
            /**
             * Border Radius Bottom Left
             * @see https://tailwindcss.com/docs/border-radius
             */
            "rounded-bl": [{
              "rounded-bl": scaleRadius()
            }],
            /**
             * Border Width
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w": [{
              border: scaleBorderWidth()
            }],
            /**
             * Border Width Inline
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-x": [{
              "border-x": scaleBorderWidth()
            }],
            /**
             * Border Width Block
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-y": [{
              "border-y": scaleBorderWidth()
            }],
            /**
             * Border Width Inline Start
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-s": [{
              "border-s": scaleBorderWidth()
            }],
            /**
             * Border Width Inline End
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-e": [{
              "border-e": scaleBorderWidth()
            }],
            /**
             * Border Width Block Start
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-bs": [{
              "border-bs": scaleBorderWidth()
            }],
            /**
             * Border Width Block End
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-be": [{
              "border-be": scaleBorderWidth()
            }],
            /**
             * Border Width Top
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-t": [{
              "border-t": scaleBorderWidth()
            }],
            /**
             * Border Width Right
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-r": [{
              "border-r": scaleBorderWidth()
            }],
            /**
             * Border Width Bottom
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-b": [{
              "border-b": scaleBorderWidth()
            }],
            /**
             * Border Width Left
             * @see https://tailwindcss.com/docs/border-width
             */
            "border-w-l": [{
              "border-l": scaleBorderWidth()
            }],
            /**
             * Divide Width X
             * @see https://tailwindcss.com/docs/border-width#between-children
             */
            "divide-x": [{
              "divide-x": scaleBorderWidth()
            }],
            /**
             * Divide Width X Reverse
             * @see https://tailwindcss.com/docs/border-width#between-children
             */
            "divide-x-reverse": ["divide-x-reverse"],
            /**
             * Divide Width Y
             * @see https://tailwindcss.com/docs/border-width#between-children
             */
            "divide-y": [{
              "divide-y": scaleBorderWidth()
            }],
            /**
             * Divide Width Y Reverse
             * @see https://tailwindcss.com/docs/border-width#between-children
             */
            "divide-y-reverse": ["divide-y-reverse"],
            /**
             * Border Style
             * @see https://tailwindcss.com/docs/border-style
             */
            "border-style": [{
              border: [...scaleLineStyle(), "hidden", "none"]
            }],
            /**
             * Divide Style
             * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
             */
            "divide-style": [{
              divide: [...scaleLineStyle(), "hidden", "none"]
            }],
            /**
             * Border Color
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color": [{
              border: scaleColor()
            }],
            /**
             * Border Color Inline
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-x": [{
              "border-x": scaleColor()
            }],
            /**
             * Border Color Block
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-y": [{
              "border-y": scaleColor()
            }],
            /**
             * Border Color Inline Start
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-s": [{
              "border-s": scaleColor()
            }],
            /**
             * Border Color Inline End
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-e": [{
              "border-e": scaleColor()
            }],
            /**
             * Border Color Block Start
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-bs": [{
              "border-bs": scaleColor()
            }],
            /**
             * Border Color Block End
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-be": [{
              "border-be": scaleColor()
            }],
            /**
             * Border Color Top
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-t": [{
              "border-t": scaleColor()
            }],
            /**
             * Border Color Right
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-r": [{
              "border-r": scaleColor()
            }],
            /**
             * Border Color Bottom
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-b": [{
              "border-b": scaleColor()
            }],
            /**
             * Border Color Left
             * @see https://tailwindcss.com/docs/border-color
             */
            "border-color-l": [{
              "border-l": scaleColor()
            }],
            /**
             * Divide Color
             * @see https://tailwindcss.com/docs/divide-color
             */
            "divide-color": [{
              divide: scaleColor()
            }],
            /**
             * Outline Style
             * @see https://tailwindcss.com/docs/outline-style
             */
            "outline-style": [{
              outline: [...scaleLineStyle(), "none", "hidden"]
            }],
            /**
             * Outline Offset
             * @see https://tailwindcss.com/docs/outline-offset
             */
            "outline-offset": [{
              "outline-offset": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Outline Width
             * @see https://tailwindcss.com/docs/outline-width
             */
            "outline-w": [{
              outline: ["", isNumber, isArbitraryVariableLength, isArbitraryLength]
            }],
            /**
             * Outline Color
             * @see https://tailwindcss.com/docs/outline-color
             */
            "outline-color": [{
              outline: scaleColor()
            }],
            // ---------------
            // --- Effects ---
            // ---------------
            /**
             * Box Shadow
             * @see https://tailwindcss.com/docs/box-shadow
             */
            shadow: [{
              shadow: [
                // Deprecated since Tailwind CSS v4.0.0
                "",
                // Deprecated since Tailwind CSS v4.0.0
                "inner",
                "none",
                themeShadow,
                isArbitraryVariableShadow,
                isArbitraryShadow
              ]
            }],
            /**
             * Box Shadow Color
             * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
             */
            "shadow-color": [{
              shadow: scaleColor()
            }],
            /**
             * Inset Box Shadow
             * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
             */
            "inset-shadow": [{
              "inset-shadow": ["none", themeInsetShadow, isArbitraryVariableShadow, isArbitraryShadow]
            }],
            /**
             * Inset Box Shadow Color
             * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
             */
            "inset-shadow-color": [{
              "inset-shadow": scaleColor()
            }],
            /**
             * Ring Width
             * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
             */
            "ring-w": [{
              ring: scaleBorderWidth()
            }],
            /**
             * Ring Width Inset
             * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
             * @deprecated since Tailwind CSS v4.0.0
             * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
             */
            "ring-w-inset": ["ring-inset"],
            /**
             * Ring Color
             * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
             */
            "ring-color": [{
              ring: scaleColor()
            }],
            /**
             * Ring Offset Width
             * @see https://v3.tailwindcss.com/docs/ring-offset-width
             * @deprecated since Tailwind CSS v4.0.0
             * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
             */
            "ring-offset-w": [{
              "ring-offset": [isNumber, isArbitraryLength]
            }],
            /**
             * Ring Offset Color
             * @see https://v3.tailwindcss.com/docs/ring-offset-color
             * @deprecated since Tailwind CSS v4.0.0
             * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
             */
            "ring-offset-color": [{
              "ring-offset": scaleColor()
            }],
            /**
             * Inset Ring Width
             * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
             */
            "inset-ring-w": [{
              "inset-ring": scaleBorderWidth()
            }],
            /**
             * Inset Ring Color
             * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
             */
            "inset-ring-color": [{
              "inset-ring": scaleColor()
            }],
            /**
             * Text Shadow
             * @see https://tailwindcss.com/docs/text-shadow
             */
            "text-shadow": [{
              "text-shadow": ["none", themeTextShadow, isArbitraryVariableShadow, isArbitraryShadow]
            }],
            /**
             * Text Shadow Color
             * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
             */
            "text-shadow-color": [{
              "text-shadow": scaleColor()
            }],
            /**
             * Opacity
             * @see https://tailwindcss.com/docs/opacity
             */
            opacity: [{
              opacity: [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Mix Blend Mode
             * @see https://tailwindcss.com/docs/mix-blend-mode
             */
            "mix-blend": [{
              "mix-blend": [...scaleBlendMode(), "plus-darker", "plus-lighter"]
            }],
            /**
             * Background Blend Mode
             * @see https://tailwindcss.com/docs/background-blend-mode
             */
            "bg-blend": [{
              "bg-blend": scaleBlendMode()
            }],
            /**
             * Mask Clip
             * @see https://tailwindcss.com/docs/mask-clip
             */
            "mask-clip": [{
              "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
            }, "mask-no-clip"],
            /**
             * Mask Composite
             * @see https://tailwindcss.com/docs/mask-composite
             */
            "mask-composite": [{
              mask: ["add", "subtract", "intersect", "exclude"]
            }],
            /**
             * Mask Image
             * @see https://tailwindcss.com/docs/mask-image
             */
            "mask-image-linear-pos": [{
              "mask-linear": [isNumber]
            }],
            "mask-image-linear-from-pos": [{
              "mask-linear-from": scaleMaskImagePosition()
            }],
            "mask-image-linear-to-pos": [{
              "mask-linear-to": scaleMaskImagePosition()
            }],
            "mask-image-linear-from-color": [{
              "mask-linear-from": scaleColor()
            }],
            "mask-image-linear-to-color": [{
              "mask-linear-to": scaleColor()
            }],
            "mask-image-t-from-pos": [{
              "mask-t-from": scaleMaskImagePosition()
            }],
            "mask-image-t-to-pos": [{
              "mask-t-to": scaleMaskImagePosition()
            }],
            "mask-image-t-from-color": [{
              "mask-t-from": scaleColor()
            }],
            "mask-image-t-to-color": [{
              "mask-t-to": scaleColor()
            }],
            "mask-image-r-from-pos": [{
              "mask-r-from": scaleMaskImagePosition()
            }],
            "mask-image-r-to-pos": [{
              "mask-r-to": scaleMaskImagePosition()
            }],
            "mask-image-r-from-color": [{
              "mask-r-from": scaleColor()
            }],
            "mask-image-r-to-color": [{
              "mask-r-to": scaleColor()
            }],
            "mask-image-b-from-pos": [{
              "mask-b-from": scaleMaskImagePosition()
            }],
            "mask-image-b-to-pos": [{
              "mask-b-to": scaleMaskImagePosition()
            }],
            "mask-image-b-from-color": [{
              "mask-b-from": scaleColor()
            }],
            "mask-image-b-to-color": [{
              "mask-b-to": scaleColor()
            }],
            "mask-image-l-from-pos": [{
              "mask-l-from": scaleMaskImagePosition()
            }],
            "mask-image-l-to-pos": [{
              "mask-l-to": scaleMaskImagePosition()
            }],
            "mask-image-l-from-color": [{
              "mask-l-from": scaleColor()
            }],
            "mask-image-l-to-color": [{
              "mask-l-to": scaleColor()
            }],
            "mask-image-x-from-pos": [{
              "mask-x-from": scaleMaskImagePosition()
            }],
            "mask-image-x-to-pos": [{
              "mask-x-to": scaleMaskImagePosition()
            }],
            "mask-image-x-from-color": [{
              "mask-x-from": scaleColor()
            }],
            "mask-image-x-to-color": [{
              "mask-x-to": scaleColor()
            }],
            "mask-image-y-from-pos": [{
              "mask-y-from": scaleMaskImagePosition()
            }],
            "mask-image-y-to-pos": [{
              "mask-y-to": scaleMaskImagePosition()
            }],
            "mask-image-y-from-color": [{
              "mask-y-from": scaleColor()
            }],
            "mask-image-y-to-color": [{
              "mask-y-to": scaleColor()
            }],
            "mask-image-radial": [{
              "mask-radial": [isArbitraryVariable, isArbitraryValue]
            }],
            "mask-image-radial-from-pos": [{
              "mask-radial-from": scaleMaskImagePosition()
            }],
            "mask-image-radial-to-pos": [{
              "mask-radial-to": scaleMaskImagePosition()
            }],
            "mask-image-radial-from-color": [{
              "mask-radial-from": scaleColor()
            }],
            "mask-image-radial-to-color": [{
              "mask-radial-to": scaleColor()
            }],
            "mask-image-radial-shape": [{
              mask: ["circle", "ellipse"]
            }],
            "mask-image-radial-size": [{
              "mask-radial": [{
                closest: ["side", "corner"],
                farthest: ["side", "corner"]
              }]
            }],
            "mask-image-radial-pos": [{
              "mask-radial-at": scalePosition()
            }],
            "mask-image-conic-pos": [{
              "mask-conic": [isNumber]
            }],
            "mask-image-conic-from-pos": [{
              "mask-conic-from": scaleMaskImagePosition()
            }],
            "mask-image-conic-to-pos": [{
              "mask-conic-to": scaleMaskImagePosition()
            }],
            "mask-image-conic-from-color": [{
              "mask-conic-from": scaleColor()
            }],
            "mask-image-conic-to-color": [{
              "mask-conic-to": scaleColor()
            }],
            /**
             * Mask Mode
             * @see https://tailwindcss.com/docs/mask-mode
             */
            "mask-mode": [{
              mask: ["alpha", "luminance", "match"]
            }],
            /**
             * Mask Origin
             * @see https://tailwindcss.com/docs/mask-origin
             */
            "mask-origin": [{
              "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
            }],
            /**
             * Mask Position
             * @see https://tailwindcss.com/docs/mask-position
             */
            "mask-position": [{
              mask: scaleBgPosition()
            }],
            /**
             * Mask Repeat
             * @see https://tailwindcss.com/docs/mask-repeat
             */
            "mask-repeat": [{
              mask: scaleBgRepeat()
            }],
            /**
             * Mask Size
             * @see https://tailwindcss.com/docs/mask-size
             */
            "mask-size": [{
              mask: scaleBgSize()
            }],
            /**
             * Mask Type
             * @see https://tailwindcss.com/docs/mask-type
             */
            "mask-type": [{
              "mask-type": ["alpha", "luminance"]
            }],
            /**
             * Mask Image
             * @see https://tailwindcss.com/docs/mask-image
             */
            "mask-image": [{
              mask: ["none", isArbitraryVariable, isArbitraryValue]
            }],
            // ---------------
            // --- Filters ---
            // ---------------
            /**
             * Filter
             * @see https://tailwindcss.com/docs/filter
             */
            filter: [{
              filter: [
                // Deprecated since Tailwind CSS v3.0.0
                "",
                "none",
                isArbitraryVariable,
                isArbitraryValue
              ]
            }],
            /**
             * Blur
             * @see https://tailwindcss.com/docs/blur
             */
            blur: [{
              blur: scaleBlur()
            }],
            /**
             * Brightness
             * @see https://tailwindcss.com/docs/brightness
             */
            brightness: [{
              brightness: [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Contrast
             * @see https://tailwindcss.com/docs/contrast
             */
            contrast: [{
              contrast: [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Drop Shadow
             * @see https://tailwindcss.com/docs/drop-shadow
             */
            "drop-shadow": [{
              "drop-shadow": [
                // Deprecated since Tailwind CSS v4.0.0
                "",
                "none",
                themeDropShadow,
                isArbitraryVariableShadow,
                isArbitraryShadow
              ]
            }],
            /**
             * Drop Shadow Color
             * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
             */
            "drop-shadow-color": [{
              "drop-shadow": scaleColor()
            }],
            /**
             * Grayscale
             * @see https://tailwindcss.com/docs/grayscale
             */
            grayscale: [{
              grayscale: ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Hue Rotate
             * @see https://tailwindcss.com/docs/hue-rotate
             */
            "hue-rotate": [{
              "hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Invert
             * @see https://tailwindcss.com/docs/invert
             */
            invert: [{
              invert: ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Saturate
             * @see https://tailwindcss.com/docs/saturate
             */
            saturate: [{
              saturate: [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Sepia
             * @see https://tailwindcss.com/docs/sepia
             */
            sepia: [{
              sepia: ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Filter
             * @see https://tailwindcss.com/docs/backdrop-filter
             */
            "backdrop-filter": [{
              "backdrop-filter": [
                // Deprecated since Tailwind CSS v3.0.0
                "",
                "none",
                isArbitraryVariable,
                isArbitraryValue
              ]
            }],
            /**
             * Backdrop Blur
             * @see https://tailwindcss.com/docs/backdrop-blur
             */
            "backdrop-blur": [{
              "backdrop-blur": scaleBlur()
            }],
            /**
             * Backdrop Brightness
             * @see https://tailwindcss.com/docs/backdrop-brightness
             */
            "backdrop-brightness": [{
              "backdrop-brightness": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Contrast
             * @see https://tailwindcss.com/docs/backdrop-contrast
             */
            "backdrop-contrast": [{
              "backdrop-contrast": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Grayscale
             * @see https://tailwindcss.com/docs/backdrop-grayscale
             */
            "backdrop-grayscale": [{
              "backdrop-grayscale": ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Hue Rotate
             * @see https://tailwindcss.com/docs/backdrop-hue-rotate
             */
            "backdrop-hue-rotate": [{
              "backdrop-hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Invert
             * @see https://tailwindcss.com/docs/backdrop-invert
             */
            "backdrop-invert": [{
              "backdrop-invert": ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Opacity
             * @see https://tailwindcss.com/docs/backdrop-opacity
             */
            "backdrop-opacity": [{
              "backdrop-opacity": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Saturate
             * @see https://tailwindcss.com/docs/backdrop-saturate
             */
            "backdrop-saturate": [{
              "backdrop-saturate": [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Backdrop Sepia
             * @see https://tailwindcss.com/docs/backdrop-sepia
             */
            "backdrop-sepia": [{
              "backdrop-sepia": ["", isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            // --------------
            // --- Tables ---
            // --------------
            /**
             * Border Collapse
             * @see https://tailwindcss.com/docs/border-collapse
             */
            "border-collapse": [{
              border: ["collapse", "separate"]
            }],
            /**
             * Border Spacing
             * @see https://tailwindcss.com/docs/border-spacing
             */
            "border-spacing": [{
              "border-spacing": scaleUnambiguousSpacing()
            }],
            /**
             * Border Spacing X
             * @see https://tailwindcss.com/docs/border-spacing
             */
            "border-spacing-x": [{
              "border-spacing-x": scaleUnambiguousSpacing()
            }],
            /**
             * Border Spacing Y
             * @see https://tailwindcss.com/docs/border-spacing
             */
            "border-spacing-y": [{
              "border-spacing-y": scaleUnambiguousSpacing()
            }],
            /**
             * Table Layout
             * @see https://tailwindcss.com/docs/table-layout
             */
            "table-layout": [{
              table: ["auto", "fixed"]
            }],
            /**
             * Caption Side
             * @see https://tailwindcss.com/docs/caption-side
             */
            caption: [{
              caption: ["top", "bottom"]
            }],
            // ---------------------------------
            // --- Transitions and Animation ---
            // ---------------------------------
            /**
             * Transition Property
             * @see https://tailwindcss.com/docs/transition-property
             */
            transition: [{
              transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Transition Behavior
             * @see https://tailwindcss.com/docs/transition-behavior
             */
            "transition-behavior": [{
              transition: ["normal", "discrete"]
            }],
            /**
             * Transition Duration
             * @see https://tailwindcss.com/docs/transition-duration
             */
            duration: [{
              duration: [isNumber, "initial", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Transition Timing Function
             * @see https://tailwindcss.com/docs/transition-timing-function
             */
            ease: [{
              ease: ["linear", "initial", themeEase, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Transition Delay
             * @see https://tailwindcss.com/docs/transition-delay
             */
            delay: [{
              delay: [isNumber, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Animation
             * @see https://tailwindcss.com/docs/animation
             */
            animate: [{
              animate: ["none", themeAnimate, isArbitraryVariable, isArbitraryValue]
            }],
            // ------------------
            // --- Transforms ---
            // ------------------
            /**
             * Backface Visibility
             * @see https://tailwindcss.com/docs/backface-visibility
             */
            backface: [{
              backface: ["hidden", "visible"]
            }],
            /**
             * Perspective
             * @see https://tailwindcss.com/docs/perspective
             */
            perspective: [{
              perspective: [themePerspective, isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Perspective Origin
             * @see https://tailwindcss.com/docs/perspective-origin
             */
            "perspective-origin": [{
              "perspective-origin": scalePositionWithArbitrary()
            }],
            /**
             * Rotate
             * @see https://tailwindcss.com/docs/rotate
             */
            rotate: [{
              rotate: scaleRotate()
            }],
            /**
             * Rotate X
             * @see https://tailwindcss.com/docs/rotate
             */
            "rotate-x": [{
              "rotate-x": scaleRotate()
            }],
            /**
             * Rotate Y
             * @see https://tailwindcss.com/docs/rotate
             */
            "rotate-y": [{
              "rotate-y": scaleRotate()
            }],
            /**
             * Rotate Z
             * @see https://tailwindcss.com/docs/rotate
             */
            "rotate-z": [{
              "rotate-z": scaleRotate()
            }],
            /**
             * Scale
             * @see https://tailwindcss.com/docs/scale
             */
            scale: [{
              scale: scaleScale()
            }],
            /**
             * Scale X
             * @see https://tailwindcss.com/docs/scale
             */
            "scale-x": [{
              "scale-x": scaleScale()
            }],
            /**
             * Scale Y
             * @see https://tailwindcss.com/docs/scale
             */
            "scale-y": [{
              "scale-y": scaleScale()
            }],
            /**
             * Scale Z
             * @see https://tailwindcss.com/docs/scale
             */
            "scale-z": [{
              "scale-z": scaleScale()
            }],
            /**
             * Scale 3D
             * @see https://tailwindcss.com/docs/scale
             */
            "scale-3d": ["scale-3d"],
            /**
             * Skew
             * @see https://tailwindcss.com/docs/skew
             */
            skew: [{
              skew: scaleSkew()
            }],
            /**
             * Skew X
             * @see https://tailwindcss.com/docs/skew
             */
            "skew-x": [{
              "skew-x": scaleSkew()
            }],
            /**
             * Skew Y
             * @see https://tailwindcss.com/docs/skew
             */
            "skew-y": [{
              "skew-y": scaleSkew()
            }],
            /**
             * Transform
             * @see https://tailwindcss.com/docs/transform
             */
            transform: [{
              transform: [isArbitraryVariable, isArbitraryValue, "", "none", "gpu", "cpu"]
            }],
            /**
             * Transform Origin
             * @see https://tailwindcss.com/docs/transform-origin
             */
            "transform-origin": [{
              origin: scalePositionWithArbitrary()
            }],
            /**
             * Transform Style
             * @see https://tailwindcss.com/docs/transform-style
             */
            "transform-style": [{
              transform: ["3d", "flat"]
            }],
            /**
             * Translate
             * @see https://tailwindcss.com/docs/translate
             */
            translate: [{
              translate: scaleTranslate()
            }],
            /**
             * Translate X
             * @see https://tailwindcss.com/docs/translate
             */
            "translate-x": [{
              "translate-x": scaleTranslate()
            }],
            /**
             * Translate Y
             * @see https://tailwindcss.com/docs/translate
             */
            "translate-y": [{
              "translate-y": scaleTranslate()
            }],
            /**
             * Translate Z
             * @see https://tailwindcss.com/docs/translate
             */
            "translate-z": [{
              "translate-z": scaleTranslate()
            }],
            /**
             * Translate None
             * @see https://tailwindcss.com/docs/translate
             */
            "translate-none": ["translate-none"],
            /**
             * Zoom
             * @see https://tailwindcss.com/docs/zoom
             */
            zoom: [{
              zoom: [isInteger, isArbitraryVariable, isArbitraryValue]
            }],
            // ---------------------
            // --- Interactivity ---
            // ---------------------
            /**
             * Accent Color
             * @see https://tailwindcss.com/docs/accent-color
             */
            accent: [{
              accent: scaleColor()
            }],
            /**
             * Appearance
             * @see https://tailwindcss.com/docs/appearance
             */
            appearance: [{
              appearance: ["none", "auto"]
            }],
            /**
             * Caret Color
             * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
             */
            "caret-color": [{
              caret: scaleColor()
            }],
            /**
             * Color Scheme
             * @see https://tailwindcss.com/docs/color-scheme
             */
            "color-scheme": [{
              scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
            }],
            /**
             * Cursor
             * @see https://tailwindcss.com/docs/cursor
             */
            cursor: [{
              cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", isArbitraryVariable, isArbitraryValue]
            }],
            /**
             * Field Sizing
             * @see https://tailwindcss.com/docs/field-sizing
             */
            "field-sizing": [{
              "field-sizing": ["fixed", "content"]
            }],
            /**
             * Pointer Events
             * @see https://tailwindcss.com/docs/pointer-events
             */
            "pointer-events": [{
              "pointer-events": ["auto", "none"]
            }],
            /**
             * Resize
             * @see https://tailwindcss.com/docs/resize
             */
            resize: [{
              resize: ["none", "", "y", "x"]
            }],
            /**
             * Scroll Behavior
             * @see https://tailwindcss.com/docs/scroll-behavior
             */
            "scroll-behavior": [{
              scroll: ["auto", "smooth"]
            }],
            /**
             * Scrollbar Thumb Color
             * @see https://tailwindcss.com/docs/scrollbar-color
             */
            "scrollbar-thumb-color": [{
              "scrollbar-thumb": scaleColor()
            }],
            /**
             * Scrollbar Track Color
             * @see https://tailwindcss.com/docs/scrollbar-color
             */
            "scrollbar-track-color": [{
              "scrollbar-track": scaleColor()
            }],
            /**
             * Scrollbar Gutter
             * @see https://tailwindcss.com/docs/scrollbar-gutter
             */
            "scrollbar-gutter": [{
              "scrollbar-gutter": ["auto", "stable", "both"]
            }],
            /**
             * Scrollbar Width
             * @see https://tailwindcss.com/docs/scrollbar-width
             */
            "scrollbar-w": [{
              scrollbar: ["auto", "thin", "none"]
            }],
            /**
             * Scroll Margin
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-m": [{
              "scroll-m": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Inline
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-mx": [{
              "scroll-mx": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Block
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-my": [{
              "scroll-my": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Inline Start
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-ms": [{
              "scroll-ms": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Inline End
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-me": [{
              "scroll-me": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Block Start
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-mbs": [{
              "scroll-mbs": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Block End
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-mbe": [{
              "scroll-mbe": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Top
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-mt": [{
              "scroll-mt": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Right
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-mr": [{
              "scroll-mr": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Bottom
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-mb": [{
              "scroll-mb": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Margin Left
             * @see https://tailwindcss.com/docs/scroll-margin
             */
            "scroll-ml": [{
              "scroll-ml": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-p": [{
              "scroll-p": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Inline
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-px": [{
              "scroll-px": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Block
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-py": [{
              "scroll-py": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Inline Start
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-ps": [{
              "scroll-ps": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Inline End
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pe": [{
              "scroll-pe": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Block Start
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pbs": [{
              "scroll-pbs": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Block End
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pbe": [{
              "scroll-pbe": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Top
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pt": [{
              "scroll-pt": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Right
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pr": [{
              "scroll-pr": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Bottom
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pb": [{
              "scroll-pb": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Padding Left
             * @see https://tailwindcss.com/docs/scroll-padding
             */
            "scroll-pl": [{
              "scroll-pl": scaleUnambiguousSpacing()
            }],
            /**
             * Scroll Snap Align
             * @see https://tailwindcss.com/docs/scroll-snap-align
             */
            "snap-align": [{
              snap: ["start", "end", "center", "align-none"]
            }],
            /**
             * Scroll Snap Stop
             * @see https://tailwindcss.com/docs/scroll-snap-stop
             */
            "snap-stop": [{
              snap: ["normal", "always"]
            }],
            /**
             * Scroll Snap Type
             * @see https://tailwindcss.com/docs/scroll-snap-type
             */
            "snap-type": [{
              snap: ["none", "x", "y", "both"]
            }],
            /**
             * Scroll Snap Type Strictness
             * @see https://tailwindcss.com/docs/scroll-snap-type
             */
            "snap-strictness": [{
              snap: ["mandatory", "proximity"]
            }],
            /**
             * Touch Action
             * @see https://tailwindcss.com/docs/touch-action
             */
            touch: [{
              touch: ["auto", "none", "manipulation"]
            }],
            /**
             * Touch Action X
             * @see https://tailwindcss.com/docs/touch-action
             */
            "touch-x": [{
              "touch-pan": ["x", "left", "right"]
            }],
            /**
             * Touch Action Y
             * @see https://tailwindcss.com/docs/touch-action
             */
            "touch-y": [{
              "touch-pan": ["y", "up", "down"]
            }],
            /**
             * Touch Action Pinch Zoom
             * @see https://tailwindcss.com/docs/touch-action
             */
            "touch-pz": ["touch-pinch-zoom"],
            /**
             * User Select
             * @see https://tailwindcss.com/docs/user-select
             */
            select: [{
              select: ["none", "text", "all", "auto"]
            }],
            /**
             * Will Change
             * @see https://tailwindcss.com/docs/will-change
             */
            "will-change": [{
              "will-change": ["auto", "scroll", "contents", "transform", isArbitraryVariable, isArbitraryValue]
            }],
            // -----------
            // --- SVG ---
            // -----------
            /**
             * Fill
             * @see https://tailwindcss.com/docs/fill
             */
            fill: [{
              fill: ["none", ...scaleColor()]
            }],
            /**
             * Stroke Width
             * @see https://tailwindcss.com/docs/stroke-width
             */
            "stroke-w": [{
              stroke: [isNumber, isArbitraryVariableLength, isArbitraryLength, isArbitraryNumber]
            }],
            /**
             * Stroke
             * @see https://tailwindcss.com/docs/stroke
             */
            stroke: [{
              stroke: ["none", ...scaleColor()]
            }],
            // ---------------------
            // --- Accessibility ---
            // ---------------------
            /**
             * Forced Color Adjust
             * @see https://tailwindcss.com/docs/forced-color-adjust
             */
            "forced-color-adjust": [{
              "forced-color-adjust": ["auto", "none"]
            }]
          },
          conflictingClassGroups: {
            "container-named": ["container-type"],
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["start", "end", "right", "left"],
            "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            "place-content": ["align-content", "justify-content"],
            "place-items": ["align-items", "justify-items"],
            "place-self": ["align-self", "justify-self"],
            p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
            px: ["ps", "pe", "pr", "pl"],
            py: ["pbs", "pbe", "pt", "pb"],
            m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
            mx: ["ms", "me", "mr", "ml"],
            my: ["mbs", "mbe", "mt", "mb"],
            size: ["w", "h"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
            // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
            // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
            sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
            "not-sr": ["sr"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
            "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
            "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
            "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
            "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
            "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
            "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
            "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
            "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
            "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
            "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
            "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
            translate: ["translate-x", "translate-y", "translate-none"],
            "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
          },
          conflictingClassGroupModifiers: {
            // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*`: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying in Tailwind's CSS.
            "font-size": ["leading"]
          },
          postfixLookupClassGroups: ["container-type"],
          orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
        };
      };
      var mergeConfigs = (baseConfig, {
        cacheSize,
        prefix,
        experimentalParseClassName,
        extend = {},
        override = {}
      }) => {
        overrideProperty(baseConfig, "cacheSize", cacheSize);
        overrideProperty(baseConfig, "prefix", prefix);
        overrideProperty(baseConfig, "experimentalParseClassName", experimentalParseClassName);
        overrideConfigProperties(baseConfig.theme, override.theme);
        overrideConfigProperties(baseConfig.classGroups, override.classGroups);
        overrideConfigProperties(baseConfig.conflictingClassGroups, override.conflictingClassGroups);
        overrideConfigProperties(baseConfig.conflictingClassGroupModifiers, override.conflictingClassGroupModifiers);
        overrideProperty(baseConfig, "postfixLookupClassGroups", override.postfixLookupClassGroups);
        overrideProperty(baseConfig, "orderSensitiveModifiers", override.orderSensitiveModifiers);
        mergeConfigProperties(baseConfig.theme, extend.theme);
        mergeConfigProperties(baseConfig.classGroups, extend.classGroups);
        mergeConfigProperties(baseConfig.conflictingClassGroups, extend.conflictingClassGroups);
        mergeConfigProperties(baseConfig.conflictingClassGroupModifiers, extend.conflictingClassGroupModifiers);
        mergeArrayProperties(baseConfig, extend, "postfixLookupClassGroups");
        mergeArrayProperties(baseConfig, extend, "orderSensitiveModifiers");
        return baseConfig;
      };
      var overrideProperty = (baseObject, overrideKey, overrideValue) => {
        if (overrideValue !== void 0) {
          baseObject[overrideKey] = overrideValue;
        }
      };
      var overrideConfigProperties = (baseObject, overrideObject) => {
        if (overrideObject) {
          for (const key in overrideObject) {
            overrideProperty(baseObject, key, overrideObject[key]);
          }
        }
      };
      var mergeConfigProperties = (baseObject, mergeObject) => {
        if (mergeObject) {
          for (const key in mergeObject) {
            mergeArrayProperties(baseObject, mergeObject, key);
          }
        }
      };
      var mergeArrayProperties = (baseObject, mergeObject, key) => {
        const mergeValue = mergeObject[key];
        if (mergeValue !== void 0) {
          baseObject[key] = baseObject[key] ? baseObject[key].concat(mergeValue) : mergeValue;
        }
      };
      var extendTailwindMerge = (configExtension, ...createConfig) => typeof configExtension === "function" ? createTailwindMerge(getDefaultConfig, configExtension, ...createConfig) : createTailwindMerge(() => mergeConfigs(getDefaultConfig(), configExtension), ...createConfig);

      // src/utils/cx.ts
      var TEXT_FAMILIES = [
        "large-title",
        "display-1",
        "display-2",
        "display-3",
        "display-4",
        "title-1",
        "title-2",
        "title-3",
        "headline",
        "body",
        "body-2",
        "caption-1",
        "caption-2"
      ];
      var TEXT_WEIGHTS = ["regular", "medium", "semibold", "bold"];
      var TEXT_STYLE_SUFFIXES = TEXT_FAMILIES.flatMap(
        (family) => TEXT_WEIGHTS.map((weight) => `${family}-${weight}`)
      );
      var twMerge = extendTailwindMerge({
        extend: {
          classGroups: {
            "font-size": [{ text: TEXT_STYLE_SUFFIXES }]
          }
        }
      });
      var cx = twMerge;
      function sortCx(classes) {
        return classes;
      }

      // src/utils/directional-icon.ts
      var directionalIcons = /* @__PURE__ */ new Set([
        K1,
        J1,
        i2,
        r2,
        wb,
        hb
      ]);
      function directionalIconClass(icon) {
        return directionalIcons.has(icon) ? "rtl:rotate-180" : void 0;
      }

      // src/components/base/buttons/icon-button.tsx
      var styles = sortCx({
        base: [
          "relative inline-flex shrink-0 items-center justify-center overflow-visible rounded-2lg",
          "bg-background-primary-default text-foreground-icon-primary",
          "border border-border-button-default shadow-xs",
          "select-none cursor-pointer",
          "transition-[background-color,border-color,box-shadow,color] duration-150 ease",
          "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-border-focus-ring",
          "hover:bg-background-primary-hover hover:border-border-button-hover",
          "active:bg-background-primary-active active:border-border-button-active",
          "disabled:cursor-not-allowed disabled:bg-background-primary-disabled disabled:border-border-button-default disabled:text-icon-button-disabled-foreground disabled:opacity-60 disabled:shadow-none"
        ].join(" "),
        size: {
          medium: "size-9",
          small: "size-8"
        },
        icon: {
          medium: "size-5 shrink-0",
          small: "size-4 shrink-0"
        }
      });
      function IconButton({
        icon: Icon,
        size = "medium",
        className,
        type = "button",
        ref,
        ...props
      }) {
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            ref,
            type,
            className: cx(styles.base, styles.size[size], className),
            ...props
          },
          /* @__PURE__ */ React.createElement(Icon, { className: cx(styles.icon[size], directionalIconClass(Icon)), "aria-hidden": true })
        );
      }

      // src/components/base/kbd/kbd.tsx
      function Kbd({ className, ref, ...props }) {
        return /* @__PURE__ */ React.createElement(
          "kbd",
          {
            ref,
            className: cx(
              "inline-flex items-center justify-center rounded-full bg-kbd-background px-1 py-0.5 font-sans text-caption-1-semibold tracking-normal whitespace-nowrap text-kbd-foreground",
              className
            ),
            ...props
          }
        );
      }

      // src/api.ts
      var BASE = "/api/llm-wiki";
      var ApiError = class extends Error {
        status;
        hint;
        constructor(status, message, hint) {
          super(message);
          this.name = "ApiError";
          this.status = status;
          this.hint = hint;
        }
      };
      async function request(path, init) {
        let response;
        try {
          response = await fetch(`${BASE}${path}`, {
            headers: { accept: "application/json" },
            ...init
          });
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") throw error;
          throw new ApiError(0, "无法连接 Host 接口", "请确认 dsh-llm-wiki 插件 Host 端已启用。");
        }
        const text = await response.text();
        let body = null;
        if (text) {
          try {
            body = JSON.parse(text);
          } catch {
            throw new ApiError(response.status, "响应不是合法 JSON");
          }
        }
        if (!response.ok) {
          const payload = body;
          throw new ApiError(
            response.status,
            payload?.message ?? `HTTP ${response.status} ${response.statusText}`,
            payload?.hint
          );
        }
        return body;
      }
      function fetchVaultTree(signal) {
        return request("/vault/tree", { signal });
      }
      function fetchVaultList(params, signal) {
        const search = new URLSearchParams();
        for (const [key, value] of Object.entries(params)) {
          if (value && value !== "all") search.set(key, value);
        }
        const query = search.toString();
        return request(`/vault/list${query ? `?${query}` : ""}`, { signal });
      }
      function fetchVaultDoc(relPath, signal) {
        return request(`/vault/doc?path=${encodeURIComponent(relPath)}`, { signal });
      }
      function fetchVaultStats(signal) {
        return request("/vault/stats", { signal });
      }
      function fetchVaultFeed(params = {}, signal) {
        const search = new URLSearchParams();
        if (params.channel && params.channel !== "all") search.set("channel", params.channel);
        if (params.seed) search.set("seed", String(params.seed));
        const query = search.toString();
        return request(`/vault/feed${query ? `?${query}` : ""}`, { signal });
      }
      function postVaultDigest(relPath, status) {
        return request("/vault/digest", {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify({ relPath, status })
        });
      }
      function postVaultRefresh() {
        return request("/vault/refresh", { method: "POST", headers: { accept: "application/json" } });
      }
      function postVaultTelemetry(payload, options) {
        return request("/vault/telemetry", {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify(payload),
          keepalive: options?.keepalive
        });
      }
      function fetchRadar(signal, date) {
        return request(`/radar${date ? `?date=${encodeURIComponent(date)}` : ""}`, { signal });
      }
      function fetchRadarItem(id, date, signal) {
        return request(`/radar/item?id=${encodeURIComponent(id)}&date=${encodeURIComponent(date)}`, { signal });
      }
      function analyzeRadar(id, date, signal, force = false) {
        return request("/radar/analyze", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ id, date, force }),
          signal
        });
      }
      function postRadarPatrol() {
        return request("/radar/patrol", { method: "POST", headers: { accept: "application/json" } });
      }
      function putRadarSources(payload) {
        return request("/radar/sources", {
          method: "PUT",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify(payload)
        });
      }
      function postRadarDecide(id, action) {
        return request("/radar/decide", {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify({ id, action })
        });
      }

      // src/ask-panel.tsx
      var import_react4 = __toESM(require("react"), 1);

      // src/components/base/buttons/button.tsx
      var styles2 = sortCx({
        base: [
          "inline-flex items-center justify-center gap-0.5 whitespace-nowrap overflow-hidden",
          "font-sans select-none cursor-pointer",
          "button-press-motion",
          "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-border-focus-ring",
          "disabled:cursor-not-allowed aria-disabled:cursor-not-allowed"
        ].join(" "),
        // Base shape per size (used when label is present OR medium icon-only).
        size: {
          medium: "h-9 rounded-2lg p-2 text-body-medium",
          small: "h-8 rounded-lg px-2 py-1.5 text-body-medium",
          xs: "h-6 rounded-sm px-2 text-caption-1-semibold"
        },
        // Icon-only override:
        //   Medium → keep p-2; w expands from content (8+20+8 = 36) → square.
        //   Small  → Figma forces 32×32 even though 8+18+8=34, so we hard-set size-8
        //            and zero the padding; the inner flex centers the 18px icon.
        //   Xs     → forces 24×24, content-centered — used for the calendar
        //            template's edit-icon buttons (timezone/participants/reminder).
        iconOnlySize: {
          medium: "",
          // base size already produces 36×36 with a 20px icon
          small: "size-8 p-0",
          // hard 32×32, content-centered
          xs: "size-6 p-0"
          // hard 24×24, content-centered
        },
        icon: {
          medium: "size-5 shrink-0",
          // 20px
          small: "size-[18px] shrink-0",
          // 18px
          xs: "size-3.5 shrink-0"
          // 14px
        },
        label: {
          medium: "inline-flex items-center justify-center px-1 shrink-0",
          // px=4
          small: "inline-flex items-center justify-center px-0.5 shrink-0",
          // px=2
          xs: "inline-flex items-center justify-center px-0.5 shrink-0"
          // px=2
        },
        variant: {
          primary: [
            "bg-button-primary text-text-white shadow-xs",
            "disabled:text-button-primary-disabled-foreground disabled:shadow-none",
            "aria-disabled:text-button-primary-disabled-foreground aria-disabled:shadow-none"
          ].join(" "),
          danger: [
            "bg-button-danger text-text-white shadow-xs",
            "disabled:text-foreground-disabled-danger disabled:shadow-none",
            "aria-disabled:text-foreground-disabled-danger aria-disabled:shadow-none"
          ].join(" "),
          secondary: [
            "bg-background-primary-default text-text-primary",
            "border border-border-button-default shadow-xs",
            "hover:bg-background-primary-hover  hover:border-border-button-hover",
            "active:bg-background-primary-active active:border-border-button-active",
            "disabled:bg-background-primary-disabled disabled:border-border-button-default disabled:text-text-tertiary disabled:shadow-none",
            "aria-disabled:bg-background-primary-disabled aria-disabled:border-border-button-default aria-disabled:text-text-tertiary aria-disabled:shadow-none"
          ].join(" "),
          ghost: [
            "bg-button-ghost-background text-button-ghost-foreground",
            "hover:bg-button-ghost-hover active:bg-button-ghost-active",
            "disabled:bg-button-ghost-disabled disabled:text-button-ghost-disabled-foreground disabled:shadow-none",
            "aria-disabled:bg-button-ghost-disabled aria-disabled:text-button-ghost-disabled-foreground aria-disabled:shadow-none"
          ].join(" ")
        }
      });
      function Button({
        variant = "primary",
        size = "medium",
        iconOnly = false,
        leadingIcon: Leading,
        trailingIcon: Trailing,
        children,
        className,
        type = "button",
        ref,
        ...props
      }) {
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            ref,
            type,
            className: cx(
              styles2.base,
              styles2.size[size],
              styles2.variant[variant],
              iconOnly && styles2.iconOnlySize[size],
              className
            ),
            ...props
          },
          Leading ? /* @__PURE__ */ React.createElement(Leading, { className: cx(styles2.icon[size], directionalIconClass(Leading)), "aria-hidden": true }) : null,
          !iconOnly && children !== void 0 && children !== null && /* @__PURE__ */ React.createElement("span", { className: styles2.label[size] }, children),
          !iconOnly && Trailing ? /* @__PURE__ */ React.createElement(Trailing, { className: cx(styles2.icon[size], directionalIconClass(Trailing)), "aria-hidden": true }) : null
        );
      }

      // src/ask-panel.tsx
      function plain(text) {
        return text.replace(/\*\*(.*?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
      }
      async function stream(payload, onDelta, signal) {
        const response = await fetch("/api/llm-wiki/ask", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
          signal
        });
        if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let failure = "";
        for (; ; ) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let index = buffer.indexOf("\n");
          while (index >= 0) {
            const line = buffer.slice(0, index);
            buffer = buffer.slice(index + 1);
            index = buffer.indexOf("\n");
            if (!line.trim()) continue;
            let event;
            try {
              event = JSON.parse(line);
            } catch {
              continue;
            }
            if (event.type === "delta" && event.text) onDelta(event.text);
            else if (event.type === "error") failure = event.message ?? "生成失败";
          }
        }
        if (failure) throw new Error(failure);
      }
      function AskPanel({
        t: t2,
        request: request2,
        onClose
      }) {
        const [question, setQuestion] = import_react4.default.useState("");
        const [answer, setAnswer] = import_react4.default.useState("");
        const [exchanges, setExchanges] = import_react4.default.useState([]);
        const [busy, setBusy] = import_react4.default.useState(false);
        const [error, setError] = import_react4.default.useState("");
        const abortRef = import_react4.default.useRef(null);
        const autoReqRef = import_react4.default.useRef(null);
        import_react4.default.useEffect(() => {
          abortRef.current?.abort();
          setQuestion("");
          setAnswer("");
          setExchanges([]);
          setBusy(false);
          setError("");
          return () => abortRef.current?.abort();
        }, [request2]);
        import_react4.default.useEffect(() => {
          if (!request2) return;
          const onKeyDown = (event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              onClose();
            }
          };
          window.addEventListener("keydown", onKeyDown);
          return () => window.removeEventListener("keydown", onKeyDown);
        }, [request2, onClose]);
        import_react4.default.useEffect(() => {
          if (!request2?.initialAsk || autoReqRef.current === request2) return;
          autoReqRef.current = request2;
          const prompt = request2.initialAsk;
          const timer = window.setTimeout(() => void run(prompt), 60);
          return () => window.clearTimeout(timer);
        }, [request2]);
        if (!request2) return null;
        const keyword = t2("ask.ask");
        async function run(questionText) {
          const request0 = request2;
          if (!request0) return;
          const controller = new AbortController();
          abortRef.current = controller;
          setBusy(true);
          setError("");
          setAnswer("");
          try {
            await stream(
              {
                mode: "ask",
                card: request0.card,
                question: request0.question,
                text: request0.text,
                context: request0.context,
                sourceType: "vault-doc",
                docPath: request0.docPath,
                ask: questionText,
                history: exchanges
              },
              (delta) => setAnswer((current) => current + delta),
              controller.signal
            );
            setAnswer((current) => {
              setExchanges((previous) => [...previous, { question: questionText, answer: plain(current) }]);
              return current;
            });
            setQuestion("");
          } catch (cause) {
            if (!controller.signal.aborted) {
              setError(cause instanceof Error ? cause.message : String(cause));
            }
          } finally {
            setBusy(false);
          }
        }
        return /* @__PURE__ */ import_react4.default.createElement("section", { className: "dsh-llm-wiki__ask atlas-ask-drawer", "aria-label": keyword, "aria-live": "polite" }, /* @__PURE__ */ import_react4.default.createElement("header", { className: "dsh-llm-wiki__ask-head" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "atlas-ask-drawer__title" }, /* @__PURE__ */ import_react4.default.createElement(OA, { className: "size-4 text-[var(--atlas-accent)]", "aria-hidden": true }), /* @__PURE__ */ import_react4.default.createElement("span", null, keyword), request2.card && /* @__PURE__ */ import_react4.default.createElement("span", { className: "atlas-ask-drawer__card" }, request2.card)), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dsh-llm-wiki__ask-actions" }, exchanges.length > 0 && /* @__PURE__ */ import_react4.default.createElement(
          IconButton,
          {
            size: "small",
            icon: dZ,
            "aria-label": t2("state.retry"),
            title: t2("state.retry"),
            onClick: () => {
              setExchanges([]);
              setAnswer("");
              setError("");
            }
          }
        ), /* @__PURE__ */ import_react4.default.createElement(
          IconButton,
          {
            size: "small",
            icon: P7,
            "aria-label": `${t2("ask.close")} (Esc)`,
            title: `${t2("ask.close")} (Esc)`,
            onClick: onClose
          }
        ))), request2.text && /* @__PURE__ */ import_react4.default.createElement("p", { className: "dsh-llm-wiki__ask-quote" }, request2.text), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dsh-llm-wiki__ask-row" }, /* @__PURE__ */ import_react4.default.createElement(
          "input",
          {
            className: "dsh-llm-wiki__ask-input",
            value: question,
            autoFocus: true,
            placeholder: t2("ask.questionPlaceholder"),
            "aria-label": t2("ask.questionPlaceholder"),
            onChange: (event) => setQuestion(event.target.value),
            onKeyDown: (event) => {
              if (event.key === "Enter" && question.trim() && !busy) run(question.trim());
            }
          }
        ), /* @__PURE__ */ import_react4.default.createElement(
          Button,
          {
            size: "small",
            variant: "primary",
            leadingIcon: zv,
            disabled: busy || !question.trim(),
            onClick: () => run(question.trim())
          },
          t2("ask.send")
        )), (answer || busy) && /* @__PURE__ */ import_react4.default.createElement("div", { className: "dsh-llm-wiki__ask-answer" }, answer ? /* @__PURE__ */ import_react4.default.createElement("p", null, plain(answer)) : /* @__PURE__ */ import_react4.default.createElement("div", { className: "atlas-ask-loading" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "dsh-llm-wiki__spinner", "aria-hidden": "true" }), /* @__PURE__ */ import_react4.default.createElement("span", null, "正在生成回答…"))), error && /* @__PURE__ */ import_react4.default.createElement("span", { className: "dsh-llm-wiki__ask-error atlas-error-shake" }, error));
      }

      // src/dashboard-tab.tsx
      var import_react27 = __toESM(require("react"), 1);

      // src/home-charts.tsx
      var import_react7 = __toESM(require("react"), 1);

      // src/components/base/buttons/button-group.tsx
      var styles3 = sortCx({
        group: [
          "atlas-bui-group",
          "inline-flex items-center gap-0.5 isolate",
          "rounded-[10px] p-[3px]"
        ].join(" "),
        item: [
          "atlas-bui-group__item",
          "inline-flex items-center justify-center gap-1.5 whitespace-nowrap",
          "rounded-[7px] font-sans select-none cursor-pointer",
          "outline-none focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-border-focus-ring",
          "disabled:cursor-not-allowed disabled:opacity-45"
        ].join(" "),
        size: {
          medium: "h-[28px] px-3 text-[12px]",
          small: "h-[25px] px-2.5 text-[11.5px]"
        },
        iconOnlySize: {
          medium: "w-[28px] px-0",
          small: "w-[25px] px-0"
        },
        icon: {
          medium: "size-3.5 shrink-0",
          small: "size-3.5 shrink-0"
        },
        selected: "is-selected"
      });
      function ButtonGroup({ size = "medium", children, className, ref, ...props }) {
        return /* @__PURE__ */ React.createElement("div", { ref, role: "group", "data-size": size, className: cx(styles3.group, className), ...props }, children);
      }
      function ButtonGroupItem({
        size = "medium",
        selected = false,
        iconOnly = false,
        leadingIcon: Leading,
        trailingIcon: Trailing,
        children,
        className,
        type = "button",
        ref,
        ...props
      }) {
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            ref,
            type,
            "aria-pressed": selected,
            className: cx(
              styles3.item,
              styles3.size[size],
              iconOnly && styles3.iconOnlySize[size],
              selected && styles3.selected,
              className
            ),
            ...props
          },
          Leading ? /* @__PURE__ */ React.createElement(Leading, { className: cx(styles3.icon[size], directionalIconClass(Leading)), "aria-hidden": true }) : null,
          !iconOnly && children !== void 0 && children !== null && /* @__PURE__ */ React.createElement("span", null, children),
          !iconOnly && Trailing ? /* @__PURE__ */ React.createElement(Trailing, { className: cx(styles3.icon[size], directionalIconClass(Trailing)), "aria-hidden": true }) : null
        );
      }

      // src/components/base/badges/chip.tsx
      var CHIP_COLORS = {
        orange: "bg-status-orange-background text-status-orange-text",
        lime: "bg-status-lime-background text-status-lime-text",
        rose: "bg-status-rose-background text-status-rose-text",
        yellow: "bg-status-yellow-background text-status-yellow-text",
        cyan: "bg-status-cyan-background text-status-cyan-text",
        blue: "bg-status-blue-background text-status-blue-text",
        purple: "bg-status-purple-background text-status-purple-text",
        neutral: "bg-background-tertiary-default text-text-secondary",
        gray: "bg-background-secondary-default text-text-primary",
        soft: "bg-background-secondary-default text-text-secondary"
      };
      var styles4 = sortCx({
        base: "inline-flex items-center justify-center rounded-md px-1.5 whitespace-nowrap transition-[padding,font-size] duration-200 ease",
        variant: {
          bold: "py-0.5 text-body-medium",
          subtle: "py-1 text-body-medium",
          caption: "py-1 text-caption-1-medium"
        },
        color: CHIP_COLORS
      });
      function Chip({
        variant = "bold",
        color = "neutral",
        className,
        ref,
        ...props
      }) {
        return /* @__PURE__ */ React.createElement(
          "span",
          {
            ref,
            className: cx(styles4.base, styles4.variant[variant], styles4.color[color], className),
            ...props
          }
        );
      }

      // src/components/base/badges/counter.tsx
      var styles5 = sortCx({
        base: "inline-flex items-center justify-center rounded-sm px-1 py-px text-caption-1-semibold tracking-normal whitespace-nowrap",
        color: {
          primary: "bg-accent-400 text-white",
          neutral: "bg-badge-neutral-background text-text-secondary"
        }
      });
      function Counter({ color = "neutral", className, ref, ...props }) {
        return /* @__PURE__ */ React.createElement(
          "span",
          {
            ref,
            className: cx(styles5.base, styles5.color[color], className),
            ...props
          }
        );
      }

      // src/hooks/use-count-up.ts
      var import_react6 = require("react");
      var easeOutCubic = (t2) => 1 - Math.pow(1 - t2, 3);
      function useCountUp(target, duration = 320) {
        const [display, setDisplay] = (0, import_react6.useState)(target);
        const fromRef = (0, import_react6.useRef)(target);
        (0, import_react6.useEffect)(() => {
          const from = fromRef.current;
          if (from === target) return;
          const start = performance.now();
          let raf = 0;
          const tick = (now) => {
            const t2 = Math.min(1, Math.max(0, (now - start) / duration));
            const value = Math.round(from + (target - from) * easeOutCubic(t2));
            fromRef.current = value;
            setDisplay(value);
            if (t2 < 1) raf = requestAnimationFrame(tick);
            else fromRef.current = target;
          };
          raf = requestAnimationFrame(tick);
          return () => cancelAnimationFrame(raf);
        }, [target, duration]);
        return display;
      }

      // src/memory-meta.ts
      var DISPLAY_MAP = {
        anchored: {
          tier: "anchored",
          label: "常读基石",
          shortLabel: "基石",
          chipColor: "lime",
          dotColor: "var(--atlas-ok)"
        },
        fresh: {
          tier: "fresh",
          label: "记忆鲜活",
          shortLabel: "鲜活",
          chipColor: "soft",
          dotColor: "var(--atlas-chart-3)"
        },
        fading: {
          tier: "fading",
          label: "渐渐淡去",
          shortLabel: "待温故",
          chipColor: "orange",
          dotColor: "var(--atlas-accent)"
        },
        dormant: {
          tier: "dormant",
          label: "久未重温",
          shortLabel: "久未重温",
          chipColor: "soft",
          dotColor: "var(--atlas-muted)"
        },
        unread: {
          tier: "unread",
          label: "待初遇",
          shortLabel: "待初遇",
          chipColor: "soft",
          dotColor: "var(--atlas-track)"
        }
      };
      function getMemoryDisplay(tier) {
        return DISPLAY_MAP[tier ?? "unread"] ?? DISPLAY_MAP.unread;
      }
      function formatReadingDuration(seconds) {
        const sec = Math.max(0, Math.round(seconds));
        if (sec < 60) return `${sec}s`;
        const mins = Math.floor(sec / 60);
        if (mins < 60) return `${mins}m`;
        const hrs = Math.floor(mins / 60);
        const rem = mins % 60;
        return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
      }
      function describeMemoryFootprint(memory) {
        if (!memory || memory.tier === "unread") return "尚未精读";
        const parts = [getMemoryDisplay(memory.tier).label];
        if (memory.deepCount > 0) parts.push(`精读 ${memory.deepCount} 次`);
        else if (memory.skimCount > 0) parts.push(`浅览 ${memory.skimCount} 次`);
        if (memory.totalActiveSec >= 20) parts.push(`累计 ${formatReadingDuration(memory.totalActiveSec)}`);
        if (memory.retention !== null && memory.tier !== "anchored") {
          parts.push(`鲜活度 ${Math.round(memory.retention * 100)}%`);
        }
        return parts.join(" · ");
      }

      // src/home-charts.tsx
      var CHART_PALETTE = [
        { fill: "var(--atlas-chart-1)", soft: "color-mix(in srgb, var(--atlas-chart-1) 13%, transparent)" },
        { fill: "var(--atlas-chart-2)", soft: "color-mix(in srgb, var(--atlas-chart-2) 10%, transparent)" },
        { fill: "var(--atlas-chart-3)", soft: "color-mix(in srgb, var(--atlas-chart-3) 14%, transparent)" },
        { fill: "var(--atlas-chart-4)", soft: "color-mix(in srgb, var(--atlas-chart-4) 13%, transparent)" },
        { fill: "var(--atlas-chart-5)", soft: "color-mix(in srgb, var(--atlas-chart-5) 13%, transparent)" },
        { fill: "var(--atlas-chart-6)", soft: "color-mix(in srgb, var(--atlas-chart-6) 13%, transparent)" }
      ];
      function AnimatedNumber({ value, suffix = "" }) {
        const animated = useCountUp(value, 680);
        return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, Math.round(animated), suffix);
      }
      function HomeGrowthStrip({
        t: t2,
        stats,
        radar,
        activeMemory,
        analyticsOpen,
        onSelectMemory,
        onFocusRadar,
        onOpenSection,
        onToggleAnalytics
      }) {
        const { kpi, telemetry } = stats;
        const deepDocs = telemetry?.deepDocsCount ?? 0;
        const weekSec = telemetry?.weekActiveSec ?? 0;
        const mem = telemetry?.memoryCounts ?? { anchored: 0, fresh: 0, fading: 0, dormant: 0 };
        const totalMemTracked = mem.anchored + mem.fresh + mem.fading + mem.dormant;
        const fadingTotal = mem.fading + mem.dormant;
        const radarPending = radar?.counts.pending ?? 0;
        const radarSources = radar?.counts.sourcesEnabled ?? 6;
        const scheduleHour = radar?.schedule?.hour ?? 21;
        return /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-growth-strip" }, /* @__PURE__ */ import_react7.default.createElement(
          "button",
          {
            type: "button",
            className: `atlas-kpi-card${activeMemory === "anchored" ? " is-active" : ""}`,
            onClick: () => onSelectMemory(activeMemory === "anchored" ? "all" : "anchored")
          },
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__top" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__icon" }, /* @__PURE__ */ import_react7.default.createElement(a4, { className: "size-4", "aria-hidden": true })), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__label" }, t2("home.stripDepth"))),
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__main" }, /* @__PURE__ */ import_react7.default.createElement("strong", { className: "atlas-kpi-card__val" }, /* @__PURE__ */ import_react7.default.createElement(AnimatedNumber, { value: deepDocs }), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__denom" }, " 篇")), weekSec >= 60 ? /* @__PURE__ */ import_react7.default.createElement(Chip, { variant: "caption", color: "soft" }, "本周 ", formatReadingDuration(weekSec)) : /* @__PURE__ */ import_react7.default.createElement(Chip, { variant: "caption", color: "soft" }, "≥ 1m 记精读")),
          /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__sub" }, deepDocs > 0 ? `累计精读 ${telemetry?.totalDeepSessions ?? deepDocs} 次 · 20s 浅览 / 60s 精读` : "按你的节奏静心阅读，系统静默记录沉淀")
        ), /* @__PURE__ */ import_react7.default.createElement(
          "button",
          {
            type: "button",
            className: `atlas-kpi-card${activeMemory === "fading" ? " is-active" : ""}`,
            onClick: () => onSelectMemory(activeMemory === "fading" ? "all" : "fading")
          },
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__top" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__icon" }, /* @__PURE__ */ import_react7.default.createElement(Nh, { className: "size-4", "aria-hidden": true })), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__label" }, t2("home.stripMemory"))),
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__main" }, /* @__PURE__ */ import_react7.default.createElement("strong", { className: "atlas-kpi-card__val" }, /* @__PURE__ */ import_react7.default.createElement(AnimatedNumber, { value: fadingTotal > 0 ? fadingTotal : mem.fresh + mem.anchored }), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__denom" }, fadingTotal > 0 ? " 篇适合温故" : " 篇已入曲线")), mem.anchored > 0 && /* @__PURE__ */ import_react7.default.createElement(Chip, { variant: "caption", color: "lime" }, "基石 ", mem.anchored)),
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-microbar", "aria-hidden": "true" }, totalMemTracked > 0 ? /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, mem.anchored > 0 && /* @__PURE__ */ import_react7.default.createElement("i", { style: { width: `${mem.anchored / totalMemTracked * 100}%`, background: "var(--atlas-ok)" } }), mem.fresh > 0 && /* @__PURE__ */ import_react7.default.createElement("i", { style: { width: `${mem.fresh / totalMemTracked * 100}%`, background: "var(--atlas-chart-3)" } }), mem.fading > 0 && /* @__PURE__ */ import_react7.default.createElement("i", { style: { width: `${mem.fading / totalMemTracked * 100}%`, background: "var(--atlas-accent)" } }), mem.dormant > 0 && /* @__PURE__ */ import_react7.default.createElement("i", { style: { width: `${mem.dormant / totalMemTracked * 100}%`, background: "var(--atlas-chart-5)" } })) : /* @__PURE__ */ import_react7.default.createElement("i", { style: { width: "100%", background: "var(--atlas-track)" } })),
          /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__sub" }, "基石 ", mem.anchored, " · 鲜活 ", mem.fresh, " · 淡去 ", fadingTotal)
        ), /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "atlas-kpi-card", onClick: onFocusRadar }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__top" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__icon" }, /* @__PURE__ */ import_react7.default.createElement(_M, { className: "size-4", "aria-hidden": true })), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__label" }, t2("home.stripRadar"))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__main" }, /* @__PURE__ */ import_react7.default.createElement("strong", { className: "atlas-kpi-card__val" }, radarPending > 0 ? /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(AnimatedNumber, { value: radarPending }), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__denom" }, " 篇待审")) : /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, String(scheduleHour).padStart(2, "0"), ":00", /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__denom" }, " 巡检"))), /* @__PURE__ */ import_react7.default.createElement(Chip, { variant: "caption", color: radarPending > 0 ? "orange" : "soft" }, radarSources, " 个信源")), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__sub" }, "过滤快讯噪音 · 自动关联已有 Wiki 互证")), /* @__PURE__ */ import_react7.default.createElement("div", { className: `atlas-kpi-card atlas-kpi-card--split${analyticsOpen ? " is-active" : ""}` }, /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            role: "button",
            tabIndex: 0,
            className: "flex flex-1 flex-col gap-1.5 text-left",
            onClick: () => onOpenSection("all"),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenSection("all");
              }
            }
          },
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__top" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__icon" }, /* @__PURE__ */ import_react7.default.createElement($C, { className: "size-4", "aria-hidden": true })), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__label" }, t2("home.stripVault"))),
          /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-kpi-card__main" }, /* @__PURE__ */ import_react7.default.createElement("strong", { className: "atlas-kpi-card__val" }, /* @__PURE__ */ import_react7.default.createElement(AnimatedNumber, { value: kpi.activeNotes })), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-kpi-card__meta" }, "收件箱 ", kpi.inboxPending, " · 收录 ", kpi.collected, "（消化 ", kpi.digestionRate, "%）"))
        ), /* @__PURE__ */ import_react7.default.createElement(
          "button",
          {
            type: "button",
            className: `atlas-analytics-toggle${analyticsOpen ? " is-open" : ""}`,
            "aria-expanded": analyticsOpen,
            onClick: onToggleAnalytics
          },
          /* @__PURE__ */ import_react7.default.createElement(Y2, { className: "size-3.5", "aria-hidden": true }),
          analyticsOpen ? t2("home.analyticsOpen") : t2("home.analyticsClosed")
        )));
      }
      function computeTreemap(items, width, height) {
        const valid = items.filter((item) => item.count > 0);
        if (!valid.length) return [];
        const result = [];
        function partition(slice, x, y, w, h) {
          if (slice.length === 1) {
            result.push({ x, y, w, h, item: slice[0].item, idx: slice[0].idx });
            return;
          }
          const total = slice.reduce((acc, s) => acc + s.item.count, 0);
          let running = 0;
          let split = 1;
          for (let i = 0; i < slice.length - 1; i += 1) {
            running += slice[i].item.count;
            split = i + 1;
            if (running >= total / 2) break;
          }
          const left = slice.slice(0, split);
          const right = slice.slice(split);
          const leftRatio = left.reduce((acc, s) => acc + s.item.count, 0) / total;
          if (w >= h) {
            const lw = w * leftRatio;
            partition(left, x, y, lw, h);
            partition(right, x + lw, y, w - lw, h);
          } else {
            const lh = h * leftRatio;
            partition(left, x, y, w, lh);
            partition(right, x, y + lh, w, h - lh);
          }
        }
        partition(
          valid.map((item, idx) => ({ item, idx })),
          0,
          0,
          width,
          height
        );
        return result;
      }
      function SectionTreemapCard({
        t: t2,
        sections,
        onOpenSection
      }) {
        const [hovered, setHovered] = import_react7.default.useState(null);
        const rects = import_react7.default.useMemo(() => computeTreemap(sections, 100, 100), [sections]);
        return /* @__PURE__ */ import_react7.default.createElement("section", { className: "atlas-bento-card" }, /* @__PURE__ */ import_react7.default.createElement("header", { className: "atlas-bento-card__head" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react7.default.createElement(hy, { className: "size-4 text-[var(--atlas-muted)]", "aria-hidden": true }), /* @__PURE__ */ import_react7.default.createElement("h3", { className: "atlas-bento-card__title" }, t2("dashboard.sections"))), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-bento-card__caption" }, hovered ? `${hovered.label} · ${hovered.count} 篇 (${hovered.share}%)` : `${sections.length} 个活跃分区`)), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-treemap" }, rects.map((rect) => {
          const palette = CHART_PALETTE[rect.idx % CHART_PALETTE.length];
          const isSmall = rect.w < 22 || rect.h < 22;
          const isHovered = hovered?.section === rect.item.section;
          return /* @__PURE__ */ import_react7.default.createElement(
            "button",
            {
              key: rect.item.section,
              type: "button",
              className: `atlas-treemap__cell${isSmall ? " is-compact" : ""}${isHovered ? " is-hovered" : ""}`,
              style: {
                left: `${rect.x}%`,
                top: `${rect.y}%`,
                width: `${rect.w}%`,
                height: `${rect.h}%`,
                ["--cell-fill"]: palette.fill,
                ["--cell-soft"]: palette.soft
              },
              title: `${rect.item.section}：${rect.item.count} 篇 (${rect.item.share}%)`,
              onMouseEnter: () => setHovered(rect.item),
              onMouseLeave: () => setHovered(null),
              onFocus: () => setHovered(rect.item),
              onBlur: () => setHovered(null),
              onClick: () => onOpenSection(rect.item.section)
            },
            /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-treemap__inner" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-treemap__name" }, rect.item.label), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-treemap__num" }, rect.item.count, !isSmall && /* @__PURE__ */ import_react7.default.createElement("small", null, " · ", rect.item.share, "%")), !isSmall && rect.item.children.length > 0 && rect.h > 36 && /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-treemap__subs" }, rect.item.children.slice(0, 2).map((c) => `${c.label} ${c.count}`).join(" · ")))
          );
        }), hovered && /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-treemap__popover", "aria-hidden": "true" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-treemap__popover-head" }, /* @__PURE__ */ import_react7.default.createElement("strong", null, hovered.section), /* @__PURE__ */ import_react7.default.createElement("span", null, hovered.count, " 篇 · ", hovered.share, "%")), hovered.children.length > 0 && /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-treemap__popover-subs" }, hovered.children.slice(0, 3).map((c) => `${c.label} (${c.count})`).join(" · ")))));
      }
      function PlatformDonutCard({
        t: t2,
        platforms,
        totalCollected,
        digestionRate,
        activePlatform,
        onSelectPlatform
      }) {
        const [hovered, setHovered] = import_react7.default.useState(null);
        const radius = 52;
        const stroke = 14;
        const circ = 2 * Math.PI * radius;
        const gap = platforms.length > 1 ? 6 : 0;
        let offset = 0;
        const segments = platforms.map((entry, idx) => {
          const fraction = totalCollected > 0 ? entry.count / totalCollected : 0;
          const rawLen = fraction * circ;
          const len = Math.max(4, rawLen - gap);
          const seg = {
            entry,
            color: CHART_PALETTE[idx % CHART_PALETTE.length].fill,
            len,
            offset
          };
          offset += rawLen;
          return seg;
        });
        const focusEntry = platforms.find((p2) => p2.platform === (hovered ?? activePlatform)) ?? null;
        return /* @__PURE__ */ import_react7.default.createElement("section", { className: "atlas-bento-card" }, /* @__PURE__ */ import_react7.default.createElement("header", { className: "atlas-bento-card__head" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react7.default.createElement(xg, { className: "size-4 text-[var(--atlas-muted)]", "aria-hidden": true }), /* @__PURE__ */ import_react7.default.createElement("h3", { className: "atlas-bento-card__title" }, t2("dashboard.platforms"))), activePlatform ? /* @__PURE__ */ import_react7.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-link-reset",
            onClick: () => onSelectPlatform(null)
          },
          activePlatform,
          " ✕"
        ) : /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-bento-card__caption" }, platforms.length, " 个来源平台")), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-donut-layout" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-donut-svg-wrap" }, /* @__PURE__ */ import_react7.default.createElement("svg", { viewBox: "0 0 140 140", className: "atlas-donut-svg", role: "img", "aria-label": t2("dashboard.platforms") }, /* @__PURE__ */ import_react7.default.createElement(
          "circle",
          {
            cx: "70",
            cy: "70",
            r: radius,
            fill: "none",
            stroke: "var(--atlas-track)",
            strokeWidth: stroke
          }
        ), segments.map((seg) => {
          const isSelected = activePlatform === seg.entry.platform;
          const isHover = hovered === seg.entry.platform;
          const dimmed = Boolean(activePlatform && !isSelected);
          return /* @__PURE__ */ import_react7.default.createElement(
            "circle",
            {
              key: seg.entry.platform,
              cx: "70",
              cy: "70",
              r: radius,
              fill: "none",
              stroke: seg.color,
              strokeWidth: isHover || isSelected ? stroke + 3 : stroke,
              strokeDasharray: `${seg.len} ${circ - seg.len}`,
              strokeDashoffset: -seg.offset,
              strokeLinecap: "round",
              transform: "rotate(-90 70 70)",
              className: "atlas-donut-arc",
              style: { opacity: dimmed ? 0.32 : 1 },
              onMouseEnter: () => setHovered(seg.entry.platform),
              onMouseLeave: () => setHovered(null),
              onClick: () => onSelectPlatform(isSelected ? null : seg.entry.platform)
            }
          );
        })), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-donut-center" }, /* @__PURE__ */ import_react7.default.createElement("strong", { className: "atlas-donut-center__val" }, focusEntry ? `${focusEntry.share}%` : totalCollected), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-donut-center__sub" }, focusEntry ? `${focusEntry.count} 篇` : `转化 ${digestionRate}%`))), /* @__PURE__ */ import_react7.default.createElement("ul", { className: "atlas-donut-legend" }, segments.map((seg) => {
          const isSelected = activePlatform === seg.entry.platform;
          return /* @__PURE__ */ import_react7.default.createElement("li", { key: seg.entry.platform }, /* @__PURE__ */ import_react7.default.createElement(
            "button",
            {
              type: "button",
              className: `atlas-donut-legend__row${isSelected ? " is-active" : ""}`,
              onMouseEnter: () => setHovered(seg.entry.platform),
              onMouseLeave: () => setHovered(null),
              onClick: () => onSelectPlatform(isSelected ? null : seg.entry.platform)
            },
            /* @__PURE__ */ import_react7.default.createElement("i", { style: { background: seg.color }, "aria-hidden": "true" }),
            /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-donut-legend__name", title: seg.entry.platform }, seg.entry.platform),
            /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-donut-legend__val" }, seg.entry.count, /* @__PURE__ */ import_react7.default.createElement("small", null, " · ", seg.entry.share, "%"))
          ));
        }))));
      }
      function AuthorsAndHeatmapCard({
        t: t2,
        authors,
        heatmap,
        activeAuthor,
        onSelectAuthor
      }) {
        const [mode, setMode] = import_react7.default.useState(() => {
          try {
            const saved = window.localStorage.getItem("dsh-llm-wiki:right-chart");
            if (saved === "authors" || saved === "heatmap") return saved;
          } catch {
          }
          return "authors";
        });
        const [hoverDay, setHoverDay] = import_react7.default.useState(null);
        const [hoverAuthor, setHoverAuthor] = import_react7.default.useState(null);
        const maxCount = Math.max(1, ...authors.map((a) => a.count));
        const switchMode = (next) => {
          setMode(next);
          try {
            window.localStorage.setItem("dsh-llm-wiki:right-chart", next);
          } catch {
          }
        };
        return /* @__PURE__ */ import_react7.default.createElement("section", { className: "atlas-bento-card" }, /* @__PURE__ */ import_react7.default.createElement("header", { className: "atlas-bento-card__head" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center gap-2" }, mode === "authors" ? /* @__PURE__ */ import_react7.default.createElement(LR, { className: "size-4 text-[var(--atlas-muted)]", "aria-hidden": true }) : /* @__PURE__ */ import_react7.default.createElement(N5, { className: "size-4 text-[var(--atlas-muted)]", "aria-hidden": true }), /* @__PURE__ */ import_react7.default.createElement("h3", { className: "atlas-bento-card__title" }, mode === "authors" ? t2("dashboard.authors") : t2("dashboard.heatmap"))), /* @__PURE__ */ import_react7.default.createElement(ButtonGroup, { size: "small", "aria-label": "切换视图" }, /* @__PURE__ */ import_react7.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            selected: mode === "authors",
            onClick: () => switchMode("authors")
          },
          t2("dashboard.authors")
        ), /* @__PURE__ */ import_react7.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            selected: mode === "heatmap",
            onClick: () => switchMode("heatmap")
          },
          t2("dashboard.heatmap")
        ))), mode === "authors" ? /* @__PURE__ */ import_react7.default.createElement("div", { key: "authors", className: "atlas-crossfade" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-author-legend" }, /* @__PURE__ */ import_react7.default.createElement("span", null, hoverAuthor ? `${hoverAuthor.author} · ${hoverAuthor.count} 篇（沉淀率 ${hoverAuthor.digestRate}%）` : "底条 = 收录量 · 绿条 = 已消化"), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-author-legend__dots", "aria-hidden": "true" }, /* @__PURE__ */ import_react7.default.createElement("i", { className: "is-total" }), /* @__PURE__ */ import_react7.default.createElement("i", { className: "is-digested" }))), /* @__PURE__ */ import_react7.default.createElement("ul", { className: "atlas-author-list" }, authors.slice(0, 5).map((entry, idx) => {
          const isSelected = activeAuthor === entry.author;
          const totalPct = Math.max(12, Math.round(entry.count / maxCount * 100));
          const digestedPct = entry.count > 0 ? Math.round((entry.digested ?? 0) / entry.count * 100) : 0;
          return /* @__PURE__ */ import_react7.default.createElement("li", { key: entry.author }, /* @__PURE__ */ import_react7.default.createElement(
            "button",
            {
              type: "button",
              className: `atlas-author-row${isSelected ? " is-active" : ""}`,
              "aria-pressed": isSelected,
              onMouseEnter: () => setHoverAuthor(entry),
              onMouseLeave: () => setHoverAuthor(null),
              onClick: () => onSelectAuthor(isSelected ? null : entry.author)
            },
            /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-author-row__rank" }, idx + 1),
            /* @__PURE__ */ import_react7.default.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-author-row__top" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-author-row__name", title: entry.author }, entry.author), entry.platform && /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-author-row__plat" }, entry.platform)), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-author-bar", "aria-hidden": "true" }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-author-bar__total", style: { width: `${totalPct}%` } }, /* @__PURE__ */ import_react7.default.createElement("i", { style: { width: `${digestedPct}%` } })))),
            /* @__PURE__ */ import_react7.default.createElement(Counter, { color: isSelected ? "primary" : "neutral" }, entry.count)
          ));
        }))) : heatmap ? /* @__PURE__ */ import_react7.default.createElement("div", { key: "heatmap", className: "atlas-heatmap-wrap atlas-crossfade" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-heatmap-meta" }, /* @__PURE__ */ import_react7.default.createElement("span", null, hoverDay ? `${hoverDay.date} · ${hoverDay.count} 篇变动` : `近 12 周活跃 ${heatmap.activeDays} 天 · 共 ${heatmap.totalInWindow} 篇`), /* @__PURE__ */ import_react7.default.createElement("span", { className: "atlas-heatmap-legend", "aria-hidden": "true" }, "少", /* @__PURE__ */ import_react7.default.createElement("i", { "data-tier": "0" }), /* @__PURE__ */ import_react7.default.createElement("i", { "data-tier": "1" }), /* @__PURE__ */ import_react7.default.createElement("i", { "data-tier": "2" }), /* @__PURE__ */ import_react7.default.createElement("i", { "data-tier": "3" }), /* @__PURE__ */ import_react7.default.createElement("i", { "data-tier": "4" }), "多")), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-heatmap-grid" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-heatmap-weekdays", "aria-hidden": "true" }, /* @__PURE__ */ import_react7.default.createElement("span", null, "一"), /* @__PURE__ */ import_react7.default.createElement("span", null), /* @__PURE__ */ import_react7.default.createElement("span", null, "三"), /* @__PURE__ */ import_react7.default.createElement("span", null), /* @__PURE__ */ import_react7.default.createElement("span", null, "五"), /* @__PURE__ */ import_react7.default.createElement("span", null), /* @__PURE__ */ import_react7.default.createElement("span", null, "日")), /* @__PURE__ */ import_react7.default.createElement("div", { className: "atlas-heatmap-cols" }, heatmap.weeks.map((week, wIdx) => /* @__PURE__ */ import_react7.default.createElement("div", { key: wIdx, className: "atlas-heatmap-col" }, week.map((day) => /* @__PURE__ */ import_react7.default.createElement(
          "span",
          {
            key: day.date,
            className: `atlas-heatmap-cell${day.future ? " is-future" : ""}`,
            "data-tier": day.tier,
            title: `${day.date}：${day.count} 篇`,
            onMouseEnter: () => setHoverDay({ date: day.date, count: day.count }),
            onMouseLeave: () => setHoverDay(null)
          }
        ))))))) : null);
      }

      // src/home-daily-feed.tsx
      var import_react14 = __toESM(require("react"), 1);

      // src/components/foundations/scroll-fade/scroll-fade.tsx
      var import_react9 = require("react");
      var SCROLL_FADE_DISTANCE = 24;
      function useScrollFade(distance = SCROLL_FADE_DISTANCE) {
        const [progress, setProgress] = (0, import_react9.useState)(0);
        const onScroll = (0, import_react9.useCallback)(
          (event) => setProgress(Math.min(1, Math.max(0, event.currentTarget.scrollTop) / distance)),
          [distance]
        );
        const reset = (0, import_react9.useCallback)(() => setProgress(0), []);
        return { progress, onScroll, reset };
      }
      function ScrollFade({ progress, surfaceClassName = "from-background-primary-default", className }) {
        return /* @__PURE__ */ React.createElement("div", { "aria-hidden": true, className: cx("pointer-events-none absolute inset-x-0 top-0 z-10 h-6", className) }, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "absolute inset-0 backdrop-blur-[1px] [mask-image:linear-gradient(to_bottom,black,transparent)]",
            style: { opacity: progress }
          }
        ), /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "absolute inset-x-0 top-0 h-4 backdrop-blur-[4px] [mask-image:linear-gradient(to_bottom,black,transparent)]",
            style: { opacity: progress }
          }
        ), /* @__PURE__ */ React.createElement("div", { className: cx("absolute inset-0 bg-linear-to-b to-transparent", surfaceClassName), style: { opacity: progress } }));
      }

      // src/home-radar-panel.tsx
      var import_react10 = __toESM(require("react"), 1);
      function relationMeta(t2, rel) {
        if (rel === "corroborates") return { label: t2("radar.relCorroborates"), color: "orange" };
        if (rel === "contrasts") return { label: t2("radar.relContrasts"), color: "orange" };
        if (rel === "extends") return { label: t2("radar.relExtends"), color: "soft" };
        return { label: t2("radar.relNovel"), color: "soft" };
      }
      function formatHour(hour, minute) {
        return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      }
      function HomeRadarPanel({
        t: t2,
        radarState,
        onRefreshRadar,
        onOpenDoc,
        onVaultChanged,
        onToast,
        managingSources,
        onToggleManage,
        patrolling,
        onPatrolNow
      }) {
        const [index, setIndex] = import_react10.default.useState(0);
        const [decidingAction, setDecidingAction] = import_react10.default.useState(null);
        const [savingSources, setSavingSources] = import_react10.default.useState(false);
        const [newName, setNewName] = import_react10.default.useState("");
        const [newPlatform, setNewPlatform] = import_react10.default.useState("AIHOT 精选");
        const [newUrl, setNewUrl] = import_react10.default.useState("");
        const fade = useScrollFade(24);
        const data = radarState.status === "ready" ? radarState.data : null;
        const items = data?.items ?? [];
        const safeIndex = items.length ? index % items.length : 0;
        const current = items[safeIndex] ?? null;
        import_react10.default.useEffect(() => {
          if (items.length > 0 && index >= items.length) {
            setIndex(0);
          }
        }, [items.length, index]);
        async function handleDecide(item, action) {
          if (decidingAction) return;
          setDecidingAction(action);
          try {
            const res = await postRadarDecide(item.id, action);
            onRefreshRadar();
            if (action === "ingest") {
              onVaultChanged();
              const detailHint = res.contentProvenance === "extracted" ? "已提取网页正文并按 6 段式规范精编入库" : "已按 6 段式规范基于公开摘要入库（原站受限已标注）";
              onToast({
                tone: "success",
                message: detailHint,
                actionLabel: res.relPath ? "去精读" : void 0,
                onAction: res.relPath ? () => onOpenDoc(res.relPath) : void 0
              });
            } else if (action === "later") {
              onToast({ tone: "info", message: "已移至「稍后审阅」" });
              setIndex((i) => i + 1);
            } else {
              onToast({ tone: "info", message: "已忽略，后续巡检自动去重" });
            }
          } catch (cause) {
            onToast({
              tone: "warn",
              message: cause instanceof ApiError ? cause.message : String(cause)
            });
          } finally {
            setDecidingAction(null);
          }
        }
        async function saveSourcesPatch(nextSources, nextSchedule) {
          setSavingSources(true);
          try {
            await putRadarSources({ sources: nextSources, schedule: nextSchedule });
            onRefreshRadar();
            onToast({ tone: "success", message: "订阅源设置已保存" });
          } catch (cause) {
            onToast({
              tone: "warn",
              message: cause instanceof ApiError ? cause.message : String(cause)
            });
          } finally {
            setSavingSources(false);
          }
        }
        function handleAddSource(event) {
          event.preventDefault();
          if (!data) return;
          const url = newUrl.trim();
          if (!/^https?:\/\//i.test(url)) {
            onToast({ tone: "warn", message: "请输入有效的 AIHOT / RSS / Atom 链接（以 http:// 或 https:// 开头）" });
            return;
          }
          const name = newName.trim() || new URL(url).hostname;
          const isAihot = /aihot\.news\/api\/v1\/agent/i.test(url);
          const added = {
            id: `custom-${Date.now().toString(36)}`,
            name,
            platform: newPlatform.trim() || (isAihot ? "AIHOT 精选" : "博客"),
            author: name,
            url,
            kind: isAihot ? "aihot" : url.includes("atom") ? "atom" : "rss",
            enabled: true,
            note: isAihot ? "AIHOT 匿名只读干货流" : "自定义 RSS / Atom 订阅源"
          };
          setNewName("");
          setNewUrl("");
          void saveSourcesPatch([...data.sources, added]);
        }
        if (radarState.status === "loading") {
          return /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-empty" }, "正在读取干货雷达…");
        }
        if (radarState.status === "error" || !data) {
          return /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-empty" }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "atlas-radar-empty__icon" }, /* @__PURE__ */ import_react10.default.createElement(_M, { className: "size-5", "aria-hidden": true })), /* @__PURE__ */ import_react10.default.createElement("strong", { className: "atlas-radar-empty__title" }, "干货雷达等待宿主重启生效"), /* @__PURE__ */ import_react10.default.createElement("p", { className: "atlas-radar-empty__hint" }, "新注册的 ", /* @__PURE__ */ import_react10.default.createElement("code", null, "/api/llm-wiki/radar"), " 接口需要完全重启一次 DSH 客户端加载。重启前你可以先切换到「温故知新」或「精读初遇」。"));
        }
        if (managingSources) {
          return /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-sources" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-sources__bar" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex flex-wrap items-center gap-2 text-xs text-[var(--atlas-muted)]" }, /* @__PURE__ */ import_react10.default.createElement(gB, { className: "size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react10.default.createElement("span", null, "每晚自动巡检："), /* @__PURE__ */ import_react10.default.createElement(
            "select",
            {
              className: "atlas-radar-select",
              value: data.schedule.hour,
              disabled: savingSources,
              onChange: (e) => {
                const hour = Number(e.target.value);
                void saveSourcesPatch(data.sources, { ...data.schedule, hour, minute: 0 });
              }
            },
            [19, 20, 21, 22, 23].map((h) => /* @__PURE__ */ import_react10.default.createElement("option", { key: h, value: h }, formatHour(h, 0)))
          ), /* @__PURE__ */ import_react10.default.createElement("label", { className: "flex items-center gap-1 cursor-pointer" }, /* @__PURE__ */ import_react10.default.createElement(
            "input",
            {
              type: "checkbox",
              checked: data.schedule.enabled,
              disabled: savingSources,
              onChange: (e) => void saveSourcesPatch(data.sources, { ...data.schedule, enabled: e.target.checked })
            }
          ), /* @__PURE__ */ import_react10.default.createElement("span", null, "开启"))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react10.default.createElement(
            Button,
            {
              size: "xs",
              variant: "secondary",
              leadingIcon: dZ,
              disabled: patrolling,
              onClick: onPatrolNow
            },
            patrolling ? t2("radar.patrolling") : t2("radar.patrolNow")
          ), /* @__PURE__ */ import_react10.default.createElement(Button, { size: "xs", variant: "primary", onClick: () => onToggleManage(false) }, t2("radar.backToQueue")))), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "atlas-radar-source-list" }, data.sources.map((src) => /* @__PURE__ */ import_react10.default.createElement("li", { key: src.id, className: "atlas-radar-source-item" }, /* @__PURE__ */ import_react10.default.createElement("label", { className: "flex min-w-0 flex-1 items-start gap-2 cursor-pointer" }, /* @__PURE__ */ import_react10.default.createElement(
            "input",
            {
              type: "checkbox",
              className: "mt-1",
              checked: src.enabled,
              disabled: savingSources,
              onChange: (e) => {
                const next = data.sources.map(
                  (s) => s.id === src.id ? { ...s, enabled: e.target.checked } : s
                );
                void saveSourcesPatch(next);
              }
            }
          ), /* @__PURE__ */ import_react10.default.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react10.default.createElement("strong", { className: "truncate text-[13px] font-semibold text-[var(--atlas-ink)]" }, src.name), /* @__PURE__ */ import_react10.default.createElement(Chip, { variant: "caption", color: src.kind === "aihot" ? "orange" : "soft" }, src.kind === "aihot" ? "AIHOT 干货源" : src.platform)), /* @__PURE__ */ import_react10.default.createElement("span", { className: "block truncate text-[11.5px] text-[var(--atlas-muted)]" }, src.note || src.url))), /* @__PURE__ */ import_react10.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-radar-source-del",
              title: "移除此订阅源",
              disabled: savingSources,
              onClick: () => void saveSourcesPatch(data.sources.filter((s) => s.id !== src.id))
            },
            /* @__PURE__ */ import_react10.default.createElement(M6, { className: "size-3.5", "aria-hidden": true })
          )))), /* @__PURE__ */ import_react10.default.createElement("form", { className: "atlas-radar-add-form", onSubmit: handleAddSource }, /* @__PURE__ */ import_react10.default.createElement(
            "input",
            {
              type: "text",
              className: "atlas-radar-input",
              placeholder: "信源名称（如：AIHOT 搜索 / WeWe-RSS）",
              value: newName,
              onChange: (e) => setNewName(e.target.value)
            }
          ), /* @__PURE__ */ import_react10.default.createElement(
            "input",
            {
              type: "url",
              className: "atlas-radar-input is-url",
              placeholder: "支持 aihot.news Agent API 或任意 RSS / Atom 链接",
              value: newUrl,
              onChange: (e) => setNewUrl(e.target.value)
            }
          ), /* @__PURE__ */ import_react10.default.createElement(Button, { size: "xs", variant: "primary", leadingIcon: p, type: "submit", disabled: savingSources }, "添加")));
        }
        if (!current) {
          return /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-empty" }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "atlas-radar-empty__icon" }, /* @__PURE__ */ import_react10.default.createElement(_M, { className: "size-5", "aria-hidden": true })), /* @__PURE__ */ import_react10.default.createElement("strong", { className: "atlas-radar-empty__title" }, t2("radar.emptyTitle")), /* @__PURE__ */ import_react10.default.createElement("p", { className: "atlas-radar-empty__hint" }, t2("radar.emptyHint"), " · ", "监控 ", data.counts.sourcesEnabled, " 个高信噪比源（已接入 AIHOT 精选干货流）", data.schedule.enabled ? ` · 每晚 ${formatHour(data.schedule.hour, data.schedule.minute)} 自动精编` : ""), data.lastPatrolSummary && /* @__PURE__ */ import_react10.default.createElement("p", { className: "atlas-radar-empty__meta" }, "上次巡检：滤除 ", data.lastPatrolSummary.filteredCount, " 条快讯噪音 · 检查 ", data.lastPatrolSummary.sourcesChecked, " 个信源"), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center gap-2 pt-2" }, /* @__PURE__ */ import_react10.default.createElement(
            Button,
            {
              size: "small",
              variant: "primary",
              leadingIcon: dZ,
              disabled: patrolling,
              onClick: onPatrolNow
            },
            patrolling ? t2("radar.patrolling") : t2("radar.patrolNow")
          ), /* @__PURE__ */ import_react10.default.createElement(
            Button,
            {
              size: "small",
              variant: "secondary",
              leadingIcon: Ov,
              onClick: () => onToggleManage(true)
            },
            t2("radar.manageSources")
          )));
        }
        return /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-stage-wrap" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-stage" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-stage__meta" }, /* @__PURE__ */ import_react10.default.createElement(Chip, { variant: "caption", color: "orange", className: "gap-1" }, /* @__PURE__ */ import_react10.default.createElement(_M, { className: "size-3.5 shrink-0", "aria-hidden": true }), current.category), current.articleType && /* @__PURE__ */ import_react10.default.createElement(Chip, { variant: "caption", color: "soft" }, current.articleType), /* @__PURE__ */ import_react10.default.createElement("span", { className: "atlas-feed-stage__submeta" }, current.platform, " · ", current.author, current.readingMinutes ? ` · 约 ${current.readingMinutes}m 精读` : ""), /* @__PURE__ */ import_react10.default.createElement("span", { className: "atlas-feed-stage__counter" }, safeIndex + 1, " / ", items.length)), /* @__PURE__ */ import_react10.default.createElement("div", { className: "relative min-h-0 flex-1 overflow-hidden" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-scroller", onScroll: fade.onScroll }, /* @__PURE__ */ import_react10.default.createElement("div", { key: current.id, className: "atlas-editorial-split is-slide-next" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-editorial-main" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "atlas-feed-item-title is-editorial" }, current.title), current.coreProblem && /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-problem-callout" }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "atlas-problem-callout__label" }, /* @__PURE__ */ import_react10.default.createElement(bi, { className: "size-3.5 shrink-0", "aria-hidden": true }), "解决的真问题"), /* @__PURE__ */ import_react10.default.createElement("p", { className: "atlas-problem-callout__text" }, current.coreProblem)), current.takeaways.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("ul", { className: "atlas-feed-bullets is-editorial" }, current.takeaways.slice(0, 3).map((line, i) => /* @__PURE__ */ import_react10.default.createElement("li", { key: i }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "atlas-feed-bullet-idx" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ import_react10.default.createElement("span", null, line)))) : /* @__PURE__ */ import_react10.default.createElement("p", { className: "atlas-feed-para" }, current.summary)), /* @__PURE__ */ import_react10.default.createElement("aside", { className: "atlas-editorial-aside" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-relations is-sidebar" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-relations__head" }, /* @__PURE__ */ import_react10.default.createElement(OA, { className: "size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react10.default.createElement("span", null, t2("radar.relations"))), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "atlas-radar-relations__list" }, (current.relations ?? []).slice(0, 3).map((rel, i) => {
          const rm = relationMeta(t2, rel.relation);
          return /* @__PURE__ */ import_react10.default.createElement("li", { key: i, className: "atlas-radar-relation-card" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex flex-wrap items-center gap-1.5" }, /* @__PURE__ */ import_react10.default.createElement(Chip, { variant: "caption", color: rm.color }, rm.label), rel.relPath ? /* @__PURE__ */ import_react10.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-inline-chip is-link",
              onClick: () => onOpenDoc(rel.relPath)
            },
            /* @__PURE__ */ import_react10.default.createElement(um, { className: "size-3", "aria-hidden": true }),
            rel.title
          ) : /* @__PURE__ */ import_react10.default.createElement("span", { className: "text-[12px] font-medium text-[var(--atlas-ink)]" }, rel.title)), /* @__PURE__ */ import_react10.default.createElement("p", { className: "atlas-radar-relation-reason" }, rel.reason));
        }))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-radar-spec-note" }, /* @__PURE__ */ import_react10.default.createElement("span", null, "点「收入知识库」将自动抓取原文并按"), /* @__PURE__ */ import_react10.default.createElement("strong", null, " 6 段式精读规范 "), /* @__PURE__ */ import_react10.default.createElement("span", null, "归档入库与更新看板。"))))), /* @__PURE__ */ import_react10.default.createElement(ScrollFade, { progress: fade.progress, surfaceClassName: "from-[var(--atlas-paper-bg)]" })), /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-dock" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-dock__pill" }, items.length > 1 && /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-dock-icon",
            "aria-label": t2("feed.prev"),
            onClick: () => setIndex((cur) => (cur - 1 + items.length) % items.length)
          },
          /* @__PURE__ */ import_react10.default.createElement(J1, { className: "size-4", "aria-hidden": true })
        ), /* @__PURE__ */ import_react10.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-dock-icon",
            "aria-label": t2("feed.next"),
            onClick: () => setIndex((cur) => (cur + 1) % items.length)
          },
          /* @__PURE__ */ import_react10.default.createElement(r2, { className: "size-4", "aria-hidden": true })
        )), /* @__PURE__ */ import_react10.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-dock-btn",
            disabled: Boolean(decidingAction),
            onClick: () => handleDecide(current, "dismiss")
          },
          /* @__PURE__ */ import_react10.default.createElement(P7, { className: "size-3.5", "aria-hidden": true }),
          t2("radar.dismiss")
        ), /* @__PURE__ */ import_react10.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-dock-btn",
            disabled: Boolean(decidingAction),
            onClick: () => handleDecide(current, "later")
          },
          /* @__PURE__ */ import_react10.default.createElement(g4, { className: "size-3.5", "aria-hidden": true }),
          t2("radar.later")
        ), /* @__PURE__ */ import_react10.default.createElement(
          "a",
          {
            className: "atlas-dock-btn",
            href: current.url,
            target: "_blank",
            rel: "noreferrer",
            title: current.url
          },
          /* @__PURE__ */ import_react10.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true }),
          t2("vault.source")
        )), /* @__PURE__ */ import_react10.default.createElement("div", { className: "atlas-feed-dock__right" }, /* @__PURE__ */ import_react10.default.createElement(
          Button,
          {
            size: "small",
            variant: "primary",
            leadingIcon: s7,
            disabled: Boolean(decidingAction),
            onClick: () => handleDecide(current, "ingest")
          },
          decidingAction === "ingest" ? "抓原文精编中…" : t2("radar.ingest")
        )))));
      }

      // src/home-radar-grid.tsx
      var import_react12 = __toESM(require("react"), 1);
      var CATEGORIES = [
        { id: "all", label: "全部" },
        { id: "tip", label: "实战教程" },
        { id: "paper", label: "实证论文" },
        { id: "opinion", label: "深度观点" }
      ];
      function inferCategory(item) {
        if (item.knowledgeCategory === "tip" || item.knowledgeCategory === "paper" || item.knowledgeCategory === "opinion") {
          return item.knowledgeCategory;
        }
        if (item.articleType === "实证研究" || item.category === "实证研究") return "paper";
        if (item.articleType === "深度观点") return "opinion";
        return "tip";
      }
      function categoryLabel(cat) {
        if (cat === "paper") return "实证论文";
        if (cat === "opinion") return "深度观点";
        return "实战教程";
      }
      function useShawnPreviewDynamics(scrollRef, resetKey) {
        const rafRef = import_react12.default.useRef(null);
        const apply2 = import_react12.default.useCallback(() => {
          rafRef.current = null;
          const container = scrollRef.current;
          if (!container) return;
          const blocks = container.querySelectorAll("[data-shawn-block]");
          const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
          if (reduced || container.scrollTop <= 2) {
            blocks.forEach((b) => {
              b.style.transform = "";
              b.style.opacity = "";
            });
            return;
          }
          const cRect = container.getBoundingClientRect();
          const topBand = 40;
          const bottomBand = 34;
          blocks.forEach((b) => {
            const r = b.getBoundingClientRect();
            const relTop = r.top - cRect.top;
            const relBottom = cRect.bottom - r.bottom;
            let scale = 1;
            let opacity = 1;
            if (relTop < topBand) {
              const p2 = Math.min(1, Math.max(0, (topBand - relTop) / (topBand + 24)));
              scale = 1 - p2 * 0.05;
              opacity = 1 - p2 * 0.7;
            } else if (relBottom < bottomBand) {
              const p2 = Math.min(1, Math.max(0, (bottomBand - relBottom) / (bottomBand + 24)));
              opacity = 1 - p2 * 0.45;
            }
            b.style.transform = `scale(${scale.toFixed(3)})`;
            b.style.opacity = opacity.toFixed(3);
          });
        }, [scrollRef]);
        const schedule = import_react12.default.useCallback(() => {
          if (rafRef.current !== null) return;
          rafRef.current = window.requestAnimationFrame(apply2);
        }, [apply2]);
        import_react12.default.useEffect(() => {
          const el = scrollRef.current;
          if (!el) return;
          el.scrollTop = 0;
          schedule();
          return () => {
            if (rafRef.current !== null) {
              window.cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
          };
        }, [resetKey, schedule, scrollRef]);
        return schedule;
      }
      function HomeRadarGrid({
        state,
        onDate,
        onRead,
        onOpenDoc
      }) {
        const [category, setCategory] = import_react12.default.useState("all");
        const [selectedId, setSelectedId] = import_react12.default.useState(null);
        const previewScrollRef = import_react12.default.useRef(null);
        const fade = useScrollFade(24);
        const data = state.status === "ready" ? state.data : null;
        const dates = data?.dates ?? [];
        const items = import_react12.default.useMemo(() => {
          if (!data) return [];
          return data.items.filter((i) => category === "all" || inferCategory(i) === category);
        }, [data, category]);
        const activeItem = import_react12.default.useMemo(() => {
          if (!items.length) return null;
          return items.find((i) => i.id === selectedId) ?? items[0];
        }, [items, selectedId]);
        const activeIndex = activeItem ? items.findIndex((i) => i.id === activeItem.id) : -1;
        const scheduleShawn = useShawnPreviewDynamics(previewScrollRef, `${data?.date ?? ""}:${activeItem?.id ?? ""}`);
        import_react12.default.useEffect(() => {
          fade.reset();
        }, [activeItem?.id, data?.date]);
        if (state.status !== "ready" || !data) {
          return /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-empty" }, /* @__PURE__ */ import_react12.default.createElement("span", { className: "atlas-radar-empty__icon" }, /* @__PURE__ */ import_react12.default.createElement(_M, { className: "size-5", "aria-hidden": true })), /* @__PURE__ */ import_react12.default.createElement("strong", { className: "atlas-radar-empty__title" }, state.status === "loading" ? "正在读取当日日报…" : "日报暂不可用"), /* @__PURE__ */ import_react12.default.createElement("p", { className: "atlas-radar-empty__hint" }, state.status === "loading" ? "正在同步今日 AI 知识精选" : "请重启宿主客户端或稍后点击右上角刷新重试。"));
        }
        const at = dates.findIndex((d) => d.date === data.date);
        const guideText = activeItem?.aiGuide || activeItem?.summary || "";
        const reasonText = activeItem?.recommendReason || activeItem?.coreProblem || "";
        const showReason = Boolean(reasonText && reasonText.trim() !== guideText.trim());
        const linkedDocs = (activeItem?.relations ?? []).filter((r) => r.relPath);
        return /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-desk" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-desk__bar" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-date" }, /* @__PURE__ */ import_react12.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-radar-date__btn",
            "aria-label": "前一天",
            disabled: at < 0 || at + 1 >= dates.length,
            onClick: () => onDate(dates[at + 1].date)
          },
          /* @__PURE__ */ import_react12.default.createElement(J1, { className: "size-4", "aria-hidden": true })
        ), /* @__PURE__ */ import_react12.default.createElement(
          "select",
          {
            className: "atlas-radar-date__select",
            "aria-label": "选择日报日期",
            value: data.date,
            onChange: (e) => onDate(e.target.value)
          },
          dates.map((d) => /* @__PURE__ */ import_react12.default.createElement("option", { key: d.date, value: d.date }, d.date, d.pending > 0 ? ` · ${d.pending} 篇` : ""))
        ), /* @__PURE__ */ import_react12.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-radar-date__btn",
            "aria-label": "后一天",
            disabled: at <= 0,
            onClick: () => onDate(dates[at - 1].date)
          },
          /* @__PURE__ */ import_react12.default.createElement(r2, { className: "size-4", "aria-hidden": true })
        )), /* @__PURE__ */ import_react12.default.createElement(ButtonGroup, { size: "small", "aria-label": "按知识类型筛选" }, CATEGORIES.map((opt) => /* @__PURE__ */ import_react12.default.createElement(
          ButtonGroupItem,
          {
            key: opt.id,
            size: "small",
            selected: category === opt.id,
            onClick: () => setCategory(opt.id)
          },
          opt.label
        )))), activeItem ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-split" }, /* @__PURE__ */ import_react12.default.createElement("nav", { className: "atlas-radar-split__list", "aria-label": "当日干货目录" }, items.map((item) => {
          const isSelected = item.id === activeItem.id;
          const cat = inferCategory(item);
          const processed = item.status !== "pending";
          const hasWikiLink = Boolean(item.relations?.some((r) => r.relPath));
          return /* @__PURE__ */ import_react12.default.createElement(
            "button",
            {
              key: item.id,
              type: "button",
              className: `atlas-radar-toc-item${isSelected ? " is-selected" : ""}${processed ? " is-processed" : ""}`,
              "aria-current": isSelected ? "true" : void 0,
              onClick: () => setSelectedId(item.id)
            },
            /* @__PURE__ */ import_react12.default.createElement("span", { className: "atlas-radar-toc-item__title" }, item.title),
            /* @__PURE__ */ import_react12.default.createElement("span", { className: "atlas-radar-toc-item__meta" }, /* @__PURE__ */ import_react12.default.createElement("span", null, categoryLabel(cat)), /* @__PURE__ */ import_react12.default.createElement("span", null, "·"), /* @__PURE__ */ import_react12.default.createElement("span", { className: "truncate" }, item.author || item.platform), hasWikiLink && /* @__PURE__ */ import_react12.default.createElement("i", { className: "atlas-radar-toc-item__dot", title: "可联动已有 Wiki", "aria-hidden": "true" }))
          );
        })), /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-split__stage" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-feed-stage__meta" }, /* @__PURE__ */ import_react12.default.createElement(Chip, { variant: "caption", color: "orange", className: "gap-1" }, /* @__PURE__ */ import_react12.default.createElement(_M, { className: "size-3.5 shrink-0", "aria-hidden": true }), categoryLabel(inferCategory(activeItem))), /* @__PURE__ */ import_react12.default.createElement("span", { className: "atlas-feed-stage__submeta" }, activeItem.platform, " · ", activeItem.author, activeItem.aiScore ? ` · AI ${activeItem.aiScore}` : ""), /* @__PURE__ */ import_react12.default.createElement("span", { className: "atlas-feed-stage__counter" }, activeIndex + 1, " / ", items.length)), /* @__PURE__ */ import_react12.default.createElement("div", { className: "relative min-h-0 flex-1 overflow-hidden" }, /* @__PURE__ */ import_react12.default.createElement(
          "div",
          {
            ref: previewScrollRef,
            className: "atlas-feed-scroller is-radar-preview",
            onScroll: (e) => {
              fade.onScroll(e);
              scheduleShawn();
            }
          },
          /* @__PURE__ */ import_react12.default.createElement("div", { key: activeItem.id, className: "atlas-radar-preview-content is-slide-next" }, /* @__PURE__ */ import_react12.default.createElement("h3", { "data-shawn-block": true, className: "atlas-feed-item-title is-editorial" }, activeItem.title), guideText && /* @__PURE__ */ import_react12.default.createElement("p", { "data-shawn-block": true, className: "atlas-radar-preview-guide" }, guideText), showReason && /* @__PURE__ */ import_react12.default.createElement("div", { "data-shawn-block": true, className: "atlas-problem-callout" }, /* @__PURE__ */ import_react12.default.createElement("span", { className: "atlas-problem-callout__label" }, /* @__PURE__ */ import_react12.default.createElement(OA, { className: "size-3.5 shrink-0", "aria-hidden": true }), "推荐看点"), /* @__PURE__ */ import_react12.default.createElement("p", { className: "atlas-problem-callout__text" }, reasonText)), linkedDocs.length > 0 && /* @__PURE__ */ import_react12.default.createElement("div", { "data-shawn-block": true, className: "atlas-feed-tags" }, linkedDocs.slice(0, 3).map((rel) => /* @__PURE__ */ import_react12.default.createElement(
            "button",
            {
              key: rel.relPath,
              type: "button",
              className: "atlas-inline-chip is-link",
              onClick: () => rel.relPath && onOpenDoc?.(rel.relPath)
            },
            /* @__PURE__ */ import_react12.default.createElement(um, { className: "size-3", "aria-hidden": true }),
            rel.title
          ))))
        ), /* @__PURE__ */ import_react12.default.createElement(ScrollFade, { progress: fade.progress, surfaceClassName: "from-[var(--atlas-paper-bg)]" })), /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-feed-dock" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-feed-dock__pill" }, activeItem.aihotUrl && /* @__PURE__ */ import_react12.default.createElement(
          "a",
          {
            className: "atlas-dock-btn",
            href: activeItem.aihotUrl,
            target: "_blank",
            rel: "noreferrer",
            title: "在 AIHOT 原站查看"
          },
          /* @__PURE__ */ import_react12.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true }),
          "AIHOT 原站"
        ), /* @__PURE__ */ import_react12.default.createElement(
          "a",
          {
            className: "atlas-dock-btn",
            href: activeItem.url,
            target: "_blank",
            rel: "noreferrer",
            title: activeItem.url
          },
          /* @__PURE__ */ import_react12.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true }),
          "打开原文"
        )), /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-feed-dock__right" }, /* @__PURE__ */ import_react12.default.createElement(
          Button,
          {
            size: "small",
            variant: "primary",
            trailingIcon: i2,
            onClick: () => onRead(activeItem, data.date)
          },
          "阅读全文与决策"
        ))))) : /* @__PURE__ */ import_react12.default.createElement("div", { className: "atlas-radar-empty" }, /* @__PURE__ */ import_react12.default.createElement("strong", { className: "atlas-radar-empty__title" }, data.date, " 暂无该分类干货"), /* @__PURE__ */ import_react12.default.createElement("p", { className: "atlas-radar-empty__hint" }, "可以切换其它知识分类、回翻前一天日报，或点击右上角刷新按钮同步当日最新精选。")));
      }

      // src/home-daily-feed.tsx
      var CHANNELS = [
        { id: "radar", labelKey: "feed.channelRadar" },
        { id: "fading", labelKey: "feed.channelFading" },
        { id: "unread", labelKey: "feed.channelUnread" }
      ];
      function hookColorOf(kind) {
        if (kind === "fading" || kind === "link") return "orange";
        return "soft";
      }
      function kindIconOf(kind) {
        if (kind === "fading") return gB;
        if (kind === "link") return um;
        if (kind === "unread" || kind === "stale") return c4;
        return nm;
      }
      function useShawnScrollDynamics(scrollRef, resetKey) {
        const rafRef = import_react14.default.useRef(null);
        const measureAndApply = import_react14.default.useCallback(() => {
          rafRef.current = null;
          const container = scrollRef.current;
          if (!container) return;
          const blocks = container.querySelectorAll("[data-shawn-block]");
          const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
          if (reduced || container.scrollTop <= 2) {
            blocks.forEach((block) => {
              block.style.transform = "";
              block.style.opacity = "";
            });
            return;
          }
          const cRect = container.getBoundingClientRect();
          const topBand = 44;
          const bottomBand = 38;
          blocks.forEach((block) => {
            const rect = block.getBoundingClientRect();
            const relTop = rect.top - cRect.top;
            const relBottom = cRect.bottom - rect.bottom;
            let scale = 1;
            let opacity = 1;
            if (relTop < topBand) {
              const progress = Math.min(1, Math.max(0, (topBand - relTop) / (topBand + 24)));
              scale = 1 - progress * 0.055;
              opacity = 1 - progress * 0.72;
            } else if (relBottom < bottomBand) {
              const progress = Math.min(1, Math.max(0, (bottomBand - relBottom) / (bottomBand + 24)));
              opacity = 1 - progress * 0.45;
            }
            block.style.transform = `scale(${scale.toFixed(3)})`;
            block.style.opacity = opacity.toFixed(3);
          });
        }, [scrollRef]);
        const schedule = import_react14.default.useCallback(() => {
          if (rafRef.current !== null) return;
          rafRef.current = window.requestAnimationFrame(measureAndApply);
        }, [measureAndApply]);
        import_react14.default.useEffect(() => {
          const container = scrollRef.current;
          if (!container) return;
          container.scrollTop = 0;
          schedule();
          return () => {
            if (rafRef.current !== null) {
              window.cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
          };
        }, [resetKey, schedule, scrollRef]);
        return schedule;
      }
      function HomeDailyFeed({
        t: t2,
        mode,
        onModeChange,
        feedState,
        radarState,
        busy,
        onShuffle,
        onRefreshRadar,
        onRadarDate,
        onReadRadar,
        onOpenDoc,
        onAsk,
        onChanged,
        onToast
      }) {
        const [index, setIndex] = import_react14.default.useState(0);
        const [dir, setDir] = import_react14.default.useState("next");
        const [actionBusy, setActionBusy] = import_react14.default.useState(false);
        const [managingSources, setManagingSources] = import_react14.default.useState(false);
        const [patrolling, setPatrolling] = import_react14.default.useState(false);
        const handlePatrolNow = import_react14.default.useCallback(async () => {
          if (patrolling) return;
          setPatrolling(true);
          try {
            const res = await postRadarPatrol();
            onRefreshRadar();
            const s = res.summary;
            const msg = s.addedCount > 0 ? `巡检完成：精选 ${s.addedCount} 篇干货，滤除 ${s.filteredCount} 条噪音` : s.filteredCount > 0 ? `巡检完成：暂无新高信噪比干货（已滤除 ${s.filteredCount} 条噪音）` : `巡检完成：监控的 ${s.sourcesChecked} 个信源暂无更新`;
            onToast({ tone: s.addedCount > 0 ? "success" : "info", message: msg });
          } catch (cause) {
            onToast({
              tone: "warn",
              message: cause instanceof ApiError ? cause.message : String(cause)
            });
          } finally {
            setPatrolling(false);
          }
        }, [patrolling, onRefreshRadar, onToast]);
        const scrollerRef = import_react14.default.useRef(null);
        const fade = useScrollFade(26);
        const items = feedState.status === "ready" ? feedState.data.items : [];
        const safeIndex = items.length ? index % items.length : 0;
        const current = items[safeIndex] ?? null;
        const radarPending = radarState.status === "ready" ? radarState.data.counts.pending : 0;
        const scheduleShawn = useShawnScrollDynamics(scrollerRef, `${mode}:${current?.id ?? ""}`);
        import_react14.default.useEffect(() => {
          setIndex(0);
          setDir("next");
          if (mode !== "radar") setManagingSources(false);
          fade.reset();
        }, [mode, feedState.status === "ready" ? feedState.data.seed : 0]);
        const stepCard = import_react14.default.useCallback(
          (delta) => {
            if (!items.length) return;
            setDir(delta >= 0 ? "next" : "prev");
            setIndex((cur) => (cur + delta + items.length) % items.length);
            fade.reset();
          },
          [items.length, fade]
        );
        const handleKeyDown = (event) => {
          if (mode === "radar") return;
          if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            stepCard(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepCard(-1);
          }
        };
        async function advanceDocStatus(item) {
          if (!item.relPath || !item.digestStatus) return;
          const prevStatus = item.digestStatus;
          const nextStatus = prevStatus === "ingested" ? "linked" : "practiced";
          setActionBusy(true);
          try {
            await postVaultDigest(item.relPath, nextStatus);
            onChanged();
            const targetPath = item.relPath;
            onToast({
              tone: "success",
              message: nextStatus === "linked" ? "已标为「已关联」" : "已标为「已实战」",
              actionLabel: "撤销",
              onAction: () => {
                postVaultDigest(targetPath, prevStatus).then(() => {
                  onChanged();
                  onToast({ tone: "info", message: "已撤销状态变更" });
                }).catch(() => {
                });
              }
            });
          } catch (cause) {
            onToast({
              tone: "warn",
              message: cause instanceof ApiError ? cause.message : String(cause)
            });
          } finally {
            setActionBusy(false);
          }
        }
        function askCurrent(item) {
          if (!item.relPath) return;
          onAsk({
            mode: "ask",
            text: item.title,
            fieldText: "",
            cardId: item.relPath,
            field: "",
            card: item.title,
            question: "",
            context: item.excerpt,
            sourceType: "vault-doc",
            docPath: item.relPath,
            initialAsk: t2("dashboard.quizPrompt")
          });
        }
        const KindIcon = current ? kindIconOf(current.kind) : OA;
        const memDisplay = current?.memory ? getMemoryDisplay(current.memory.tier) : null;
        return /* @__PURE__ */ import_react14.default.createElement(
          "section",
          {
            className: "atlas-feed-card",
            tabIndex: 0,
            "aria-label": t2("feed.title"),
            "aria-busy": busy,
            onKeyDown: handleKeyDown
          },
          /* @__PURE__ */ import_react14.default.createElement("header", { className: "atlas-feed-card__head" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-card__brand" }, /* @__PURE__ */ import_react14.default.createElement("span", { className: "atlas-feed-card__icon-wrap" }, mode === "radar" ? /* @__PURE__ */ import_react14.default.createElement(_M, { className: "size-4", "aria-hidden": true }) : /* @__PURE__ */ import_react14.default.createElement(M3, { className: "size-4", "aria-hidden": true })), /* @__PURE__ */ import_react14.default.createElement("h2", { className: "atlas-feed-card__title" }, mode === "radar" ? t2("radar.title") : t2("feed.title")), mode === "radar" && radarPending > 0 && /* @__PURE__ */ import_react14.default.createElement(Counter, { color: "primary" }, radarPending)), /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-card__controls" }, /* @__PURE__ */ import_react14.default.createElement(ButtonGroup, { size: "small", "aria-label": t2("feed.title") }, CHANNELS.map((option) => /* @__PURE__ */ import_react14.default.createElement(
            ButtonGroupItem,
            {
              key: option.id,
              size: "small",
              selected: mode === option.id,
              onClick: () => onModeChange(option.id)
            },
            t2(option.labelKey),
            option.id === "radar" && radarPending > 0 && mode !== "radar" ? ` · ${radarPending}` : ""
          ))), mode === "radar" ? /* @__PURE__ */ import_react14.default.createElement(import_react14.default.Fragment, null, /* @__PURE__ */ import_react14.default.createElement(
            IconButton,
            {
              size: "small",
              icon: dZ,
              "aria-label": t2("radar.patrolNow"),
              title: patrolling ? t2("radar.patrolling") : t2("radar.patrolNow"),
              className: patrolling ? "atlas-spin-btn is-spinning" : "atlas-spin-btn",
              disabled: patrolling,
              onClick: handlePatrolNow
            }
          ), /* @__PURE__ */ import_react14.default.createElement(
            IconButton,
            {
              size: "small",
              icon: Ov,
              "aria-label": managingSources ? t2("radar.backToQueue") : t2("radar.manageSources"),
              title: managingSources ? t2("radar.backToQueue") : t2("radar.manageSources"),
              onClick: () => setManagingSources((v) => !v)
            }
          )) : /* @__PURE__ */ import_react14.default.createElement(
            IconButton,
            {
              size: "small",
              icon: _d,
              "aria-label": t2("feed.shuffle"),
              title: t2("feed.shuffle"),
              onClick: onShuffle
            }
          ))),
          mode === "radar" ? managingSources ? /* @__PURE__ */ import_react14.default.createElement(
            HomeRadarPanel,
            {
              t: t2,
              radarState,
              onRefreshRadar,
              onOpenDoc,
              onVaultChanged: onChanged,
              onToast,
              managingSources,
              onToggleManage: setManagingSources,
              patrolling,
              onPatrolNow: handlePatrolNow
            }
          ) : /* @__PURE__ */ import_react14.default.createElement(HomeRadarGrid, { state: radarState, onDate: onRadarDate, onRead: onReadRadar, onOpenDoc }) : current ? /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-stage-wrap" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-stage" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-stage__meta" }, /* @__PURE__ */ import_react14.default.createElement(Chip, { variant: "caption", color: hookColorOf(current.kind), className: "gap-1" }, /* @__PURE__ */ import_react14.default.createElement(KindIcon, { className: "size-3.5 shrink-0", "aria-hidden": true }), current.hookLabel), memDisplay && current.memory && current.memory.tier !== "unread" && /* @__PURE__ */ import_react14.default.createElement(Chip, { variant: "caption", color: memDisplay.chipColor }, memDisplay.label), /* @__PURE__ */ import_react14.default.createElement("span", { className: "atlas-feed-stage__submeta" }, current.subtitle, current.readingMinutes ? ` · ${current.readingMinutes}m` : ""), /* @__PURE__ */ import_react14.default.createElement("span", { className: "atlas-feed-stage__counter" }, safeIndex + 1, " / ", items.length)), /* @__PURE__ */ import_react14.default.createElement("div", { className: "relative min-h-0 flex-1 overflow-hidden" }, /* @__PURE__ */ import_react14.default.createElement(
            "div",
            {
              ref: scrollerRef,
              className: "atlas-feed-scroller",
              onScroll: (event) => {
                fade.onScroll(event);
                scheduleShawn();
              }
            },
            /* @__PURE__ */ import_react14.default.createElement(
              "div",
              {
                key: current.id,
                className: `atlas-editorial-split ${dir === "next" ? "is-slide-next" : "is-slide-prev"}`
              },
              /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-editorial-main" }, /* @__PURE__ */ import_react14.default.createElement("h3", { "data-shawn-block": true, className: "atlas-feed-item-title is-editorial" }, current.title), current.quote && /* @__PURE__ */ import_react14.default.createElement("blockquote", { "data-shawn-block": true, className: "atlas-feed-quote" }, "“", current.quote, "”"), current.bullets.length > 0 ? /* @__PURE__ */ import_react14.default.createElement("ul", { className: "atlas-feed-bullets is-editorial" }, current.bullets.map((line, i) => /* @__PURE__ */ import_react14.default.createElement("li", { key: i, "data-shawn-block": true }, /* @__PURE__ */ import_react14.default.createElement("span", { className: "atlas-feed-bullet-idx" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ import_react14.default.createElement("span", null, line)))) : current.excerpt && /* @__PURE__ */ import_react14.default.createElement("p", { "data-shawn-block": true, className: "atlas-feed-para" }, current.excerpt)),
              /* @__PURE__ */ import_react14.default.createElement("aside", { className: "atlas-editorial-aside" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-radar-relations is-sidebar" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-radar-relations__head" }, /* @__PURE__ */ import_react14.default.createElement(OA, { className: "size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react14.default.createElement("span", null, "记忆状态与关联双链")), current.memory && /* @__PURE__ */ import_react14.default.createElement("p", { className: "atlas-radar-relation-reason" }, describeMemoryFootprint(current.memory)), current.wikiTargets.length > 0 && /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex flex-wrap gap-1.5" }, current.wikiTargets.slice(0, 4).map((target) => /* @__PURE__ */ import_react14.default.createElement(
                "button",
                {
                  key: target,
                  type: "button",
                  className: "atlas-inline-chip is-link",
                  onClick: () => onOpenDoc(target)
                },
                /* @__PURE__ */ import_react14.default.createElement(um, { className: "size-3", "aria-hidden": true }),
                target.split("/").pop()?.replace(/\.md$/, "")
              ))), current.tags.length > 0 && /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex flex-wrap gap-1.5" }, current.tags.slice(0, 6).map((tag) => /* @__PURE__ */ import_react14.default.createElement(Chip, { key: tag, variant: "caption", color: "soft" }, "#", tag))), !current.memory && current.wikiTargets.length === 0 && current.tags.length === 0 && /* @__PURE__ */ import_react14.default.createElement("p", { className: "atlas-radar-relation-reason" }, "点击下方「去精读」沉浸阅读超过 1 分钟，系统将自动为它建立艾宾浩斯记忆曲线。")))
            )
          ), /* @__PURE__ */ import_react14.default.createElement(ScrollFade, { progress: fade.progress, surfaceClassName: "from-[var(--atlas-paper-bg)]" })), /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-dock" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-dock__pill" }, /* @__PURE__ */ import_react14.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-dock-icon",
              "aria-label": t2("feed.prev"),
              title: `${t2("feed.prev")} (←)`,
              onClick: () => stepCard(-1)
            },
            /* @__PURE__ */ import_react14.default.createElement(J1, { className: "size-4", "aria-hidden": true })
          ), current.relPath && /* @__PURE__ */ import_react14.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-dock-btn",
              onClick: () => onOpenDoc(current.relPath)
            },
            /* @__PURE__ */ import_react14.default.createElement(c4, { className: "size-3.5", "aria-hidden": true }),
            t2("dashboard.read")
          ), /* @__PURE__ */ import_react14.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-dock-btn",
              onClick: () => askCurrent(current)
            },
            /* @__PURE__ */ import_react14.default.createElement(OA, { className: "size-3.5", "aria-hidden": true }),
            t2("dashboard.quiz")
          ), current.sourceUrl && /* @__PURE__ */ import_react14.default.createElement(
            "a",
            {
              className: "atlas-dock-icon",
              href: current.sourceUrl,
              target: "_blank",
              rel: "noreferrer",
              title: t2("vault.source"),
              "aria-label": t2("vault.source")
            },
            /* @__PURE__ */ import_react14.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true })
          )), /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-dock__right" }, current.relPath && current.digestStatus && current.digestStatus !== "practiced" && /* @__PURE__ */ import_react14.default.createElement(
            Button,
            {
              size: "small",
              variant: "secondary",
              leadingIcon: l7,
              disabled: actionBusy,
              onClick: () => advanceDocStatus(current)
            },
            current.digestStatus === "ingested" ? t2("feed.markLinked") : t2("feed.markPracticed")
          ), /* @__PURE__ */ import_react14.default.createElement(
            Button,
            {
              size: "small",
              variant: "primary",
              trailingIcon: r2,
              onClick: () => stepCard(1)
            },
            t2("feed.next")
          ))))) : /* @__PURE__ */ import_react14.default.createElement("div", { className: "atlas-feed-empty" }, t2("feed.empty"))
        );
      }

      // src/home-flow-board.tsx
      var import_react16 = __toESM(require("react"), 1);

      // src/components/base/badges/status-dot.tsx
      var styles6 = sortCx({
        base: "inline-flex size-3 shrink-0 items-center justify-center rounded-full",
        halo: {
          green: "bg-status-dot-green-halo",
          yellow: "bg-status-dot-yellow-halo",
          indigo: "bg-status-dot-indigo-halo"
        },
        dot: {
          green: "bg-green-500",
          yellow: "bg-yellow-500",
          indigo: "bg-indigo-500"
        }
      });
      function StatusDot({ color = "green", className, ref, ...props }) {
        return /* @__PURE__ */ React.createElement(
          "span",
          {
            ref,
            "aria-hidden": true,
            className: cx(styles6.base, styles6.halo[color], className),
            ...props
          },
          /* @__PURE__ */ React.createElement("span", { className: cx("size-1.5 rounded-full", styles6.dot[color]) })
        );
      }

      // src/home-flow-board.tsx
      var MEMORY_FILTERS = [
        { id: "all", labelKey: "memory.all" },
        { id: "anchored", labelKey: "memory.anchored" },
        { id: "fresh", labelKey: "memory.fresh" },
        { id: "fading", labelKey: "memory.fading" },
        { id: "unread", labelKey: "memory.unread" }
      ];
      var COLUMNS = [
        {
          id: "ingested",
          labelKey: "digest.ingested",
          dotColor: "yellow",
          chipColor: "orange",
          nextStatus: "linked",
          nextLabel: "→ 标为已关联"
        },
        {
          id: "linked",
          labelKey: "digest.linked",
          dotColor: "indigo",
          chipColor: "blue",
          nextStatus: "practiced",
          nextLabel: "→ 标为已实战"
        },
        {
          id: "practiced",
          labelKey: "digest.practiced",
          dotColor: "green",
          chipColor: "lime",
          nextStatus: "ingested",
          nextLabel: "重回待消化"
        }
      ];
      function platformChipColor(_platform) {
        return "soft";
      }
      function FlowCard({
        t: t2,
        item,
        expanded,
        pending,
        compact,
        onToggle,
        onOpenDoc,
        onAsk,
        onChangeStatus
      }) {
        const colMeta = COLUMNS.find((c) => c.id === item.digestStatus) ?? COLUMNS[0];
        return /* @__PURE__ */ import_react16.default.createElement(
          "article",
          {
            className: `atlas-flow-card${expanded ? " is-expanded" : ""}${compact ? " is-compact" : ""}`,
            "data-status": item.digestStatus
          },
          /* @__PURE__ */ import_react16.default.createElement(
            "div",
            {
              role: "button",
              tabIndex: 0,
              "aria-expanded": expanded,
              className: "atlas-flow-card__trigger",
              onClick: onToggle,
              onKeyDown: (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onToggle();
                }
              }
            },
            /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__top" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex min-w-0 items-center gap-1.5" }, /* @__PURE__ */ import_react16.default.createElement(StatusDot, { color: colMeta.dotColor }), /* @__PURE__ */ import_react16.default.createElement(Chip, { variant: "caption", color: platformChipColor(item.platform) }, item.platform ?? t2("vault.unlabeled")), item.author && /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-flow-card__author", title: item.author }, item.author)), /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-flow-card__chevron", "aria-hidden": "true" }, /* @__PURE__ */ import_react16.default.createElement(f1, { className: "size-4" }))),
            /* @__PURE__ */ import_react16.default.createElement("h4", { className: "atlas-flow-card__title" }, item.title),
            !expanded && item.excerpt && /* @__PURE__ */ import_react16.default.createElement("p", { className: "atlas-flow-card__excerpt" }, item.excerpt),
            /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__foot" }, /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-flow-card__meta" }, /* @__PURE__ */ import_react16.default.createElement(gB, { className: "size-3", "aria-hidden": true }), item.date ?? "—", item.memory && item.memory.totalActiveSec >= 20 ? ` · 已读 ${formatReadingDuration(item.memory.totalActiveSec)}` : item.readingMinutes ? ` · 约 ${item.readingMinutes}m` : ""), /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-flow-card__meta" }, item.wikiTargets.length > 0 && /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-flow-card__links-count" }, /* @__PURE__ */ import_react16.default.createElement(um, { className: "size-3", "aria-hidden": true }), item.wikiTargets.length), /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-memory-pill", "data-tier": item.memory?.tier ?? "unread" }, /* @__PURE__ */ import_react16.default.createElement("i", { style: { background: getMemoryDisplay(item.memory?.tier).dotColor }, "aria-hidden": "true" }), getMemoryDisplay(item.memory?.tier).shortLabel)))
          ),
          /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__accordion", "aria-hidden": !expanded }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__accordion-inner" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__expanded-body" }, item.bullets && item.bullets.length > 0 ? /* @__PURE__ */ import_react16.default.createElement("ul", { className: "atlas-flow-card__bullets" }, item.bullets.slice(0, 3).map((b, i) => /* @__PURE__ */ import_react16.default.createElement("li", { key: i }, b))) : item.excerpt ? /* @__PURE__ */ import_react16.default.createElement("p", { className: "atlas-flow-card__full-excerpt" }, item.excerpt) : null, (item.wikiTargets.length > 0 || item.tags && item.tags.length > 0) && /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__chips" }, item.wikiTargets.map((target) => /* @__PURE__ */ import_react16.default.createElement(
            "button",
            {
              key: target,
              type: "button",
              className: "atlas-inline-chip is-link",
              onClick: (e) => {
                e.stopPropagation();
                onOpenDoc(target);
              }
            },
            /* @__PURE__ */ import_react16.default.createElement(um, { className: "size-3", "aria-hidden": true }),
            target.split("/").pop()?.replace(/\.md$/, "")
          )), (item.tags ?? []).slice(0, 3).map((tag) => /* @__PURE__ */ import_react16.default.createElement(Chip, { key: tag, variant: "caption", color: "soft" }, "#", tag))), /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__actions" }, /* @__PURE__ */ import_react16.default.createElement(
            Button,
            {
              size: "xs",
              variant: "primary",
              leadingIcon: c4,
              onClick: () => onOpenDoc(item.relPath)
            },
            t2("dashboard.read")
          ), /* @__PURE__ */ import_react16.default.createElement(
            Button,
            {
              size: "xs",
              variant: "secondary",
              leadingIcon: OA,
              onClick: () => onAsk(item)
            },
            t2("dashboard.quiz")
          ), item.digestStatus !== "practiced" && /* @__PURE__ */ import_react16.default.createElement(
            Button,
            {
              size: "xs",
              variant: "secondary",
              leadingIcon: l7,
              disabled: pending,
              onClick: () => onChangeStatus(item, colMeta.nextStatus)
            },
            colMeta.nextLabel
          ), /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__trailing" }, item.digestStatus === "practiced" && /* @__PURE__ */ import_react16.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-flow-card__demote",
              disabled: pending,
              title: "退回待消化",
              onClick: () => onChangeStatus(item, "ingested")
            },
            /* @__PURE__ */ import_react16.default.createElement(b1, { className: "size-3", "aria-hidden": true }),
            "退回"
          ), item.sourceUrl && /* @__PURE__ */ import_react16.default.createElement(
            "a",
            {
              className: "atlas-flow-card__ext",
              href: item.sourceUrl,
              target: "_blank",
              rel: "noreferrer",
              title: item.sourceUrl
            },
            /* @__PURE__ */ import_react16.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true })
          ))))))
        );
      }
      function HomeFlowBoard({
        t: t2,
        items,
        viewMode,
        onViewModeChange,
        memoryFilter,
        onMemoryFilterChange,
        activePlatform,
        activeAuthor,
        onClearFilters,
        pendingPath,
        error,
        onOpenDoc,
        onAsk,
        onChangeStatus
      }) {
        const [expandedPath, setExpandedPath] = import_react16.default.useState(null);
        const hasFilters = Boolean(activePlatform || activeAuthor || memoryFilter !== "all");
        const toggleCard = (relPath) => setExpandedPath((cur) => cur === relPath ? null : relPath);
        return /* @__PURE__ */ import_react16.default.createElement("section", { className: "atlas-flow-section" }, /* @__PURE__ */ import_react16.default.createElement("header", { className: "atlas-flow-section__head" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react16.default.createElement("h3", { className: "atlas-bento-card__title" }, t2("dashboard.flow")), /* @__PURE__ */ import_react16.default.createElement(Counter, null, items.length), viewMode !== "board" && /* @__PURE__ */ import_react16.default.createElement(ButtonGroup, { size: "small", "aria-label": t2("home.stripMemory") }, MEMORY_FILTERS.map((opt) => /* @__PURE__ */ import_react16.default.createElement(
          ButtonGroupItem,
          {
            key: opt.id,
            size: "small",
            selected: memoryFilter === opt.id,
            onClick: () => onMemoryFilterChange(opt.id)
          },
          t2(opt.labelKey)
        ))), activePlatform && /* @__PURE__ */ import_react16.default.createElement(Chip, { variant: "caption", color: "orange" }, "平台：", activePlatform), activeAuthor && /* @__PURE__ */ import_react16.default.createElement(Chip, { variant: "caption", color: "orange" }, "作者：", activeAuthor), hasFilters && /* @__PURE__ */ import_react16.default.createElement("button", { type: "button", className: "atlas-link-reset", onClick: onClearFilters }, t2("dashboard.clearFilters"), " ✕")), /* @__PURE__ */ import_react16.default.createElement(ButtonGroup, { size: "small", "aria-label": "切换视图" }, /* @__PURE__ */ import_react16.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            leadingIcon: yn,
            selected: viewMode === "board",
            onClick: () => onViewModeChange("board")
          },
          t2("dashboard.viewBoard")
        ), /* @__PURE__ */ import_react16.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            leadingIcon: Un,
            selected: viewMode === "grid",
            onClick: () => onViewModeChange("grid")
          },
          t2("dashboard.viewGrid")
        ), /* @__PURE__ */ import_react16.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            leadingIcon: Bm,
            selected: viewMode === "list",
            onClick: () => onViewModeChange("list")
          },
          t2("dashboard.viewList")
        ))), error && /* @__PURE__ */ import_react16.default.createElement("p", { className: "dsh-llm-wiki__ask-error", role: "alert" }, error), viewMode === "board" ? /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-kanban-grid" }, COLUMNS.map((col) => {
          const colItems = items.filter((item) => item.digestStatus === col.id);
          return /* @__PURE__ */ import_react16.default.createElement("div", { key: col.id, className: "atlas-kanban-col" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-kanban-col__head" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react16.default.createElement(StatusDot, { color: col.dotColor }), /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-kanban-col__label" }, t2(col.labelKey))), /* @__PURE__ */ import_react16.default.createElement(Counter, null, colItems.length)), colItems.length > 0 ? /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-kanban-col__cards" }, colItems.map((item) => /* @__PURE__ */ import_react16.default.createElement(
            FlowCard,
            {
              key: item.relPath,
              t: t2,
              item,
              expanded: expandedPath === item.relPath,
              pending: pendingPath === item.relPath,
              onToggle: () => toggleCard(item.relPath),
              onOpenDoc,
              onAsk,
              onChangeStatus
            }
          ))) : /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-kanban-col__empty" }, t2("state.empty")));
        })) : viewMode === "grid" ? items.length > 0 ? /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-cards-grid" }, items.map((item) => /* @__PURE__ */ import_react16.default.createElement(
          FlowCard,
          {
            key: item.relPath,
            t: t2,
            item,
            expanded: expandedPath === item.relPath,
            pending: pendingPath === item.relPath,
            onToggle: () => toggleCard(item.relPath),
            onOpenDoc,
            onAsk,
            onChangeStatus
          }
        ))) : /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-kanban-col__empty" }, t2("state.empty")) : items.length > 0 ? /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-list-stack" }, items.map((item) => {
          const colMeta = COLUMNS.find((c) => c.id === item.digestStatus) ?? COLUMNS[0];
          const expanded = expandedPath === item.relPath;
          return /* @__PURE__ */ import_react16.default.createElement("div", { key: item.relPath, className: `atlas-list-row${expanded ? " is-expanded" : ""}` }, /* @__PURE__ */ import_react16.default.createElement(
            "div",
            {
              role: "button",
              tabIndex: 0,
              "aria-expanded": expanded,
              className: "atlas-list-row__bar",
              onClick: () => toggleCard(item.relPath),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleCard(item.relPath);
                }
              }
            },
            /* @__PURE__ */ import_react16.default.createElement(StatusDot, { color: colMeta.dotColor }),
            /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-list-row__title" }, item.title),
            /* @__PURE__ */ import_react16.default.createElement(Chip, { variant: "caption", color: platformChipColor(item.platform) }, item.platform ?? t2("vault.unlabeled")),
            /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-list-row__author" }, item.author ?? "—"),
            /* @__PURE__ */ import_react16.default.createElement("span", { className: "atlas-list-row__date" }, item.date ?? "—"),
            /* @__PURE__ */ import_react16.default.createElement(
              "button",
              {
                type: "button",
                className: "atlas-list-row__open",
                title: t2("dashboard.read"),
                onClick: (e) => {
                  e.stopPropagation();
                  onOpenDoc(item.relPath);
                }
              },
              /* @__PURE__ */ import_react16.default.createElement(o2, { className: "size-4", "aria-hidden": true })
            )
          ), /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__accordion", "aria-hidden": !expanded }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__accordion-inner" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-list-row__detail" }, item.excerpt && /* @__PURE__ */ import_react16.default.createElement("p", { className: "atlas-flow-card__full-excerpt" }, item.excerpt), /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-flow-card__actions" }, /* @__PURE__ */ import_react16.default.createElement(Button, { size: "xs", variant: "primary", leadingIcon: c4, onClick: () => onOpenDoc(item.relPath) }, t2("dashboard.read")), /* @__PURE__ */ import_react16.default.createElement(Button, { size: "xs", variant: "secondary", leadingIcon: OA, onClick: () => onAsk(item) }, t2("dashboard.quiz")), item.digestStatus !== "practiced" ? /* @__PURE__ */ import_react16.default.createElement(
            Button,
            {
              size: "xs",
              variant: "secondary",
              leadingIcon: l7,
              disabled: pendingPath === item.relPath,
              onClick: () => onChangeStatus(item, colMeta.nextStatus)
            },
            colMeta.nextLabel
          ) : /* @__PURE__ */ import_react16.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-flow-card__demote",
              disabled: pendingPath === item.relPath,
              onClick: () => onChangeStatus(item, "ingested")
            },
            /* @__PURE__ */ import_react16.default.createElement(b1, { className: "size-3", "aria-hidden": true }),
            "退回待消化"
          ))))));
        })) : /* @__PURE__ */ import_react16.default.createElement("div", { className: "atlas-kanban-col__empty" }, t2("state.empty")));
      }

      // src/home-radar-reader.tsx
      var import_react20 = __toESM(require("react"), 1);

      // src/url-safety.mjs
      function safeMarkdownUrl(value, image = false) {
        try {
          const url = new URL(value);
          return image ? ["http:", "https:"].includes(url.protocol) : ["http:", "https:", "mailto:"].includes(url.protocol);
        } catch {
          return false;
        }
      }

      // src/markdown.tsx
      var import_react18 = __toESM(require("react"), 1);
      function copyTextFallback(text) {
        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
          return navigator.clipboard.writeText(text).catch(() => copyViaTextarea(text));
        }
        copyViaTextarea(text);
        return Promise.resolve();
      }
      function copyViaTextarea(text) {
        if (typeof document === "undefined") return;
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch {
        }
        document.body.removeChild(ta);
      }
      function CodeBlock({ code, language }) {
        const [copied, setCopied] = import_react18.default.useState(false);
        const timerRef = import_react18.default.useRef(null);
        import_react18.default.useEffect(
          () => () => {
            if (timerRef.current) clearTimeout(timerRef.current);
          },
          []
        );
        function handleCopy() {
          void copyTextFallback(code).then(() => {
            setCopied(true);
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => setCopied(false), 1800);
          });
        }
        return /* @__PURE__ */ import_react18.default.createElement("div", { className: "dsh-llm-wiki__md-codeblock" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "dsh-llm-wiki__md-codehead" }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "dsh-llm-wiki__md-codelang" }, language || "代码"), /* @__PURE__ */ import_react18.default.createElement(
          "button",
          {
            type: "button",
            className: `dsh-llm-wiki__md-copy${copied ? " is-copied" : ""}`,
            "aria-label": "复制代码",
            onClick: handleCopy
          },
          copied ? /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement(s7, { className: "size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react18.default.createElement("span", null, "已复制")) : /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement(BC, { className: "size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react18.default.createElement("span", null, "复制"))
        )), /* @__PURE__ */ import_react18.default.createElement("pre", { className: "dsh-llm-wiki__md-pre", "data-lang": language || void 0 }, /* @__PURE__ */ import_react18.default.createElement("code", null, code)));
      }
      var INLINE = /(!\[[^\]]*\]\([^)\s]+\)|\[\[[^\]]+\]\]|\[[^\]]*\]\([^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|~~[^~]+~~|https?:\/\/[^\s)<>]+)/g;
      function renderInline(text, ctx, keyPrefix) {
        const nodes = [];
        let cursor = 0;
        let index = 0;
        for (const match of text.matchAll(INLINE)) {
          const token = match[0];
          const at = match.index ?? 0;
          if (at > cursor) nodes.push(text.slice(cursor, at));
          const key = `${keyPrefix}-${index++}`;
          if (token.startsWith("![")) {
            const img = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(token);
            if (!img || !safeMarkdownUrl(img[2], true)) {
              nodes.push(token);
            } else {
              nodes.push(
                /* @__PURE__ */ import_react18.default.createElement("a", { key, href: img[2], target: "_blank", rel: "noreferrer", className: "dsh-llm-wiki__md-img-link" }, /* @__PURE__ */ import_react18.default.createElement(
                  "img",
                  {
                    src: img[2],
                    alt: img[1],
                    className: "dsh-llm-wiki__md-img",
                    loading: "lazy",
                    referrerPolicy: "no-referrer"
                  }
                ))
              );
            }
          } else if (token.startsWith("[[")) {
            const inner = token.slice(2, -2);
            const [rawTarget, rawAlias] = inner.split("|");
            const target = rawTarget.trim();
            const label = (rawAlias ?? rawTarget).trim();
            const rel = ctx.resolveWiki(target);
            nodes.push(
              rel ? /* @__PURE__ */ import_react18.default.createElement(
                "button",
                {
                  key,
                  type: "button",
                  className: "dsh-llm-wiki__wikilink",
                  title: `打开：${target}`,
                  onClick: () => ctx.onOpenDoc(rel)
                },
                label
              ) : /* @__PURE__ */ import_react18.default.createElement("span", { key, className: "dsh-llm-wiki__wikilink is-missing", title: `未找到：${target}` }, label)
            );
          } else if (token.startsWith("[")) {
            const link = /^\[([^\]]*)\]\(([^)\s]+)\)$/.exec(token);
            if (!link || !safeMarkdownUrl(link[2])) {
              nodes.push(token);
            } else {
              nodes.push(
                /* @__PURE__ */ import_react18.default.createElement("a", { key, className: "dsh-llm-wiki__md-link", href: link[2], target: "_blank", rel: "noreferrer" }, link[1] || link[2])
              );
            }
          } else if (token.startsWith("`")) {
            nodes.push(
              /* @__PURE__ */ import_react18.default.createElement("code", { key, className: "dsh-llm-wiki__md-code" }, token.slice(1, -1))
            );
          } else if (token.startsWith("**")) {
            nodes.push(/* @__PURE__ */ import_react18.default.createElement("strong", { key }, token.slice(2, -2)));
          } else if (token.startsWith("~~")) {
            nodes.push(/* @__PURE__ */ import_react18.default.createElement("del", { key }, token.slice(2, -2)));
          } else {
            nodes.push(
              /* @__PURE__ */ import_react18.default.createElement("a", { key, className: "dsh-llm-wiki__md-link", href: token, target: "_blank", rel: "noreferrer" }, token)
            );
          }
          cursor = at + token.length;
        }
        if (cursor < text.length) nodes.push(text.slice(cursor));
        return nodes;
      }
      function splitRow(line) {
        const body = line.trim().replace(/^\|/, "").replace(/\|$/, "");
        return body.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|"));
      }
      function isTableSeparator(line) {
        return /^\|?[\s:|-]+\|[\s:|-]*$/.test(line.trim()) && line.includes("-");
      }
      var STANDALONE_IMAGE = /^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/;
      var BLOCK_START = /^(#{1,4}\s|```|>\s?|\s*[-*+]\s|\s*\d+\.\s|\||\s*!\[[^\]]*\]\([^)\s]+\)\s*$|-{3,}\s*$|\*{3,}\s*$|_{3,}\s*$)/;
      function Markdown({
        content,
        context,
        className
      }) {
        const lines = import_react18.default.useMemo(() => content.replace(/\r\n/g, "\n").split("\n"), [content]);
        const blocks = import_react18.default.useMemo(() => {
          const out = [];
          let i = 0;
          let serial = 0;
          const push = (node) => {
            out.push(/* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, { key: `b${serial++}` }, node));
          };
          while (i < lines.length) {
            const line = lines[i];
            if (!line.trim()) {
              i += 1;
              continue;
            }
            const imgMatch = STANDALONE_IMAGE.exec(line);
            if (imgMatch) {
              const [, alt, src] = imgMatch;
              push(
                /* @__PURE__ */ import_react18.default.createElement("figure", { className: "dsh-llm-wiki__md-figure" }, /* @__PURE__ */ import_react18.default.createElement("a", { href: src, target: "_blank", rel: "noreferrer", className: "dsh-llm-wiki__md-img-link", title: "点击查看原图" }, /* @__PURE__ */ import_react18.default.createElement(
                  "img",
                  {
                    src,
                    alt,
                    className: "dsh-llm-wiki__md-img",
                    loading: "lazy",
                    referrerPolicy: "no-referrer"
                  }
                )), alt && /* @__PURE__ */ import_react18.default.createElement("figcaption", { className: "dsh-llm-wiki__md-figcaption" }, alt))
              );
              i += 1;
              continue;
            }
            if (line.trimStart().startsWith("```")) {
              const language = line.trim().slice(3).trim();
              const code = [];
              i += 1;
              while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
                code.push(lines[i]);
                i += 1;
              }
              i += 1;
              push(/* @__PURE__ */ import_react18.default.createElement(CodeBlock, { code: code.join("\n"), language: language || void 0 }));
              continue;
            }
            const heading = /^(#{1,4})\s+(.*)$/.exec(line);
            if (heading) {
              const level = heading[1].length;
              const Tag = `h${level}`;
              push(/* @__PURE__ */ import_react18.default.createElement(Tag, { className: `dsh-llm-wiki__md-h is-h${level}` }, renderInline(heading[2], context, `h${serial}`)));
              i += 1;
              continue;
            }
            if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
              push(/* @__PURE__ */ import_react18.default.createElement("hr", { className: "dsh-llm-wiki__md-hr" }));
              i += 1;
              continue;
            }
            if (line.trim().startsWith("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
              const header = splitRow(line);
              i += 2;
              const rows = [];
              while (i < lines.length && lines[i].trim().startsWith("|")) {
                rows.push(splitRow(lines[i]));
                i += 1;
              }
              push(
                /* @__PURE__ */ import_react18.default.createElement("div", { className: "dsh-llm-wiki__md-table-wrap" }, /* @__PURE__ */ import_react18.default.createElement("table", { className: "dsh-llm-wiki__md-table" }, /* @__PURE__ */ import_react18.default.createElement("thead", null, /* @__PURE__ */ import_react18.default.createElement("tr", null, header.map((cell, cellIndex) => /* @__PURE__ */ import_react18.default.createElement("th", { key: cellIndex }, renderInline(cell, context, `th${serial}-${cellIndex}`))))), /* @__PURE__ */ import_react18.default.createElement("tbody", null, rows.map((row, rowIndex) => /* @__PURE__ */ import_react18.default.createElement("tr", { key: rowIndex }, row.map((cell, cellIndex) => /* @__PURE__ */ import_react18.default.createElement("td", { key: cellIndex }, renderInline(cell, context, `td${serial}-${rowIndex}-${cellIndex}`))))))))
              );
              continue;
            }
            if (line.trimStart().startsWith(">")) {
              const quote = [];
              while (i < lines.length && lines[i].trimStart().startsWith(">")) {
                quote.push(lines[i].replace(/^\s*>\s?/, ""));
                i += 1;
              }
              push(
                /* @__PURE__ */ import_react18.default.createElement("blockquote", { className: "dsh-llm-wiki__md-quote" }, renderInline(quote.join(" "), context, `q${serial}`))
              );
              continue;
            }
            if (/^\s*[-*+]\s+/.test(line)) {
              const items = [];
              while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
                const raw = lines[i].replace(/^\s*[-*+]\s+/, "");
                const box = /^\[( |x|X)\]\s+/.exec(raw);
                items.push({
                  text: box ? raw.slice(box[0].length) : raw,
                  box: Boolean(box),
                  checked: box ? box[1].toLowerCase() === "x" : false
                });
                i += 1;
              }
              push(
                /* @__PURE__ */ import_react18.default.createElement("ul", { className: "dsh-llm-wiki__md-list" }, items.map((item, itemIndex) => /* @__PURE__ */ import_react18.default.createElement("li", { key: itemIndex, className: item.box ? "is-task" : void 0 }, item.box && /* @__PURE__ */ import_react18.default.createElement("span", { className: `dsh-llm-wiki__md-check${item.checked ? " is-checked" : ""}`, "aria-hidden": "true" }, item.checked ? "✓" : ""), renderInline(item.text, context, `li${serial}-${itemIndex}`))))
              );
              continue;
            }
            if (/^\s*\d+\.\s+/.test(line)) {
              const items = [];
              while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
                items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
                i += 1;
              }
              push(
                /* @__PURE__ */ import_react18.default.createElement("ol", { className: "dsh-llm-wiki__md-list is-ordered" }, items.map((item, itemIndex) => /* @__PURE__ */ import_react18.default.createElement("li", { key: itemIndex }, renderInline(item, context, `ol${serial}-${itemIndex}`))))
              );
              continue;
            }
            const paragraph = [line];
            i += 1;
            while (i < lines.length && lines[i].trim() && !BLOCK_START.test(lines[i])) {
              paragraph.push(lines[i]);
              i += 1;
            }
            push(/* @__PURE__ */ import_react18.default.createElement("p", { className: "dsh-llm-wiki__md-p" }, renderInline(paragraph.join(" "), context, `p${serial}`)));
          }
          return out;
        }, [lines, context]);
        return /* @__PURE__ */ import_react18.default.createElement("div", { className: `dsh-llm-wiki__markdown${className ? ` ${className}` : ""}` }, blocks);
      }

      // src/home-radar-reader.tsx
      var REL_META = {
        corroborates: { label: "互相印证", color: "orange" },
        extends: { label: "补充演进", color: "soft" },
        contrasts: { label: "观点碰撞", color: "orange" },
        novel: { label: "新视角", color: "soft" }
      };
      function HomeRadarReader({
        item,
        date,
        onBack,
        onOpenDoc,
        onChanged,
        onRefresh,
        onToast
      }) {
        const [detail, setDetail] = import_react20.default.useState(null);
        const [analysis, setAnalysis] = import_react20.default.useState(null);
        const [analyzing, setAnalyzing] = import_react20.default.useState(false);
        const [error, setError] = import_react20.default.useState("");
        const [analysisError, setAnalysisError] = import_react20.default.useState("");
        const [language, setLanguage] = import_react20.default.useState("zh");
        const [activeHeading, setActiveHeading] = import_react20.default.useState(null);
        const [decidingAction, setDecidingAction] = import_react20.default.useState(null);
        const bodyRef = import_react20.default.useRef(null);
        const analyzeAbortRef = import_react20.default.useRef(null);
        const runAnalysis = import_react20.default.useCallback(
          (force = false) => {
            analyzeAbortRef.current?.abort();
            const controller = new AbortController();
            analyzeAbortRef.current = controller;
            setAnalyzing(true);
            setAnalysisError("");
            analyzeRadar(item.id, date, controller.signal, force).then((res) => {
              if (!controller.signal.aborted) setAnalysis(res);
            }).catch((e) => {
              if (!controller.signal.aborted) setAnalysisError(String(e?.message || e));
            }).finally(() => {
              if (!controller.signal.aborted) setAnalyzing(false);
            });
          },
          [item.id, date]
        );
        import_react20.default.useEffect(() => {
          const controller = new AbortController();
          setDetail(null);
          setAnalysis(null);
          setError("");
          setAnalysisError("");
          setLanguage("zh");
          setActiveHeading(null);
          fetchRadarItem(item.id, date, controller.signal).then((result) => {
            if (controller.signal.aborted) return;
            setDetail(result.detail);
            runAnalysis(false);
          }).catch((e) => {
            if (!controller.signal.aborted) setError(String(e?.message || e));
          });
          return () => {
            controller.abort();
            analyzeAbortRef.current?.abort();
          };
        }, [item.id, date, runAnalysis]);
        async function decide(action) {
          if (decidingAction) return;
          setDecidingAction(action);
          try {
            const result = await postRadarDecide(item.id, action);
            onRefresh();
            if (action === "ingest") {
              onChanged();
              onToast({
                tone: result.boardUpdated ? "success" : "warn",
                message: result.contentProvenance === "extracted" ? result.boardUpdated ? "已基于提取正文精编入库并更新看板" : "已基于提取正文精编入库，看板未更新" : result.boardUpdated ? "已按 6 段式规范基于公开导读入库并更新看板" : "文章已入库，但收录看板未自动追加，请检查格式",
                actionLabel: result.relPath ? "去精读" : void 0,
                onAction: result.relPath ? () => onOpenDoc(result.relPath) : void 0
              });
            } else if (action === "later") {
              onToast({ tone: "info", message: "已标为「稍后处理」" });
            } else {
              onToast({ tone: "info", message: "已忽略，后续巡检将自动去重" });
            }
            onBack();
          } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
          } finally {
            setDecidingAction(null);
          }
        }
        const body = language === "zh" ? detail?.chineseBody : detail?.originalBody;
        const score = detail?.aiScore || item.aiScore;
        const pubTime = item.publishedAt ? new Date(item.publishedAt).toLocaleString("zh-CN", {
          timeZone: "Asia/Shanghai",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        }) : null;
        return /* @__PURE__ */ import_react20.default.createElement("section", { className: "atlas-reader", "aria-label": item.title }, /* @__PURE__ */ import_react20.default.createElement("header", { className: "atlas-reader__topbar" }, /* @__PURE__ */ import_react20.default.createElement(Button, { size: "small", variant: "secondary", leadingIcon: K1, onClick: onBack }, "返回 ", date, " 日报"), /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__meta" }, /* @__PURE__ */ import_react20.default.createElement(Chip, { variant: "caption", color: "soft" }, item.platform), /* @__PURE__ */ import_react20.default.createElement("span", null, item.author), pubTime && /* @__PURE__ */ import_react20.default.createElement("span", null, "· ", pubTime), score && /* @__PURE__ */ import_react20.default.createElement(Chip, { variant: "caption", color: "orange" }, "AI 评分 ", score)), /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__links" }, item.aihotUrl && /* @__PURE__ */ import_react20.default.createElement("a", { className: "atlas-dock-btn", href: item.aihotUrl, target: "_blank", rel: "noreferrer" }, /* @__PURE__ */ import_react20.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true }), "在 AIHOT 查看"), /* @__PURE__ */ import_react20.default.createElement("a", { className: "atlas-dock-btn", href: item.url, target: "_blank", rel: "noreferrer" }, /* @__PURE__ */ import_react20.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true }), "打开原文"))), /* @__PURE__ */ import_react20.default.createElement("h1", { className: "atlas-reader__title" }, item.title), item.originalTitle && item.originalTitle !== item.title && /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__orig-title" }, item.originalTitle), /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__decision" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__decision-head" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "atlas-reader__decision-label" }, /* @__PURE__ */ import_react20.default.createElement(OA, { className: "size-4", "aria-hidden": true }), "个人知识摘要与入库决策"), analysis?.routedPartitions && analysis.routedPartitions.length > 0 && /* @__PURE__ */ import_react20.default.createElement(Chip, { variant: "caption", color: "soft" }, "路由：", analysis.routedPartitions.join(" / "), analysis.scannedCards ? ` · ${analysis.scannedCards} 篇目录` : "")), /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__actions" }, detail && /* @__PURE__ */ import_react20.default.createElement(
          Button,
          {
            size: "small",
            variant: "secondary",
            leadingIcon: dZ,
            disabled: analyzing || Boolean(decidingAction),
            onClick: () => runAnalysis(true)
          },
          analyzing ? "分析中…" : "重新分析"
        ), /* @__PURE__ */ import_react20.default.createElement(
          Button,
          {
            size: "small",
            variant: "secondary",
            leadingIcon: P7,
            disabled: Boolean(decidingAction),
            onClick: () => void decide("dismiss")
          },
          "忽略"
        ), /* @__PURE__ */ import_react20.default.createElement(
          Button,
          {
            size: "small",
            variant: "secondary",
            leadingIcon: g4,
            disabled: Boolean(decidingAction),
            onClick: () => void decide("later")
          },
          "稍后"
        ), /* @__PURE__ */ import_react20.default.createElement(
          Button,
          {
            size: "small",
            variant: "primary",
            leadingIcon: s7,
            disabled: Boolean(decidingAction) || !detail,
            onClick: () => void decide("ingest")
          },
          decidingAction === "ingest" ? "按规范精编入库中…" : "收入知识库"
        ))), (detail?.recommendReason || item.recommendReason) && /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__reason" }, /* @__PURE__ */ import_react20.default.createElement("strong", null, "推荐理由："), detail?.recommendReason || item.recommendReason), analysis ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__analysis" }, analysis.summary ? /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__summary" }, analysis.summary) : analysis.degraded ? /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__muted" }, "模型分析暂未返回（", analysis.errorReason || "请稍后点右上角「重新分析」", "）", analysis.relations.length > 0 ? " · 下方已为你保留本地分区目录命中的关联笔记：" : "") : null, analysis.relations.length > 0 ? /* @__PURE__ */ import_react20.default.createElement("ul", { className: "atlas-reader__relations" }, analysis.relations.map((r, i) => {
          const rm = REL_META[r.relation] ?? REL_META.extends;
          return /* @__PURE__ */ import_react20.default.createElement("li", { key: i, className: "atlas-reader__rel-row" }, /* @__PURE__ */ import_react20.default.createElement(Chip, { variant: "caption", color: rm.color }, rm.label), r.relPath ? /* @__PURE__ */ import_react20.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-inline-chip is-link",
              onClick: () => onOpenDoc(r.relPath)
            },
            /* @__PURE__ */ import_react20.default.createElement(um, { className: "size-3", "aria-hidden": true }),
            r.title
          ) : /* @__PURE__ */ import_react20.default.createElement("span", { className: "text-[12.5px] font-medium text-[var(--atlas-ink)]" }, r.title), /* @__PURE__ */ import_react20.default.createElement("span", { className: "atlas-reader__rel-reason" }, r.reason));
        })) : !analysis.degraded ? /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__muted" }, "在当前路由分区的目录中未发现强关联旧笔记，属于值得关注的新视角。") : null) : /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__muted" }, analysisError ? `个人知识库联动分析失败：${analysisError}（可点右上角「重新分析」重试）` : analyzing ? "正在按分区目录速览路由并结合你的知识库生成摘要…" : "等待正文就绪后自动启动分区目录联动…")), error && /* @__PURE__ */ import_react20.default.createElement("p", { className: "dsh-llm-wiki__ask-error", role: "alert" }, error), !detail && !error && /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__muted" }, "正在读取文章结构与正文…"), detail && /* @__PURE__ */ import_react20.default.createElement("div", { className: `atlas-reader__layout${detail.toc.length ? "" : " no-toc"}` }, detail.toc.length > 0 && /* @__PURE__ */ import_react20.default.createElement("nav", { "aria-label": "本文目录", className: "atlas-reader__toc" }, /* @__PURE__ */ import_react20.default.createElement("strong", { className: "atlas-reader__toc-title" }, "本文目录"), detail.toc.map((entry, idx) => /* @__PURE__ */ import_react20.default.createElement(
          "button",
          {
            key: entry.id,
            type: "button",
            className: `atlas-reader__toc-btn${activeHeading === entry.id ? " is-active" : ""}`,
            onClick: () => {
              setActiveHeading(entry.id);
              const headings = bodyRef.current?.querySelectorAll("h1,h2,h3,h4");
              const target = Array.from(headings || []).find((h) => h.textContent?.trim() === entry.title) || headings?.[idx];
              target?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          },
          entry.title
        ))), /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__body", ref: bodyRef }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__guide-box" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "atlas-reader__guide-label" }, /* @__PURE__ */ import_react20.default.createElement(Fl, { className: "size-3.5", "aria-hidden": true }), "AI 导读"), /* @__PURE__ */ import_react20.default.createElement("p", null, detail.aiGuide || item.aiGuide || item.summary)), detail.hasFullBody ? /* @__PURE__ */ import_react20.default.createElement(import_react20.default.Fragment, null, /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__lang-bar" }, /* @__PURE__ */ import_react20.default.createElement(ButtonGroup, { size: "small", "aria-label": "切换正文语言" }, /* @__PURE__ */ import_react20.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            selected: language === "zh",
            onClick: () => setLanguage("zh")
          },
          "中文译文"
        ), /* @__PURE__ */ import_react20.default.createElement(
          ButtonGroupItem,
          {
            size: "small",
            selected: language === "original",
            onClick: () => setLanguage("original")
          },
          "英文原文"
        ))), body ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__markdown" }, /* @__PURE__ */ import_react20.default.createElement(Markdown, { content: body, context: { resolveWiki: () => null, onOpenDoc } })) : /* @__PURE__ */ import_react20.default.createElement("p", { className: "atlas-reader__muted" }, "当前语言版本暂不可用，请切换另一版本或点击上方打开原文。")) : /* @__PURE__ */ import_react20.default.createElement("div", { className: "atlas-reader__external-note" }, /* @__PURE__ */ import_react20.default.createElement("p", null, item.platform === "微信公众号" ? "微信公众号文章受版权保护，站内仅展示公开 AI 导读与推荐理由；可点下方按钮直达微信阅读完整正文。" : "该来源暂未提供站内全文，可前往原链接完整阅读。"), /* @__PURE__ */ import_react20.default.createElement("a", { className: "atlas-dock-btn", href: item.url, target: "_blank", rel: "noreferrer" }, /* @__PURE__ */ import_react20.default.createElement(Wt, { className: "size-3.5", "aria-hidden": true }), item.platform === "微信公众号" ? "打开微信原文" : "打开原文链接")))));
      }

      // src/home-news-ticker.tsx
      var import_react22 = __toESM(require("react"), 1);
      function HomeNewsTicker({
        items,
        busy = false,
        onRefresh
      }) {
        const [paused, setPaused] = import_react22.default.useState(false);
        const [collapsed, setCollapsed] = import_react22.default.useState(false);
        return /* @__PURE__ */ import_react22.default.createElement(
          "div",
          {
            className: `atlas-ticker${paused ? " is-paused" : ""}${collapsed ? " is-collapsed" : ""}`,
            "aria-label": "今日 AI 行业脉动"
          },
          /* @__PURE__ */ import_react22.default.createElement("span", { className: "atlas-ticker__badge" }, /* @__PURE__ */ import_react22.default.createElement(y4, { className: "size-3.5 shrink-0", "aria-hidden": true }), /* @__PURE__ */ import_react22.default.createElement("span", null, "今日 AI 脉动")),
          collapsed ? /* @__PURE__ */ import_react22.default.createElement("span", { className: "atlas-ticker__empty" }, "已收起行业快讯条（模型 / 产品 / 行业 · ", items.length, " 条）") : items.length > 0 ? /* @__PURE__ */ import_react22.default.createElement("div", { className: "atlas-ticker__window" }, /* @__PURE__ */ import_react22.default.createElement("div", { className: "atlas-ticker__track" }, [0, 1].map((copy) => /* @__PURE__ */ import_react22.default.createElement(
            "span",
            {
              className: "atlas-ticker__set",
              key: copy,
              "aria-hidden": copy ? true : void 0
            },
            items.map((item) => /* @__PURE__ */ import_react22.default.createElement(
              "a",
              {
                className: "atlas-ticker__item",
                href: item.aihotUrl || item.url,
                key: `${copy}-${item.aihotUrl || item.url}`,
                target: "_blank",
                rel: "noreferrer",
                tabIndex: copy ? -1 : void 0,
                title: `${item.categoryLabel} · ${item.title}（点击跳转 AIHOT）`
              },
              /* @__PURE__ */ import_react22.default.createElement("em", { className: "atlas-ticker__cat", "data-cat": item.category }, item.categoryLabel),
              /* @__PURE__ */ import_react22.default.createElement("span", null, item.title)
            ))
          )))) : /* @__PURE__ */ import_react22.default.createElement("span", { className: "atlas-ticker__empty" }, busy ? "正在同步今日模型 / 产品 / 行业脉动…" : "暂未拉取到今日行业脉动"),
          /* @__PURE__ */ import_react22.default.createElement("div", { className: "atlas-ticker__controls" }, !collapsed && items.length === 0 && onRefresh && /* @__PURE__ */ import_react22.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-ticker__ctrl",
              title: "重新同步行业脉动",
              "aria-label": "重新同步行业脉动",
              disabled: busy,
              onClick: onRefresh
            },
            /* @__PURE__ */ import_react22.default.createElement(dZ, { className: "size-3.5", "aria-hidden": true })
          ), !collapsed && items.length > 0 && /* @__PURE__ */ import_react22.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-ticker__ctrl",
              title: paused ? "继续滚动" : "暂停滚动",
              "aria-label": paused ? "继续滚动" : "暂停滚动",
              onClick: () => setPaused((v) => !v)
            },
            paused ? /* @__PURE__ */ import_react22.default.createElement(Gg, { className: "size-3.5", "aria-hidden": true }) : /* @__PURE__ */ import_react22.default.createElement(OV, { className: "size-3.5", "aria-hidden": true })
          ), /* @__PURE__ */ import_react22.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-ticker__ctrl",
              title: collapsed ? "展开行业脉动" : "收起行业脉动",
              "aria-label": collapsed ? "展开行业脉动" : "收起行业脉动",
              onClick: () => setCollapsed((v) => !v)
            },
            collapsed ? /* @__PURE__ */ import_react22.default.createElement(f1, { className: "size-3.5", "aria-hidden": true }) : /* @__PURE__ */ import_react22.default.createElement(V2, { className: "size-3.5", "aria-hidden": true })
          ))
        );
      }

      // src/states.tsx
      var import_react24 = __toESM(require("react"), 1);
      function LoadingState({ t: t2, labelKey = "state.loading" }) {
        const [visible, setVisible] = import_react24.default.useState(false);
        import_react24.default.useEffect(() => {
          const timer = window.setTimeout(() => setVisible(true), 150);
          return () => window.clearTimeout(timer);
        }, []);
        if (!visible) return /* @__PURE__ */ import_react24.default.createElement("div", { className: "dsh-llm-wiki__state", role: "status", "aria-live": "polite" });
        return /* @__PURE__ */ import_react24.default.createElement("div", { className: "dsh-llm-wiki__state atlas-fade-in", role: "status", "aria-live": "polite" }, /* @__PURE__ */ import_react24.default.createElement("span", { className: "dsh-llm-wiki__spinner", "aria-hidden": "true" }), /* @__PURE__ */ import_react24.default.createElement("span", null, t2(labelKey)));
      }
      function ErrorState({
        t: t2,
        message,
        hint,
        onRetry
      }) {
        return /* @__PURE__ */ import_react24.default.createElement("div", { className: "dsh-llm-wiki__state is-error atlas-error-shake", role: "alert" }, /* @__PURE__ */ import_react24.default.createElement("code", { className: "dsh-llm-wiki__state-message" }, message), hint && /* @__PURE__ */ import_react24.default.createElement("p", { className: "dsh-llm-wiki__state-hint" }, hint), onRetry && /* @__PURE__ */ import_react24.default.createElement(Button, { size: "small", variant: "secondary", leadingIcon: dZ, onClick: onRetry }, t2("state.retry")));
      }
      function EmptyState({ label }) {
        return /* @__PURE__ */ import_react24.default.createElement("p", { className: "dsh-llm-wiki__empty" }, label);
      }

      // src/use-vault.ts
      var import_react26 = __toESM(require("react"), 1);
      function toErrorState(error) {
        if (error instanceof ApiError) {
          return { status: "error", message: error.message, hint: error.hint };
        }
        if (error instanceof Error) return { status: "error", message: error.message };
        return { status: "error", message: String(error) };
      }
      function useResource(load, key, nonce) {
        const [state, setState] = import_react26.default.useState({ status: "loading" });
        const [loadedKey, setLoadedKey] = import_react26.default.useState(null);
        const [busy, setBusy] = import_react26.default.useState(false);
        const [localNonce, setLocalNonce] = import_react26.default.useState(0);
        const loadRef = import_react26.default.useRef(load);
        loadRef.current = load;
        import_react26.default.useEffect(() => {
          const controller = new AbortController();
          let alive = true;
          setBusy(true);
          setState((previous) => previous.status === "ready" ? previous : { status: "loading" });
          loadRef.current(controller.signal).then((data) => {
            if (alive) {
              setLoadedKey(key);
              setState({ status: "ready", data });
            }
          }).catch((error) => {
            if (!alive || controller.signal.aborted) return;
            setState(toErrorState(error));
          }).finally(() => {
            if (alive) setBusy(false);
          });
          return () => {
            alive = false;
            controller.abort();
          };
        }, [key, nonce, localNonce]);
        const reload = import_react26.default.useCallback(() => setLocalNonce((value) => value + 1), []);
        return { state: loadedKey !== key && state.status === "ready" ? { status: "loading" } : state, busy: busy || loadedKey !== key, reload };
      }
      function useDebounced(value, delay = 220) {
        const [debounced, setDebounced] = import_react26.default.useState(value);
        import_react26.default.useEffect(() => {
          const timer = window.setTimeout(() => setDebounced(value), delay);
          return () => window.clearTimeout(timer);
        }, [value, delay]);
        return debounced;
      }
      function useVaultTree(nonce = 0) {
        return useResource((signal) => fetchVaultTree(signal), "tree", nonce);
      }
      function useVaultList(params, nonce = 0) {
        const key = JSON.stringify(params);
        return useResource((signal) => fetchVaultList(params, signal), key, nonce);
      }
      function useVaultDoc(relPath, nonce = 0) {
        return useResource(
          (signal) => relPath ? fetchVaultDoc(relPath, signal) : Promise.resolve(null),
          relPath ?? "",
          nonce
        );
      }
      function useVaultStats(nonce = 0) {
        return useResource((signal) => fetchVaultStats(signal), "stats", nonce);
      }
      function useVaultFeed(channel, seed = 0, nonce = 0) {
        return useResource(
          (signal) => fetchVaultFeed({ channel, seed: seed || void 0 }, signal),
          `feed:${channel}:${seed}`,
          nonce
        );
      }
      function useRadar(nonce = 0, date = "") {
        return useResource((signal) => fetchRadar(signal, date), `radar:${date}`, nonce);
      }

      // src/dashboard-tab.tsx
      function buildFallbackSections(tree) {
        if (!tree) return [];
        const active = tree.sections.filter((sec) => !sec.isArchive && sec.count > 0);
        const total = active.reduce((sum, sec) => sum + sec.count, 0);
        return active.map((sec) => ({
          section: sec.dir,
          label: sec.label.replace(/^\d+_/, ""),
          count: sec.count,
          share: total > 0 ? Math.round(sec.count / total * 1e3) / 10 : 0,
          children: sec.children.filter((child) => child.count > 0).sort((a, b) => b.count - a.count).map((child) => ({ dir: child.dir, label: child.label, count: child.count }))
        })).sort((a, b) => b.count - a.count);
      }
      function buildFallbackFeed(stats, channel, seed) {
        const shuffle = (arr, s) => {
          const out = [...arr];
          let st = (s || 20261128) >>> 0;
          for (let i = out.length - 1; i > 0; i -= 1) {
            st = Math.imul(st, 1664525) + 1013904223 >>> 0;
            const j = st % (i + 1);
            [out[i], out[j]] = [out[j], out[i]];
          }
          return out;
        };
        const unreadItems = stats.digestItems.map((item) => ({
          id: `doc:${item.relPath}`,
          kind: item.wikiTargets.length > 0 ? "link" : "unread",
          channel: "unread",
          hookLabel: item.wikiTargets.length > 0 ? `待初遇 · 可联动 ${item.wikiTargets.length} 篇笔记` : `待初遇 · 约 ${item.readingMinutes ?? 3} 分钟精读`,
          title: item.title,
          subtitle: [item.platform, item.author, item.date].filter(Boolean).join(" · "),
          quote: item.quote ?? null,
          bullets: item.bullets ?? [],
          excerpt: item.excerpt || `来自 ${item.platform ?? "外部收录"} · 点击下方「去精读」查看全文。`,
          tags: item.tags ?? [],
          platform: item.platform,
          author: item.author,
          date: item.date,
          daysSince: item.daysSince ?? null,
          readingMinutes: item.readingMinutes ?? 2,
          relPath: item.relPath,
          sourceUrl: item.sourceUrl,
          wikiTargets: item.wikiTargets,
          digestStatus: item.digestStatus,
          memory: item.memory ?? null
        }));
        const items = shuffle(unreadItems, seed + 3);
        return {
          generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          channel,
          seed,
          counts: {
            all: unreadItems.length,
            fading: unreadItems.length,
            unread: unreadItems.length
          },
          items: items.slice(0, 36)
        };
      }
      function buildFallbackHeatmap(stats) {
        const counts = /* @__PURE__ */ new Map();
        for (const item of stats.digestItems) {
          const d = (item.date ?? "").slice(0, 10);
          if (/^\d{4}-\d{2}-\d{2}$/.test(d)) counts.set(d, (counts.get(d) ?? 0) + 1);
        }
        const end = /* @__PURE__ */ new Date();
        end.setUTCHours(0, 0, 0, 0);
        const dayOfWeek = (end.getUTCDay() + 6) % 7;
        const endSunday = new Date(end.getTime() + (6 - dayOfWeek) * 864e5);
        const startMonday = new Date(endSunday.getTime() - 83 * 864e5);
        const weeks = [];
        let totalInWindow = 0;
        let activeDays = 0;
        let peakDate = null;
        let peakCount = 0;
        for (let w = 0; w < 12; w += 1) {
          const days = [];
          for (let d = 0; d < 7; d += 1) {
            const cur = new Date(startMonday.getTime() + (w * 7 + d) * 864e5);
            const iso = cur.toISOString().slice(0, 10);
            const count = counts.get(iso) ?? 0;
            totalInWindow += count;
            if (count > 0) activeDays += 1;
            if (count > peakCount) {
              peakCount = count;
              peakDate = iso;
            }
            const tier = count === 0 ? 0 : count === 1 ? 1 : count <= 2 ? 2 : count <= 4 ? 3 : 4;
            days.push({ date: iso, count, tier, future: cur.getTime() > end.getTime() });
          }
          weeks.push(days);
        }
        return { weeks, totalInWindow, activeDays, peakDate, peakCount };
      }
      function DashboardTab({
        t: t2,
        state,
        busy,
        refreshNonce,
        onRetry,
        onOpenDoc,
        onOpenSection,
        onAsk,
        onChanged,
        onToast
      }) {
        const heroAnchorRef = import_react27.default.useRef(null);
        const flowAnchorRef = import_react27.default.useRef(null);
        const [viewMode, setViewModeState] = import_react27.default.useState(() => {
          try {
            const saved = window.localStorage.getItem("dsh-llm-wiki:flow-view");
            if (saved === "grid" || saved === "board" || saved === "list") return saved;
          } catch {
          }
          return "grid";
        });
        const setViewMode = import_react27.default.useCallback((next) => {
          setViewModeState(next);
          try {
            window.localStorage.setItem("dsh-llm-wiki:flow-view", next);
          } catch {
          }
        }, []);
        const [heroMode, setHeroModeState] = import_react27.default.useState(() => {
          try {
            const saved = window.localStorage.getItem("dsh-llm-wiki:hero-mode");
            if (saved === "radar" || saved === "fading" || saved === "unread") return saved;
          } catch {
          }
          return "radar";
        });
        const setHeroMode = import_react27.default.useCallback((next) => {
          setHeroModeState(next);
          try {
            window.localStorage.setItem("dsh-llm-wiki:hero-mode", next);
          } catch {
          }
        }, []);
        const [analyticsOpen, setAnalyticsOpen] = import_react27.default.useState(false);
        const [memoryFilter, setMemoryFilter] = import_react27.default.useState("all");
        const [platform, setPlatform] = import_react27.default.useState(null);
        const [author, setAuthor] = import_react27.default.useState(null);
        const [pending, setPending] = import_react27.default.useState(null);
        const [error, setError] = import_react27.default.useState("");
        const [feedSeed, setFeedSeed] = import_react27.default.useState(0);
        const feedChannel = heroMode === "radar" ? "fading" : heroMode;
        const feed = useVaultFeed(feedChannel, feedSeed, refreshNonce);
        const [radarDate, setRadarDate] = import_react27.default.useState("");
        const [reading, setReading] = import_react27.default.useState(null);
        const radar = useRadar(refreshNonce, radarDate);
        const tree = useVaultTree(refreshNonce);
        const stats = state.status === "ready" ? state.data : null;
        const radarData = radar.state.status === "ready" ? radar.state.data : null;
        const treeData = tree.state.status === "ready" ? tree.state.data : null;
        const effectiveSections = import_react27.default.useMemo(() => {
          if (!stats) return [];
          return stats.bySection?.length ? stats.bySection : buildFallbackSections(treeData);
        }, [stats, treeData]);
        const effectiveHeatmap = import_react27.default.useMemo(() => {
          if (!stats) return void 0;
          return stats.activityHeatmap ?? buildFallbackHeatmap(stats);
        }, [stats]);
        const effectiveFeedState = import_react27.default.useMemo(() => {
          if (feed.state.status === "ready") return feed.state;
          if (stats && feed.state.status === "error") {
            return {
              status: "ready",
              data: buildFallbackFeed(stats, feedChannel, feedSeed)
            };
          }
          return feed.state;
        }, [feed.state, stats, feedChannel, feedSeed]);
        const scrollToFlow = import_react27.default.useCallback(() => {
          flowAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, []);
        const focusRadar = import_react27.default.useCallback(() => {
          setHeroMode("radar");
          heroAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, [setHeroMode]);
        const selectPlatformWithFeedback = import_react27.default.useCallback(
          (next) => {
            setPlatform(next);
            if (!next || !stats) return;
            const count = stats.digestItems.filter((item) => (item.platform ?? "未标注") === next).length;
            onToast({
              tone: "info",
              message: `已按平台筛选「${next}」· ${count} 篇`,
              actionLabel: "查看列表",
              onAction: scrollToFlow
            });
          },
          [stats, onToast, scrollToFlow]
        );
        const selectAuthorWithFeedback = import_react27.default.useCallback(
          (next) => {
            setAuthor(next);
            if (!next || !stats) return;
            const count = stats.digestItems.filter((item) => item.author === next).length;
            onToast({
              tone: "info",
              message: `已按作者筛选「${next}」· ${count} 篇`,
              actionLabel: "查看列表",
              onAction: scrollToFlow
            });
          },
          [stats, onToast, scrollToFlow]
        );
        const handleSelectMemoryFilter = import_react27.default.useCallback(
          (next) => {
            setMemoryFilter(next);
            if (next !== "all" && viewMode === "board") {
              setViewMode("grid");
            }
          },
          [viewMode, setViewMode]
        );
        if (state.status === "loading") return /* @__PURE__ */ import_react27.default.createElement(LoadingState, { t: t2, labelKey: "dashboard.loading" });
        if (state.status === "error" || !stats) {
          return /* @__PURE__ */ import_react27.default.createElement(
            ErrorState,
            {
              t: t2,
              message: state.status === "error" ? state.message : "数据不可用",
              hint: state.status === "error" ? state.hint : void 0,
              onRetry
            }
          );
        }
        const filteredItems = stats.digestItems.filter((item) => {
          if (viewMode !== "board" && memoryFilter !== "all") {
            const tier = item.memory?.tier ?? "unread";
            if (memoryFilter === "fading") {
              if (tier !== "fading" && tier !== "dormant") return false;
            } else if (tier !== memoryFilter) {
              return false;
            }
          }
          if (platform && (item.platform ?? "未标注") !== platform) return false;
          if (author && item.author !== author) return false;
          return true;
        });
        async function changeStatus(item, next) {
          if (item.digestStatus === next) return;
          const prev = item.digestStatus;
          setPending(item.relPath);
          setError("");
          try {
            await postVaultDigest(item.relPath, next);
            onChanged();
            const label = next === "linked" ? "已关联" : next === "practiced" ? "已实战" : "待消化";
            onToast({
              tone: "success",
              message: `已将《${item.title.slice(0, 18)}${item.title.length > 18 ? "…" : ""}》标为「${label}」`,
              actionLabel: "撤销",
              onAction: () => {
                postVaultDigest(item.relPath, prev).then(() => {
                  onChanged();
                  onToast({ tone: "info", message: "已撤销状态变更" });
                }).catch(() => {
                });
              }
            });
          } catch (cause) {
            setError(cause instanceof ApiError ? cause.message : String(cause));
          } finally {
            setPending(null);
          }
        }
        function askAbout(item) {
          onAsk({
            mode: "ask",
            text: item.title,
            fieldText: "",
            cardId: item.relPath,
            field: "",
            card: item.title,
            question: "",
            context: item.excerpt ?? "",
            sourceType: "vault-doc",
            docPath: item.relPath,
            initialAsk: t2("dashboard.quizPrompt")
          });
        }
        return /* @__PURE__ */ import_react27.default.createElement("div", { className: "atlas-home", "aria-busy": busy }, reading ? /* @__PURE__ */ import_react27.default.createElement(
          HomeRadarReader,
          {
            item: reading.item,
            date: reading.date,
            onBack: () => setReading(null),
            onOpenDoc,
            onChanged,
            onRefresh: radar.reload,
            onToast
          }
        ) : /* @__PURE__ */ import_react27.default.createElement(import_react27.default.Fragment, null, /* @__PURE__ */ import_react27.default.createElement("div", { ref: heroAnchorRef, className: "atlas-home__hero is-fullwidth" }, /* @__PURE__ */ import_react27.default.createElement(
          HomeDailyFeed,
          {
            t: t2,
            mode: heroMode,
            onModeChange: setHeroMode,
            feedState: effectiveFeedState,
            radarState: radar.state,
            busy: feed.busy || radar.busy,
            onShuffle: () => setFeedSeed((prev) => prev ? prev + 137 : Date.now() % 1e5),
            onRefreshRadar: radar.reload,
            onRadarDate: setRadarDate,
            onReadRadar: (item, date) => setReading({ item, date }),
            onOpenDoc,
            onAsk,
            onChanged,
            onToast
          }
        )), /* @__PURE__ */ import_react27.default.createElement(
          HomeNewsTicker,
          {
            items: radarData?.tickerItems || [],
            busy: radar.busy,
            onRefresh: radar.reload
          }
        ), /* @__PURE__ */ import_react27.default.createElement(
          HomeGrowthStrip,
          {
            t: t2,
            stats: { ...stats, bySection: effectiveSections },
            radar: radarData,
            activeMemory: memoryFilter,
            analyticsOpen,
            onSelectMemory: handleSelectMemoryFilter,
            onFocusRadar: focusRadar,
            onOpenSection,
            onToggleAnalytics: () => setAnalyticsOpen((open) => !open)
          }
        ), /* @__PURE__ */ import_react27.default.createElement("div", { className: `atlas-analytics-drawer${analyticsOpen ? " is-open" : ""}`, "aria-hidden": !analyticsOpen }, /* @__PURE__ */ import_react27.default.createElement("div", { className: "atlas-analytics-drawer__inner" }, /* @__PURE__ */ import_react27.default.createElement("div", { className: "atlas-analytics-stack" }, /* @__PURE__ */ import_react27.default.createElement("div", { className: "atlas-home__charts" }, /* @__PURE__ */ import_react27.default.createElement(
          SectionTreemapCard,
          {
            t: t2,
            sections: effectiveSections,
            onOpenSection
          }
        ), /* @__PURE__ */ import_react27.default.createElement(
          PlatformDonutCard,
          {
            t: t2,
            platforms: stats.byPlatform,
            totalCollected: stats.kpi.collected,
            digestionRate: stats.kpi.digestionRate,
            activePlatform: platform,
            onSelectPlatform: selectPlatformWithFeedback
          }
        ), /* @__PURE__ */ import_react27.default.createElement(
          AuthorsAndHeatmapCard,
          {
            t: t2,
            authors: stats.byAuthor,
            heatmap: effectiveHeatmap,
            activeAuthor: author,
            onSelectAuthor: selectAuthorWithFeedback
          }
        ))))), /* @__PURE__ */ import_react27.default.createElement("div", { ref: flowAnchorRef }, /* @__PURE__ */ import_react27.default.createElement(
          HomeFlowBoard,
          {
            t: t2,
            items: filteredItems,
            viewMode,
            onViewModeChange: setViewMode,
            memoryFilter,
            onMemoryFilterChange: handleSelectMemoryFilter,
            activePlatform: platform,
            activeAuthor: author,
            onClearFilters: () => {
              setPlatform(null);
              setAuthor(null);
              setMemoryFilter("all");
            },
            pendingPath: pending,
            error,
            onOpenDoc,
            onAsk: askAbout,
            onChangeStatus: changeStatus
          }
        ))));
      }

      // src/selection-menu.tsx
      var import_react28 = __toESM(require("react"), 1);
      function SelectionMenu({
        t: t2,
        onSelect
      }) {
        const [spot, setSpot] = import_react28.default.useState(null);
        const layerRef = import_react28.default.useRef(null);
        import_react28.default.useEffect(() => {
          let timer = 0;
          const read = () => {
            const selection = window.getSelection();
            const layer = layerRef.current;
            if (!selection || selection.isCollapsed || !layer) {
              setSpot(null);
              return;
            }
            const text = selection.toString().trim();
            if (text.length < 2) {
              setSpot(null);
              return;
            }
            const range = selection.getRangeAt(0);
            const node = range.commonAncestorContainer;
            const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
            const scope = element?.closest("[data-atlas-detail]");
            if (!scope || !element?.closest("[data-atlas-body]")) {
              setSpot(null);
              return;
            }
            const rect = range.getBoundingClientRect();
            const origin = layer.getBoundingClientRect();
            const above = rect.top - origin.top - 8;
            const below = above < 44;
            setSpot({
              mode: "ask",
              text: text.slice(0, 600),
              fieldText: "",
              cardId: scope.dataset.cardId ?? "",
              field: "",
              card: scope.dataset.card ?? "",
              question: scope.dataset.question ?? "",
              context: (range.startContainer.parentElement?.textContent ?? "").trim().slice(0, 400),
              sourceType: "vault-doc",
              docPath: scope.dataset.docPath || void 0,
              left: Math.min(Math.max(rect.left - origin.left + rect.width / 2, 96), origin.width - 96),
              top: below ? rect.bottom - origin.top + 8 : above,
              below
            });
          };
          const onChange = () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(read, 120);
          };
          const hide = () => setSpot(null);
          const onKeyDown = (event) => {
            if (event.key === "Escape") hide();
          };
          document.addEventListener("selectionchange", onChange);
          document.addEventListener("keydown", onKeyDown);
          window.addEventListener("scroll", hide, true);
          return () => {
            window.clearTimeout(timer);
            document.removeEventListener("selectionchange", onChange);
            document.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("scroll", hide, true);
          };
        }, []);
        function pick() {
          if (!spot) return;
          const { left: _left, top: _top, below: _below, ...payload } = spot;
          onSelect({ ...payload, mode: "ask" });
          window.getSelection()?.removeAllRanges();
          setSpot(null);
        }
        return /* @__PURE__ */ import_react28.default.createElement("div", { className: "dsh-llm-wiki__selection-layer", ref: layerRef, "aria-hidden": !spot }, spot && /* @__PURE__ */ import_react28.default.createElement(
          "div",
          {
            className: `dsh-llm-wiki__selection atlas-selection-pop${spot.below ? " is-below" : ""}`,
            style: { left: spot.left, top: spot.top },
            role: "toolbar",
            "aria-label": t2("ask.label"),
            onMouseDown: (event) => event.preventDefault()
          },
          /* @__PURE__ */ import_react28.default.createElement("button", { type: "button", onClick: pick }, /* @__PURE__ */ import_react28.default.createElement(OA, { className: "size-3.5 text-[var(--atlas-accent)]", "aria-hidden": true }), t2("ask.ask"))
        ));
      }

      // src/toast.tsx
      var import_react30 = __toESM(require("react"), 1);
      function AtlasToast({
        toast,
        onDismiss
      }) {
        const [paused, setPaused] = import_react30.default.useState(false);
        import_react30.default.useEffect(() => {
          if (!toast || paused) return;
          const timer = window.setTimeout(onDismiss, 4200);
          return () => window.clearTimeout(timer);
        }, [toast, paused, onDismiss]);
        if (!toast) return null;
        const tone = toast.tone ?? "success";
        const Icon = tone === "warn" ? Rt : tone === "info" ? $l : s7;
        return /* @__PURE__ */ import_react30.default.createElement("div", { className: "atlas-toast-layer", role: "status", "aria-live": "polite" }, /* @__PURE__ */ import_react30.default.createElement(
          "div",
          {
            key: toast.id,
            className: `atlas-toast is-${tone}`,
            onMouseEnter: () => setPaused(true),
            onMouseLeave: () => setPaused(false)
          },
          /* @__PURE__ */ import_react30.default.createElement("span", { className: "atlas-toast__icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react30.default.createElement(Icon, { className: "size-3.5" })),
          /* @__PURE__ */ import_react30.default.createElement("span", { className: "atlas-toast__msg" }, toast.message),
          toast.actionLabel && toast.onAction && /* @__PURE__ */ import_react30.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-toast__action",
              onClick: () => {
                const fn = toast.onAction;
                onDismiss();
                fn?.();
              }
            },
            tone === "success" && /* @__PURE__ */ import_react30.default.createElement(b1, { className: "size-3", "aria-hidden": true }),
            toast.actionLabel
          ),
          /* @__PURE__ */ import_react30.default.createElement(
            "button",
            {
              type: "button",
              className: "atlas-toast__close",
              "aria-label": "关闭提示",
              onClick: onDismiss
            },
            /* @__PURE__ */ import_react30.default.createElement(P7, { className: "size-3.5", "aria-hidden": true })
          )
        ));
      }

      // src/vault-tab.tsx
      var import_react38 = __toESM(require("react"), 1);

      // src/divider.tsx
      var import_react34 = __toESM(require("react"), 1);

      // src/icons.tsx
      var import_react32 = __toESM(require("react"), 1);
      function ArrowLeftIcon() {
        return /* @__PURE__ */ import_react32.default.createElement(
          "svg",
          {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            focusable: "false"
          },
          /* @__PURE__ */ import_react32.default.createElement("path", { d: "M10 3 5 8l5 5" })
        );
      }
      function ArrowRightIcon() {
        return /* @__PURE__ */ import_react32.default.createElement(
          "svg",
          {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            focusable: "false"
          },
          /* @__PURE__ */ import_react32.default.createElement("path", { d: "M6 3l5 5-5 5" })
        );
      }

      // src/resizable.ts
      var import_react33 = __toESM(require("react"), 1);
      var RAIL_DEFAULT = 118;
      var RAIL_MIN = 64;
      var RAIL_MAX = 240;
      var MIDDLE_DEFAULT = 340;
      var MIDDLE_MIN = 200;
      var MIDDLE_MAX = 900;
      var COLLAPSED = 20;
      var DIVIDER = 5;
      var STORAGE_KEY = "dsh-llm-wiki:layout";
      var DEFAULTS = {
        rail: RAIL_DEFAULT,
        middle: MIDDLE_DEFAULT,
        railCollapsed: false
      };
      function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
      }
      function readLayout() {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (!raw) return DEFAULTS;
          const parsed = JSON.parse(raw);
          return {
            rail: clamp(Number(parsed.rail) || RAIL_DEFAULT, RAIL_MIN, RAIL_MAX),
            middle: clamp(Number(parsed.middle) || MIDDLE_DEFAULT, MIDDLE_MIN, MIDDLE_MAX),
            railCollapsed: Boolean(parsed.railCollapsed)
          };
        } catch {
          return DEFAULTS;
        }
      }
      function boundsOf(pane) {
        return pane === "rail" ? { min: RAIL_MIN, max: RAIL_MAX, fallback: RAIL_DEFAULT } : { min: MIDDLE_MIN, max: MIDDLE_MAX, fallback: MIDDLE_DEFAULT };
      }
      function usePaneLayout(containerRef) {
        const [layout, setLayout] = import_react33.default.useState(readLayout);
        const [dragging, setDragging] = import_react33.default.useState(null);
        const [width, setWidth] = import_react33.default.useState(0);
        import_react33.default.useEffect(() => {
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
          } catch {
          }
        }, [layout]);
        import_react33.default.useEffect(() => {
          const element = containerRef.current;
          if (!element) return;
          const observer = new ResizeObserver((entries) => {
            for (const entry of entries) setWidth(entry.contentRect.width);
          });
          observer.observe(element);
          setWidth(element.clientWidth);
          return () => observer.disconnect();
        }, [containerRef]);
        const apply2 = import_react33.default.useCallback((pane, next) => {
          const { min, max } = boundsOf(pane);
          setLayout((previous) => {
            if (pane === "rail") {
              if (next < min) return { ...previous, railCollapsed: true };
              return { ...previous, rail: clamp(next, min, max), railCollapsed: false };
            }
            return { ...previous, middle: clamp(next, min, max) };
          });
        }, []);
        const toggle = import_react33.default.useCallback((pane) => {
          if (pane !== "rail") return;
          setLayout((previous) => ({ ...previous, railCollapsed: !previous.railCollapsed }));
        }, []);
        const reset = import_react33.default.useCallback((pane) => {
          const { fallback } = boundsOf(pane);
          setLayout(
            (previous) => pane === "rail" ? { ...previous, rail: fallback, railCollapsed: false } : { ...previous, middle: fallback }
          );
        }, []);
        const startDrag = import_react33.default.useCallback(
          (pane, event) => {
            const container = containerRef.current;
            if (!container) return;
            event.preventDefault();
            const rect = container.getBoundingClientRect();
            const startMiddle = layout.middle;
            const startX = event.clientX;
            const onMove = (moveEvent) => {
              if (pane === "rail") {
                apply2("rail", moveEvent.clientX - rect.left);
                return;
              }
              apply2("middle", startMiddle + (moveEvent.clientX - startX));
            };
            const onUp = () => {
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", onUp);
              document.body.style.cursor = "";
              document.body.style.userSelect = "";
              setDragging(null);
            };
            document.body.style.cursor = "col-resize";
            document.body.style.userSelect = "none";
            setDragging(pane);
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", onUp);
          },
          [apply2, containerRef, layout.middle]
        );
        const railWidth = layout.railCollapsed ? COLLAPSED : layout.rail;
        const middleWidth = width > 0 ? Math.min(layout.middle, Math.max(width * 0.55, MIDDLE_MIN)) : layout.middle;
        return {
          layout,
          dragging,
          startDrag,
          toggle,
          reset,
          apply: apply2,
          railWidth,
          middleWidth
        };
      }

      // src/divider.tsx
      function PaneDivider({
        t: t2,
        pane,
        value,
        collapsed,
        dragging,
        onDrag,
        onReset,
        onToggle,
        onAdjust
      }) {
        const min = pane === "rail" ? RAIL_MIN : MIDDLE_MIN;
        const max = pane === "rail" ? RAIL_MAX : MIDDLE_MAX;
        const label = pane === "rail" ? t2("pane.rail") : t2("pane.middle");
        return /* @__PURE__ */ import_react34.default.createElement(
          "div",
          {
            className: `dsh-llm-wiki__divider${dragging ? " is-dragging" : ""}`,
            role: "separator",
            "aria-orientation": "vertical",
            "aria-label": label,
            "aria-valuenow": value,
            "aria-valuemin": min,
            "aria-valuemax": max,
            tabIndex: 0,
            onPointerDown: (event) => onDrag(pane, event),
            onDoubleClick: () => onReset(pane),
            onKeyDown: (event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                onAdjust(pane, value - 16);
              } else if (event.key === "ArrowRight") {
                event.preventDefault();
                onAdjust(pane, value + 16);
              } else if (event.key === "Home") {
                event.preventDefault();
                if (!collapsed) onToggle(pane);
              } else if (event.key === "End") {
                event.preventDefault();
                if (collapsed) onToggle(pane);
              }
            }
          },
          /* @__PURE__ */ import_react34.default.createElement("span", { "aria-hidden": "true" })
        );
      }
      function PaneHandle({
        side,
        onExpand,
        label
      }) {
        return /* @__PURE__ */ import_react34.default.createElement(
          "button",
          {
            type: "button",
            className: "dsh-llm-wiki__pane-handle",
            "aria-label": label,
            title: label,
            onClick: onExpand
          },
          side === "left" ? /* @__PURE__ */ import_react34.default.createElement(ArrowRightIcon, null) : /* @__PURE__ */ import_react34.default.createElement(ArrowLeftIcon, null)
        );
      }

      // src/use-reading-tracker.ts
      var import_react35 = __toESM(require("react"), 1);
      var IDLE_PAUSE_MS = 45e3;
      var CHECKPOINT_SEC = 60;
      var MIN_FLUSH_SEC = 5;
      function useReadingTracker({
        relPath,
        active,
        scrollRef,
        onRecorded
      }) {
        const onRecordedRef = import_react35.default.useRef(onRecorded);
        onRecordedRef.current = onRecorded;
        import_react35.default.useEffect(() => {
          if (!relPath || !active || typeof window === "undefined") return;
          let pendingSec = 0;
          let maxScrollPct = 0;
          let lastActivityAt = Date.now();
          let checkpointSent = false;
          const measureScroll = () => {
            const el = scrollRef.current;
            if (!el) return;
            const scrollable = el.scrollHeight - el.clientHeight;
            const pct = scrollable <= 20 ? 100 : Math.min(100, Math.round(el.scrollTop / scrollable * 100));
            if (pct > maxScrollPct) maxScrollPct = pct;
          };
          const markActivity = () => {
            lastActivityAt = Date.now();
            measureScroll();
          };
          const flush = (keepalive = false) => {
            const sec = Math.round(pendingSec);
            if (sec < MIN_FLUSH_SEC) return;
            pendingSec = 0;
            const scrollSnapshot = maxScrollPct;
            postVaultTelemetry({ relPath, activeSec: sec, maxScrollPct: scrollSnapshot }, { keepalive }).then((res) => {
              if (res?.recorded && res.state) {
                onRecordedRef.current?.(relPath, res.state);
              }
            }).catch(() => {
            });
          };
          const onVisibilityChange = () => {
            if (document.visibilityState === "hidden") {
              flush(true);
            } else {
              lastActivityAt = Date.now();
            }
          };
          const onBeforeUnload = () => flush(true);
          const scrollEl = scrollRef.current;
          measureScroll();
          scrollEl?.addEventListener("scroll", markActivity, { passive: true });
          window.addEventListener("mousemove", markActivity, { passive: true });
          window.addEventListener("pointerdown", markActivity, { passive: true });
          window.addEventListener("keydown", markActivity, { passive: true });
          document.addEventListener("selectionchange", markActivity);
          document.addEventListener("visibilitychange", onVisibilityChange);
          window.addEventListener("beforeunload", onBeforeUnload);
          const timer = window.setInterval(() => {
            if (document.visibilityState !== "visible") return;
            if (Date.now() - lastActivityAt > IDLE_PAUSE_MS) return;
            pendingSec += 1;
            if (!checkpointSent && pendingSec >= CHECKPOINT_SEC) {
              checkpointSent = true;
              flush(false);
            }
          }, 1e3);
          return () => {
            window.clearInterval(timer);
            scrollEl?.removeEventListener("scroll", markActivity);
            window.removeEventListener("mousemove", markActivity);
            window.removeEventListener("pointerdown", markActivity);
            window.removeEventListener("keydown", markActivity);
            document.removeEventListener("selectionchange", markActivity);
            document.removeEventListener("visibilitychange", onVisibilityChange);
            window.removeEventListener("beforeunload", onBeforeUnload);
            flush(true);
          };
        }, [relPath, active, scrollRef]);
      }

      // src/vault-doc-detail.tsx
      var import_react36 = __toESM(require("react"), 1);
      var DIGEST_OPTIONS = [
        { id: "ingested", labelKey: "digest.ingested" },
        { id: "linked", labelKey: "digest.linked" },
        { id: "practiced", labelKey: "digest.practiced" }
      ];
      function buildWikiResolver(doc) {
        const map = /* @__PURE__ */ new Map();
        const byName = /* @__PURE__ */ new Map();
        const remember = (target, relPath) => {
          map.set(target, relPath);
          map.set(target.replace(/\.md$/i, ""), relPath);
          const name = (relPath.split("/").pop() ?? relPath).replace(/\.md$/i, "");
          if (!byName.has(name)) byName.set(name, relPath);
          else if (byName.get(name) !== relPath) byName.set(name, null);
        };
        for (const link of [...doc.wikiTargets, ...doc.resolvedLinks]) {
          if (link.relPath) remember(link.target, link.relPath);
        }
        remember(doc.relPath, doc.relPath);
        return (target) => {
          const key = target.trim();
          const direct = map.get(key) ?? map.get(key.replace(/\.md$/i, ""));
          if (direct) return direct;
          const name = (key.split("/").pop() ?? key).replace(/\.md$/i, "");
          return byName.get(name) ?? null;
        };
      }
      function VaultDocDetail({
        t: t2,
        doc,
        memory,
        status,
        statusBusy,
        onStatusChange,
        onOpenDoc,
        onAsk,
        askRequest,
        onCloseAsk,
        onApplyAsk
      }) {
        const resolveWiki = import_react36.default.useMemo(() => buildWikiResolver(doc), [doc]);
        const context = import_react36.default.useMemo(() => ({ resolveWiki, onOpenDoc }), [resolveWiki, onOpenDoc]);
        const meta = doc.meta;
        const canDigest = Boolean(meta.digestStatus) || meta.section === "10_原始资料" || doc.backlinks.some((link) => link.section === "10_原始资料");
        function askThisDoc() {
          onAsk({
            mode: "ask",
            text: meta.excerpt,
            fieldText: "",
            cardId: doc.relPath,
            field: "",
            card: doc.title,
            question: "",
            context: doc.content.slice(0, 1800),
            sourceType: "vault-doc",
            docPath: doc.relPath
          });
        }
        return /* @__PURE__ */ import_react36.default.createElement(
          "article",
          {
            className: "dsh-llm-wiki__detail",
            "data-atlas-detail": true,
            "data-atlas-body": true,
            "data-card-id": doc.relPath,
            "data-card": doc.title,
            "data-question": "",
            "data-source-type": "vault-doc",
            "data-doc-path": doc.relPath
          },
          /* @__PURE__ */ import_react36.default.createElement("header", { className: "dsh-llm-wiki__detail-head" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "dsh-llm-wiki__eyebrow" }, meta.section, meta.type ? ` · ${meta.type}` : ""), /* @__PURE__ */ import_react36.default.createElement("h2", { className: "dsh-llm-wiki__detail-title" }, doc.title), /* @__PURE__ */ import_react36.default.createElement("div", { className: "dsh-llm-wiki__chips" }, meta.platform && /* @__PURE__ */ import_react36.default.createElement(Chip, { variant: "caption", color: "soft" }, meta.platform), meta.author && /* @__PURE__ */ import_react36.default.createElement(Chip, { variant: "caption", color: "soft" }, meta.author), meta.date && /* @__PURE__ */ import_react36.default.createElement(Chip, { variant: "caption", color: "neutral" }, meta.date), memory && memory.tier !== "unread" && /* @__PURE__ */ import_react36.default.createElement(Chip, { variant: "caption", color: getMemoryDisplay(memory.tier).chipColor, className: "gap-1" }, /* @__PURE__ */ import_react36.default.createElement(V4, { className: "size-3 shrink-0", "aria-hidden": true }), describeMemoryFootprint(memory)), (meta.tags ?? []).slice(0, 4).map((tag) => /* @__PURE__ */ import_react36.default.createElement(Chip, { key: tag, variant: "caption", color: "orange" }, "#", tag)), meta.sourceUrl && /* @__PURE__ */ import_react36.default.createElement("a", { className: "atlas-inline-chip is-link", href: meta.sourceUrl, target: "_blank", rel: "noreferrer" }, t2("vault.source"), " ", /* @__PURE__ */ import_react36.default.createElement(Wt, { className: "size-3", "aria-hidden": true })), !meta.platform && !meta.author && !meta.date && /* @__PURE__ */ import_react36.default.createElement(Chip, { variant: "caption", color: "neutral" }, t2("vault.unlabeled"))), /* @__PURE__ */ import_react36.default.createElement("div", { className: "dsh-llm-wiki__detail-actions" }, canDigest && /* @__PURE__ */ import_react36.default.createElement(ButtonGroup, { size: "small", "aria-label": t2("digest.label") }, DIGEST_OPTIONS.map((option) => /* @__PURE__ */ import_react36.default.createElement(
            ButtonGroupItem,
            {
              key: option.id,
              size: "small",
              selected: status === option.id,
              disabled: statusBusy,
              onClick: () => onStatusChange(option.id)
            },
            t2(option.labelKey)
          ))), /* @__PURE__ */ import_react36.default.createElement(Button, { size: "small", variant: "primary", leadingIcon: OA, onClick: askThisDoc }, t2("vault.askDoc")))),
          /* @__PURE__ */ import_react36.default.createElement("div", { className: "dsh-llm-wiki__detail-body", "data-atlas-body": true }, doc.content.trim() ? /* @__PURE__ */ import_react36.default.createElement(Markdown, { content: doc.content, context }) : /* @__PURE__ */ import_react36.default.createElement("p", { className: "dsh-llm-wiki__note" }, t2("vault.emptyBody")), doc.backlinks.length > 0 && /* @__PURE__ */ import_react36.default.createElement("section", { className: "dsh-llm-wiki__section" }, /* @__PURE__ */ import_react36.default.createElement("h3", { className: "dsh-llm-wiki__section-title" }, t2("vault.backlinks"), /* @__PURE__ */ import_react36.default.createElement("span", { className: "dsh-llm-wiki__row-count" }, doc.backlinks.length)), /* @__PURE__ */ import_react36.default.createElement("div", { className: "dsh-llm-wiki__chips" }, doc.backlinks.map((link) => /* @__PURE__ */ import_react36.default.createElement(
            "button",
            {
              key: link.relPath,
              type: "button",
              className: "dsh-llm-wiki__chip is-link",
              title: link.relPath,
              onClick: () => onOpenDoc(link.relPath)
            },
            link.title
          )))), /* @__PURE__ */ import_react36.default.createElement("footer", { className: "dsh-llm-wiki__source" }, t2("vault.path"), "：", /* @__PURE__ */ import_react36.default.createElement("code", null, doc.relPath))),
          /* @__PURE__ */ import_react36.default.createElement(AskPanel, { t: t2, request: askRequest, onClose: onCloseAsk, onApply: onApplyAsk })
        );
      }

      // src/vault-tab.tsx
      var PAGE_SIZE = 25;
      var STATUS_FILTERS = [
        { id: "all", labelKey: "digest.filterAll" },
        { id: "ingested", labelKey: "digest.ingested" },
        { id: "linked", labelKey: "digest.linked" },
        { id: "practiced", labelKey: "digest.practiced" },
        { id: "none", labelKey: "vault.unlabeled" }
      ];
      function statusOf(item) {
        return item.digestStatus ?? "ingested";
      }
      function effectiveStatus(item) {
        return item.digestStatus ?? "none";
      }
      function platformsOf(items) {
        const map = /* @__PURE__ */ new Map();
        for (const item of items) {
          const key = item.platform ?? "";
          if (!key) continue;
          map.set(key, (map.get(key) ?? 0) + 1);
        }
        return [...map.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count);
      }
      function VaultTab({
        t: t2,
        isTabActive = true,
        telemetryDocs,
        refreshNonce,
        externalQuery,
        activeTag,
        onClearTag,
        onBackHome,
        askRequest,
        onCloseAsk,
        onApplyAsk,
        onAsk,
        onDigestChanged,
        onToast,
        openRelPath,
        onOpenConsumed,
        openSectionDir,
        onOpenSectionConsumed
      }) {
        const tree = useVaultTree(refreshNonce);
        const [section, setSection] = import_react38.default.useState("all");
        const [expanded, setExpanded] = import_react38.default.useState({});
        const [query, setQuery] = import_react38.default.useState("");
        const [platform, setPlatform] = import_react38.default.useState("all");
        const [status, setStatus] = import_react38.default.useState("all");
        const [page, setPage] = import_react38.default.useState(0);
        const [selected, setSelected] = import_react38.default.useState(null);
        const [digestBusy, setDigestBusy] = import_react38.default.useState(false);
        const [digestError, setDigestError] = import_react38.default.useState("");
        const debouncedQuery = useDebounced(query, 220);
        const listing = useVaultList({ section, platform: "all", status: "all", q: debouncedQuery }, refreshNonce);
        const doc = useVaultDoc(selected, refreshNonce);
        import_react38.default.useEffect(() => {
          if (!externalQuery) return;
          setSection("all");
          setQuery(externalQuery);
          setStatus("all");
          setPlatform("all");
          setPage(0);
        }, [externalQuery]);
        import_react38.default.useEffect(() => {
          if (!openSectionDir) return;
          setSection(openSectionDir);
          setSelected(null);
          if (openSectionDir !== "all") {
            setExpanded((current) => ({ ...current, [openSectionDir]: true }));
          }
          setPlatform("all");
          setStatus("all");
          onOpenSectionConsumed?.();
        }, [openSectionDir]);
        import_react38.default.useEffect(() => {
          if (!openRelPath) return;
          setSelected(openRelPath);
          const parts = openRelPath.split("/");
          if (parts.length > 1) {
            const dir = parts.slice(0, 2).join("/");
            setSection(parts[0]);
            setExpanded((current) => ({ ...current, [parts[0]]: true, [dir]: true }));
          } else {
            setSection("all");
          }
          setQuery("");
          setPlatform("all");
          setStatus("all");
          onOpenConsumed();
        }, [openRelPath]);
        import_react38.default.useEffect(() => {
          setPage(0);
        }, [section, query, platform, status]);
        const allItems = listing.state.status === "ready" ? listing.state.data.items : [];
        const facets = import_react38.default.useMemo(() => platformsOf(allItems), [allItems]);
        const items = import_react38.default.useMemo(
          () => allItems.filter(
            (item) => (platform === "all" || (item.platform ?? "") === platform) && (status === "all" || effectiveStatus(item) === status)
          ),
          [allItems, platform, status]
        );
        const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
        const currentPage = Math.min(page, pageCount - 1);
        const slice = items.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE);
        const activeRel = selected ?? (!listing.busy && !openRelPath ? items[0]?.relPath ?? null : null);
        import_react38.default.useEffect(() => {
          if (!openRelPath && activeRel && activeRel !== selected) setSelected(activeRel);
        }, [activeRel, selected, openRelPath]);
        const currentDoc = doc.state.status === "ready" ? doc.state.data : null;
        const containerRef = import_react38.default.useRef(null);
        const detailScrollRef = import_react38.default.useRef(null);
        const panes = usePaneLayout(containerRef);
        const [localMemory, setLocalMemory] = import_react38.default.useState({});
        const handleReadingRecorded = import_react38.default.useCallback(
          (relPath, nextState) => {
            setLocalMemory((prev) => ({ ...prev, [relPath]: nextState }));
            onDigestChanged();
          },
          [onDigestChanged]
        );
        useReadingTracker({
          relPath: currentDoc ? currentDoc.relPath : null,
          active: isTabActive && Boolean(currentDoc),
          scrollRef: detailScrollRef,
          onRecorded: handleReadingRecorded
        });
        const memoryFor = (relPath) => localMemory[relPath] ?? telemetryDocs?.[relPath] ?? null;
        const columns = `${panes.railWidth}px ${DIVIDER}px ${panes.middleWidth}px ${DIVIDER}px minmax(0, 1fr)`;
        function openSection(dir) {
          setSection(dir);
          setSelected(null);
        }
        function openDoc(relPath) {
          setSelected(relPath);
        }
        async function changeDigest(relPath, next) {
          const prev = currentDoc?.meta.digestStatus ?? "ingested";
          if (prev === next) return;
          setDigestBusy(true);
          setDigestError("");
          try {
            await postVaultDigest(relPath, next);
            doc.reload();
            listing.reload();
            onDigestChanged();
            const label = next === "linked" ? "已关联" : next === "practiced" ? "已实战" : "待消化";
            onToast?.({
              tone: "success",
              message: `消化状态已更新为「${label}」`,
              actionLabel: "撤销",
              onAction: () => {
                postVaultDigest(relPath, prev).then(() => {
                  doc.reload();
                  listing.reload();
                  onDigestChanged();
                  onToast?.({ tone: "info", message: "已撤销状态变更" });
                }).catch(() => {
                });
              }
            });
          } catch (cause) {
            setDigestError(cause instanceof ApiError ? cause.message : String(cause));
          } finally {
            setDigestBusy(false);
          }
        }
        function renderSection(node, depth) {
          const isActive = section === node.dir;
          const isOpen = Boolean(expanded[node.dir]);
          const hasChildren = node.children.length > 0;
          return /* @__PURE__ */ import_react38.default.createElement("li", { key: node.dir, className: "dsh-llm-wiki__tree-node", "data-depth": depth }, /* @__PURE__ */ import_react38.default.createElement("div", { className: "dsh-llm-wiki__tree-row" }, /* @__PURE__ */ import_react38.default.createElement(
            "button",
            {
              type: "button",
              className: `dsh-llm-wiki__rail-item${isActive ? " is-active" : ""}`,
              "aria-pressed": isActive,
              title: node.dir,
              onClick: () => {
                openSection(node.dir);
                setExpanded((current) => ({ ...current, [node.dir]: true }));
              }
            },
            /* @__PURE__ */ import_react38.default.createElement("i", { className: "dsh-llm-wiki__dot-cat", "aria-hidden": "true" }),
            /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__tree-label" }, node.label),
            /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__row-count" }, node.count)
          ), hasChildren && /* @__PURE__ */ import_react38.default.createElement(
            "button",
            {
              type: "button",
              className: "dsh-llm-wiki__tree-toggle",
              "aria-expanded": isOpen,
              "aria-label": node.label,
              onClick: () => setExpanded((current) => ({ ...current, [node.dir]: !isOpen }))
            },
            isOpen ? "▾" : "▸"
          )), hasChildren && isOpen && /* @__PURE__ */ import_react38.default.createElement("ul", { className: "dsh-llm-wiki__tree-list" }, node.children.map((child) => {
            const childActive = section === child.dir;
            return /* @__PURE__ */ import_react38.default.createElement("li", { key: child.id }, /* @__PURE__ */ import_react38.default.createElement(
              "button",
              {
                type: "button",
                className: `dsh-llm-wiki__rail-item is-child${childActive ? " is-active" : ""}`,
                "aria-pressed": childActive,
                title: child.dir,
                onClick: () => openSection(child.dir)
              },
              /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__tree-label" }, child.label),
              /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__row-count" }, child.count)
            ));
          })));
        }
        return /* @__PURE__ */ import_react38.default.createElement("section", { ref: containerRef, className: "dsh-llm-wiki__panes", style: { gridTemplateColumns: columns } }, panes.layout.railCollapsed ? /* @__PURE__ */ import_react38.default.createElement(PaneHandle, { side: "left", label: t2("pane.expandRail"), onExpand: () => panes.toggle("rail") }) : /* @__PURE__ */ import_react38.default.createElement("aside", { className: "dsh-llm-wiki__rail is-tree", "aria-label": t2("vault.sections") }, tree.state.status === "loading" && /* @__PURE__ */ import_react38.default.createElement(LoadingState, { t: t2 }), tree.state.status === "error" && /* @__PURE__ */ import_react38.default.createElement(ErrorState, { t: t2, message: tree.state.message, hint: tree.state.hint, onRetry: tree.reload }), tree.state.status === "ready" && /* @__PURE__ */ import_react38.default.createElement("ul", { className: "dsh-llm-wiki__tree" }, /* @__PURE__ */ import_react38.default.createElement("li", { className: "dsh-llm-wiki__tree-node", "data-depth": 0 }, /* @__PURE__ */ import_react38.default.createElement(
          "button",
          {
            type: "button",
            className: `dsh-llm-wiki__rail-item${section === "all" ? " is-active" : ""}`,
            "aria-pressed": section === "all",
            onClick: () => openSection("all")
          },
          /* @__PURE__ */ import_react38.default.createElement("i", { className: "dsh-llm-wiki__dot-cat", style: { ["--cat"]: "#e07b6c" }, "aria-hidden": "true" }),
          /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__tree-label" }, "全部文档"),
          /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__row-count" }, tree.state.data.docCount)
        )), tree.state.data.sections.map((node) => renderSection(node, 0)))), /* @__PURE__ */ import_react38.default.createElement(
          PaneDivider,
          {
            t: t2,
            pane: "rail",
            value: panes.railWidth,
            collapsed: panes.layout.railCollapsed,
            dragging: panes.dragging === "rail",
            onDrag: panes.startDrag,
            onReset: panes.reset,
            onToggle: panes.toggle,
            onAdjust: panes.apply
          }
        ), /* @__PURE__ */ import_react38.default.createElement("div", { className: "dsh-llm-wiki__column is-list" }, activeTag && /* @__PURE__ */ import_react38.default.createElement("div", { className: "atlas-tag-banner" }, /* @__PURE__ */ import_react38.default.createElement("span", { className: "atlas-tag-banner__label" }, /* @__PURE__ */ import_react38.default.createElement(mM, { className: "size-3.5 text-[var(--atlas-accent)]", "aria-hidden": true }), /* @__PURE__ */ import_react38.default.createElement("span", null, "#", activeTag)), /* @__PURE__ */ import_react38.default.createElement("div", { className: "atlas-tag-banner__actions" }, onBackHome && /* @__PURE__ */ import_react38.default.createElement("button", { type: "button", className: "atlas-tag-banner__btn", onClick: onBackHome }, /* @__PURE__ */ import_react38.default.createElement(K1, { className: "size-3", "aria-hidden": true }), "返回主页"), onClearTag && /* @__PURE__ */ import_react38.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-tag-banner__clear",
            "aria-label": "清除标签筛选",
            onClick: onClearTag
          },
          /* @__PURE__ */ import_react38.default.createElement(P7, { className: "size-3.5", "aria-hidden": true })
        ))), /* @__PURE__ */ import_react38.default.createElement("div", { className: "dsh-llm-wiki__toolbar" }, /* @__PURE__ */ import_react38.default.createElement("div", { className: "atlas-list-search" }, /* @__PURE__ */ import_react38.default.createElement(pv, { className: "atlas-list-search__icon size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react38.default.createElement(
          "input",
          {
            type: "search",
            className: "atlas-list-search__input",
            value: query,
            placeholder: t2("vault.search"),
            "aria-label": t2("vault.search"),
            onChange: (event) => setQuery(event.target.value)
          }
        )), listing.busy && /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__spinner", "aria-hidden": "true" })), facets.length > 0 && /* @__PURE__ */ import_react38.default.createElement("div", { className: "atlas-filter-pills", role: "group", "aria-label": t2("vault.filterPlatform") }, /* @__PURE__ */ import_react38.default.createElement(
          "button",
          {
            type: "button",
            className: `atlas-filter-pill${platform === "all" ? " is-active" : ""}`,
            "aria-pressed": platform === "all",
            onClick: () => setPlatform("all")
          },
          t2("digest.filterAll")
        ), facets.map((facet) => /* @__PURE__ */ import_react38.default.createElement(
          "button",
          {
            key: facet.id,
            type: "button",
            className: `atlas-filter-pill${platform === facet.id ? " is-active" : ""}`,
            "aria-pressed": platform === facet.id,
            onClick: () => setPlatform(facet.id)
          },
          facet.id,
          /* @__PURE__ */ import_react38.default.createElement("span", null, facet.count)
        ))), allItems.some((item) => Boolean(item.digestStatus)) && /* @__PURE__ */ import_react38.default.createElement("div", { className: "atlas-filter-pills", role: "group", "aria-label": t2("vault.filterStatus") }, STATUS_FILTERS.map((option) => {
          const count = option.id === "all" ? allItems.length : allItems.filter((item) => effectiveStatus(item) === option.id).length;
          if (option.id !== "all" && count === 0) return null;
          return /* @__PURE__ */ import_react38.default.createElement(
            "button",
            {
              key: option.id,
              type: "button",
              className: `atlas-filter-pill${status === option.id ? " is-active" : ""}`,
              "data-filter": option.id,
              "aria-pressed": status === option.id,
              onClick: () => setStatus(option.id)
            },
            t2(option.labelKey),
            /* @__PURE__ */ import_react38.default.createElement("span", null, count)
          );
        })), listing.state.status === "error" && /* @__PURE__ */ import_react38.default.createElement(
          ErrorState,
          {
            t: t2,
            message: listing.state.message,
            hint: listing.state.hint,
            onRetry: listing.reload
          }
        ), listing.state.status !== "error" && (slice.length ? /* @__PURE__ */ import_react38.default.createElement(import_react38.default.Fragment, null, /* @__PURE__ */ import_react38.default.createElement("ul", { className: "dsh-llm-wiki__cards", "aria-label": section }, slice.map((item) => {
          const active = activeRel === item.relPath;
          const dStatus = item.digestStatus ? statusOf(item) : null;
          const mem = memoryFor(item.relPath);
          return /* @__PURE__ */ import_react38.default.createElement("li", { key: item.relPath }, /* @__PURE__ */ import_react38.default.createElement(
            "button",
            {
              type: "button",
              className: `dsh-llm-wiki__card-item has-meta${active ? " is-selected" : ""}`,
              "aria-current": active ? "true" : void 0,
              title: mem && mem.tier !== "unread" ? `${item.relPath} · ${describeMemoryFootprint(mem)}` : item.relPath,
              onClick: () => setSelected(item.relPath)
            },
            /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__card-text" }, /* @__PURE__ */ import_react38.default.createElement("span", { className: "atlas-vault-card__top" }, /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__card-title" }, item.title), /* @__PURE__ */ import_react38.default.createElement("span", { className: "flex shrink-0 items-center gap-1" }, mem && mem.tier !== "unread" && /* @__PURE__ */ import_react38.default.createElement(
              "span",
              {
                className: "atlas-read-mark",
                "data-tier": mem.tier,
                "aria-label": describeMemoryFootprint(mem)
              },
              mem.deepCount > 0 ? /* @__PURE__ */ import_react38.default.createElement(V4, { className: "size-3", "aria-hidden": true }) : /* @__PURE__ */ import_react38.default.createElement(g4, { className: "size-3", "aria-hidden": true })
            ), dStatus && /* @__PURE__ */ import_react38.default.createElement(
              StatusDot,
              {
                color: dStatus === "practiced" ? "green" : dStatus === "linked" ? "indigo" : "yellow"
              }
            ))), item.excerpt && /* @__PURE__ */ import_react38.default.createElement("span", { className: "atlas-vault-card__excerpt" }, item.excerpt), /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__card-sub" }, [item.platform, item.author, item.date].filter(Boolean).join(" · ") || (item.section === "_root" ? "Root" : item.section.replace(/^\d+_/, ""))))
          ));
        })), /* @__PURE__ */ import_react38.default.createElement("div", { className: "dsh-llm-wiki__pager" }, /* @__PURE__ */ import_react38.default.createElement(
          "button",
          {
            type: "button",
            className: "dsh-llm-wiki__ghost",
            "aria-label": t2("vault.prev"),
            disabled: currentPage === 0,
            onClick: () => setPage(currentPage - 1)
          },
          "←"
        ), /* @__PURE__ */ import_react38.default.createElement("span", { className: "dsh-llm-wiki__row-count", "aria-live": "polite" }, currentPage + 1, " / ", pageCount, " · ", items.length), /* @__PURE__ */ import_react38.default.createElement(
          "button",
          {
            type: "button",
            className: "dsh-llm-wiki__ghost",
            "aria-label": t2("vault.next"),
            disabled: currentPage >= pageCount - 1,
            onClick: () => setPage(currentPage + 1)
          },
          "→"
        ))) : /* @__PURE__ */ import_react38.default.createElement(EmptyState, { label: t2("state.empty") }))), /* @__PURE__ */ import_react38.default.createElement(
          PaneDivider,
          {
            t: t2,
            pane: "middle",
            value: panes.middleWidth,
            collapsed: false,
            dragging: panes.dragging === "middle",
            onDrag: panes.startDrag,
            onReset: panes.reset,
            onToggle: panes.toggle,
            onAdjust: panes.apply
          }
        ), /* @__PURE__ */ import_react38.default.createElement("div", { ref: detailScrollRef, className: "dsh-llm-wiki__column is-detail" }, digestError && /* @__PURE__ */ import_react38.default.createElement("p", { className: "dsh-llm-wiki__ask-error" }, digestError), doc.state.status === "error" && /* @__PURE__ */ import_react38.default.createElement(ErrorState, { t: t2, message: doc.state.message, hint: doc.state.hint, onRetry: doc.reload }), doc.state.status === "loading" && activeRel && /* @__PURE__ */ import_react38.default.createElement(LoadingState, { t: t2 }), currentDoc && /* @__PURE__ */ import_react38.default.createElement(
          VaultDocDetail,
          {
            t: t2,
            doc: currentDoc,
            memory: memoryFor(currentDoc.relPath),
            status: currentDoc.meta.digestStatus ?? "ingested",
            statusBusy: digestBusy,
            onStatusChange: (next) => changeDigest(currentDoc.relPath, next),
            onOpenDoc: openDoc,
            onAsk,
            askRequest,
            onCloseAsk,
            onApplyAsk
          }
        ), doc.state.status === "ready" && !currentDoc && /* @__PURE__ */ import_react38.default.createElement(EmptyState, { label: t2("vault.pickDoc") })));
      }

      // src/styles.css
      var styles_default = `/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
      @layer properties;
      .dsh-llm-wiki {
        --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif,
                     "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol",
                     "Noto Color Emoji";
        --font-mono: var(--font-mono-source), ui-monospace, "SFMono-Regular", Menlo,
                     Consolas, "Liberation Mono", monospace;
        --color-red-100: oklch(93.6% 0.032 17.717);
        --color-red-200: oklch(88.5% 0.062 18.334);
        --color-red-300: oklch(80.8% 0.114 19.571);
        --color-red-400: oklch(70.4% 0.191 22.216);
        --color-red-500: oklch(63.7% 0.237 25.331);
        --color-red-600: oklch(57.7% 0.245 27.325);
        --color-red-700: oklch(50.5% 0.213 27.518);
        --color-red-900: oklch(39.6% 0.141 25.723);
        --color-red-950: oklch(25.8% 0.092 26.042);
        --color-orange-200: oklch(90.1% 0.076 70.697);
        --color-orange-300: oklch(83.7% 0.128 66.29);
        --color-orange-500: oklch(70.5% 0.213 47.604);
        --color-orange-800: oklch(47% 0.157 37.304);
        --color-orange-950: oklch(26.6% 0.079 36.259);
        --color-amber-200: oklch(92.4% 0.12 95.746);
        --color-amber-400: oklch(82.8% 0.189 84.429);
        --color-amber-500: oklch(76.9% 0.188 70.08);
        --color-amber-600: oklch(66.6% 0.179 58.318);
        --color-amber-700: oklch(55.5% 0.163 48.998);
        --color-amber-800: oklch(47.3% 0.137 46.201);
        --color-amber-950: oklch(27.9% 0.077 45.635);
        --color-yellow-200: oklch(94.5% 0.129 101.54);
        --color-yellow-300: oklch(90.5% 0.182 98.111);
        --color-yellow-400: oklch(85.2% 0.199 91.936);
        --color-yellow-500: oklch(79.5% 0.184 86.047);
        --color-yellow-800: oklch(47.6% 0.114 61.907);
        --color-yellow-950: oklch(28.6% 0.066 53.813);
        --color-lime-100: oklch(96.7% 0.067 122.328);
        --color-lime-200: oklch(93.8% 0.127 124.321);
        --color-lime-300: oklch(89.7% 0.196 126.665);
        --color-lime-400: oklch(84.1% 0.238 128.85);
        --color-lime-500: oklch(76.8% 0.233 130.85);
        --color-lime-600: oklch(64.8% 0.2 131.684);
        --color-lime-700: oklch(53.2% 0.157 131.589);
        --color-lime-800: oklch(45.3% 0.124 130.933);
        --color-lime-950: oklch(27.4% 0.072 132.109);
        --color-green-100: oklch(96.2% 0.044 156.743);
        --color-green-200: oklch(92.5% 0.084 155.995);
        --color-green-400: oklch(79.2% 0.209 151.711);
        --color-green-500: oklch(72.3% 0.219 149.579);
        --color-green-600: oklch(62.7% 0.194 149.214);
        --color-green-700: oklch(52.7% 0.154 150.069);
        --color-green-800: oklch(44.8% 0.119 151.328);
        --color-green-950: oklch(26.6% 0.065 152.934);
        --color-emerald-100: oklch(95% 0.052 163.051);
        --color-emerald-200: oklch(90.5% 0.093 164.15);
        --color-emerald-300: oklch(84.5% 0.143 164.978);
        --color-emerald-400: oklch(76.5% 0.177 163.223);
        --color-emerald-500: oklch(69.6% 0.17 162.48);
        --color-emerald-600: oklch(59.6% 0.145 163.225);
        --color-emerald-700: oklch(50.8% 0.118 165.612);
        --color-emerald-800: oklch(43.2% 0.095 166.913);
        --color-emerald-950: oklch(26.2% 0.051 172.552);
        --color-teal-200: oklch(91% 0.096 180.426);
        --color-teal-400: oklch(77.7% 0.152 181.912);
        --color-teal-500: oklch(70.4% 0.14 182.503);
        --color-teal-600: oklch(60% 0.118 184.704);
        --color-teal-700: oklch(51.1% 0.096 186.391);
        --color-teal-800: oklch(43.7% 0.078 188.216);
        --color-teal-950: oklch(27.7% 0.046 192.524);
        --color-cyan-200: oklch(91.7% 0.08 205.041);
        --color-cyan-400: oklch(78.9% 0.154 211.53);
        --color-cyan-500: oklch(71.5% 0.143 215.221);
        --color-cyan-600: oklch(60.9% 0.126 221.723);
        --color-cyan-700: oklch(52% 0.105 223.128);
        --color-cyan-800: oklch(45% 0.085 224.283);
        --color-cyan-950: oklch(30.2% 0.056 229.695);
        --color-sky-400: oklch(74.6% 0.16 232.661);
        --color-sky-500: oklch(68.5% 0.169 237.323);
        --color-blue-50: oklch(97% 0.014 254.604);
        --color-blue-100: oklch(93.2% 0.032 255.585);
        --color-blue-200: oklch(88.2% 0.059 254.128);
        --color-blue-300: oklch(80.9% 0.105 251.813);
        --color-blue-400: #3392ff;
        --color-blue-500: oklch(62.3% 0.214 259.815);
        --color-blue-600: oklch(54.6% 0.245 262.881);
        --color-blue-700: oklch(48.8% 0.243 264.376);
        --color-blue-800: oklch(42.4% 0.199 265.638);
        --color-blue-900: oklch(37.9% 0.146 265.522);
        --color-blue-950: oklch(28.2% 0.091 267.935);
        --color-indigo-100: oklch(93% 0.034 272.788);
        --color-indigo-200: oklch(87% 0.065 274.039);
        --color-indigo-300: oklch(78.5% 0.115 274.713);
        --color-indigo-400: oklch(67.3% 0.182 276.935);
        --color-indigo-500: oklch(58.5% 0.233 277.117);
        --color-indigo-600: oklch(51.1% 0.262 276.966);
        --color-indigo-700: oklch(45.7% 0.24 277.023);
        --color-indigo-800: oklch(39.8% 0.195 277.366);
        --color-indigo-950: oklch(25.7% 0.09 281.288);
        --color-violet-200: oklch(89.4% 0.057 293.283);
        --color-violet-400: oklch(70.2% 0.183 293.541);
        --color-violet-500: oklch(60.6% 0.25 292.717);
        --color-violet-600: oklch(54.1% 0.281 293.009);
        --color-violet-700: oklch(49.1% 0.27 292.581);
        --color-violet-800: oklch(43.2% 0.232 292.759);
        --color-violet-950: oklch(28.3% 0.141 291.089);
        --color-purple-50: oklch(97.7% 0.014 308.299);
        --color-purple-100: oklch(94.6% 0.033 307.174);
        --color-purple-300: oklch(82.7% 0.119 306.383);
        --color-purple-400: oklch(71.4% 0.203 305.504);
        --color-purple-500: oklch(62.7% 0.265 303.9);
        --color-purple-600: oklch(55.8% 0.288 302.321);
        --color-purple-700: oklch(49.6% 0.265 301.924);
        --color-purple-800: oklch(43.8% 0.218 303.724);
        --color-purple-900: oklch(38.1% 0.176 304.987);
        --color-purple-950: oklch(29.1% 0.149 302.717);
        --color-pink-100: oklch(94.8% 0.028 342.258);
        --color-pink-300: oklch(82.3% 0.12 346.018);
        --color-pink-400: oklch(71.8% 0.202 349.761);
        --color-pink-500: oklch(65.6% 0.241 354.308);
        --color-pink-700: oklch(52.5% 0.223 3.958);
        --color-pink-950: oklch(28.4% 0.109 3.907);
        --color-rose-100: oklch(94.1% 0.03 12.58);
        --color-rose-200: oklch(89.2% 0.058 10.001);
        --color-rose-300: oklch(81% 0.117 11.638);
        --color-rose-400: oklch(71.2% 0.194 13.428);
        --color-rose-500: oklch(64.5% 0.246 16.439);
        --color-rose-600: oklch(58.6% 0.253 17.585);
        --color-rose-700: oklch(51.4% 0.222 16.935);
        --color-rose-800: oklch(45.5% 0.188 13.697);
        --color-rose-950: oklch(27.1% 0.105 12.094);
        --color-zinc-800: oklch(27.4% 0.006 286.033);
        --color-neutral-50: oklch(98.5% 0 none);
        --color-neutral-100: #f7f7f7;
        --color-neutral-200: #ebebeb;
        --color-neutral-300: oklch(87% 0 none);
        --color-neutral-400: oklch(70.8% 0 none);
        --color-neutral-500: oklch(55.6% 0 none);
        --color-neutral-600: oklch(43.9% 0 none);
        --color-neutral-700: oklch(37.1% 0 none);
        --color-neutral-800: oklch(26.9% 0 none);
        --color-neutral-900: oklch(20.5% 0 none);
        --color-neutral-950: oklch(14.5% 0 none);
        --color-black: #000;
        --color-white: #fff;
        --spacing: 0.25rem;
        --text-xs: 0.75rem;
        --text-xs--line-height: calc(1 / 0.75);
        --font-weight-medium: 500;
        --font-weight-semibold: 600;
        --tracking-normal: 0em;
        --radius-sm: 0.25rem;
        --radius-md: 0.375rem;
        --radius-lg: 0.5rem;
        --shadow-2xs: 0 1px rgb(0 0 0 / 0.05);
        --shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.05);
        --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.06), 0 1px 3px 0 rgb(0 0 0 / 0.10);
        --shadow-md: 0 2px 4px -1px rgb(0 0 0 / 0.06), 0 4px 6px -1px rgb(0 0 0 / 0.10);
        --shadow-lg: 0 4px 6px -2px rgb(0 0 0 / 0.05), 0 10px 15px -3px rgb(0 0 0 / 0.10);
        --shadow-xl: 0 10px 10px -5px rgb(0 0 0 / 0.04), 0 20px 25px -5px rgb(0 0 0 / 0.10);
        --ease-out: cubic-bezier(0, 0, 0.2, 1);
        --default-transition-duration: 150ms;
        --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        --color-neutral-925: #121212;
        --color-accent-50: var(--color-blue-50);
        --color-accent-100: var(--color-blue-100);
        --color-accent-200: var(--color-blue-200);
        --color-accent-300: var(--color-blue-300);
        --color-accent-400: var(--color-blue-400);
        --color-accent-500: var(--color-blue-500);
        --color-accent-600: var(--color-blue-600);
        --color-accent-700: var(--color-blue-700);
        --color-accent-800: var(--color-blue-800);
        --color-accent-900: var(--color-blue-900);
        --color-accent-950: var(--color-blue-950);
        --radius-2lg: 10px;
        --shadow-sidebar: 0 1px 0 0 rgb(0 0 0 / 0.0196),
          0 1px 12px 0 rgb(0 0 0 / 0.0588),
          0 0 1px 0 rgb(0 0 0 / 0.3216);
        --shadow-card: 0 1px 1px 0 rgb(0 0 0 / 0.05);
        --shadow-dropdown: 0 1px 1px 0 rgb(0 0 0 / 0.04),
          0 4px 4px 0 rgb(0 0 0 / 0.02);
        --shadow-waitlist: 0 0 6px 0 rgb(0 0 0 / 0.06),
          0 0 64px 0 rgb(0 0 0 / 0.16),
          0 0 1px 0 rgb(0 0 0 / 0.32),
          0 1px 12px 0 rgb(0 0 0 / 0.06),
          0 1px 0 0 rgb(0 0 0 / 0.02);
        --color-foreground-full: var(--color-foreground-full);
        --color-foreground-icon-primary: var(--color-foreground-icon-primary);
        --color-foreground-icon-hover: var(--color-foreground-icon-hover);
        --color-foreground-icon-secondary: var(--color-foreground-icon-secondary);
        --color-foreground-icon-tertiary: var(--color-foreground-icon-tertiary);
        --color-foreground-icon-quaternary: var(--color-foreground-icon-quaternary);
        --color-foreground-icon-error: var(--color-foreground-icon-error);
        --color-foreground-icon-disabled: var(--color-foreground-icon-disabled);
        --color-foreground-disabled: var(--color-foreground-disabled);
        --color-foreground-disabled-danger: var(--color-foreground-disabled-danger);
        --color-input-disabled-foreground: var(--color-input-disabled-foreground);
        --color-icon-button-disabled-foreground: var(--color-icon-button-disabled-foreground);
        --color-button-primary-disabled-foreground: var(--color-button-primary-disabled-foreground);
        --color-text-primary: var(--color-text-primary);
        --color-text-secondary: var(--color-text-secondary);
        --color-text-tertiary: var(--color-text-tertiary);
        --color-text-disabled: var(--color-text-disabled);
        --color-text-disabled-danger: var(--color-text-disabled-danger);
        --color-text-placeholder: var(--color-text-placeholder);
        --color-text-error-primary: var(--color-text-error-primary);
        --color-text-destructive: var(--color-text-destructive);
        --color-input-disabled-text: var(--color-input-disabled-text);
        --color-text-white: var(--color-text-white);
        --color-background-full: var(--color-background-full);
        --color-ticket-detail-surface: var(--color-ticket-detail-surface);
        --color-ticket-detail-low-background: var(--color-ticket-detail-low-background);
        --color-ticket-detail-low-hover: var(--color-ticket-detail-low-hover);
        --color-ticket-detail-medium-hover: var(--color-ticket-detail-medium-hover);
        --color-ticket-detail-high-hover: var(--color-ticket-detail-high-hover);
        --color-ticket-detail-urgent-hover: var(--color-ticket-detail-urgent-hover);
        --color-ticket-detail-low-text: var(--color-ticket-detail-low-text);
        --color-ticket-detail-resource-background: var(--color-ticket-detail-resource-background);
        --color-ticket-detail-resource-text: var(--color-ticket-detail-resource-text);
        --color-ticket-detail-favorite: var(--color-ticket-detail-favorite);
        --color-background-primary-default: var(--color-background-primary-default);
        --color-background-inner-default: var(--color-background-inner-default);
        --color-background-primary-hover: var(--color-background-primary-hover);
        --color-background-primary-active: var(--color-background-primary-active);
        --color-background-primary-disabled: var(--color-background-primary-disabled);
        --color-input-disabled-background: var(--color-input-disabled-background);
        --color-background-secondary-default: var(--color-background-secondary-default);
        --color-background-secondary-hover: var(--color-background-secondary-hover);
        --color-background-tertiary-default: var(--color-background-tertiary-default);
        --color-background-tertiary-hover: var(--color-background-tertiary-hover);
        --color-background-tertiary-error: var(--color-background-tertiary-error);
        --color-background-recent-hire-role: var(--color-background-recent-hire-role);
        --color-avatar-neutral-background: var(--color-avatar-neutral-background);
        --color-background-quaternary-default: var(--color-background-quaternary-default);
        --color-background-quaternary-hover: var(--color-background-quaternary-hover);
        --color-background-quaternary-error: var(--color-background-quaternary-error);
        --color-file-upload-icon-background: var(--color-file-upload-icon-background);
        --color-file-upload-icon-foreground: var(--color-file-upload-icon-foreground);
        --color-file-upload-icon-foreground-hover: var(--color-file-upload-icon-foreground-hover);
        --color-border-button-default: var(--color-border-button-default);
        --color-border-button-hover: var(--color-border-button-hover);
        --color-border-button-active: var(--color-border-button-active);
        --color-border-button-white: var(--color-border-button-white);
        --color-border-error-default: var(--color-border-error-default);
        --color-border-checkbox-default: var(--color-border-checkbox-default);
        --color-border-checkbox-hover: var(--color-border-checkbox-hover);
        --color-border-checkbox-active: var(--color-border-checkbox-active);
        --color-border-checkbox-white: var(--color-border-checkbox-white);
        --color-border-component-detail-container: var(--color-border-component-detail-container);
        --color-border-ai-profile-card: var(--color-border-ai-profile-card);
        --color-border-table: var(--color-border-table);
        --color-border-button-group: var(--color-border-button-group);
        --color-border-sidebar-profile-hover: var(--color-border-sidebar-profile-hover);
        --color-separator-border: var(--color-separator-border);
        --color-separator-border-strong: var(--color-separator-border-strong);
        --color-border-focus-ring: var(--color-border-focus-ring);
        --color-state-success-text: var(--color-state-success-text);
        --color-state-success-base: var(--color-state-success-base);
        --color-control-indicator-background: var(--color-control-indicator-background);
        --color-control-indicator-background-subtle: var(--color-control-indicator-background-subtle);
        --color-switch-off-chip-start: var(--color-switch-off-chip-start);
        --color-switch-off-chip-end: var(--color-switch-off-chip-end);
        --color-switch-on-chip-start: var(--color-switch-on-chip-start);
        --color-switch-on-chip-end: var(--color-switch-on-chip-end);
        --color-stat-card-icon-background: var(--color-stat-card-icon-background);
        --color-segmented-control-background: var(--color-segmented-control-background);
        --color-segmented-control-selected-background: var(--color-segmented-control-selected-background);
        --color-theme-toggle-sidebar-background: var(--color-theme-toggle-sidebar-background);
        --color-theme-toggle-sidebar-selected-background: var(--color-theme-toggle-sidebar-selected-background);
        --color-ai-chat-composer-add-background: var(--color-ai-chat-composer-add-background);
        --color-ai-chat-composer-add-hover-background: var(--color-ai-chat-composer-add-hover-background);
        --color-composer-panel-tab-background: var(--color-composer-panel-tab-background);
        --color-composer-panel-add-background: var(--color-composer-panel-add-background);
        --color-composer-panel-add-hover-background: var(--color-composer-panel-add-hover-background);
        --color-composer-panel-tile-border: var(--color-composer-panel-tile-border);
        --color-composer-panel-rail-background: var(--color-composer-panel-rail-background);
        --color-questionnaire-key-background: var(--color-questionnaire-key-background);
        --color-questionnaire-key-hover-background: var(--color-questionnaire-key-hover-background);
        --color-agent-progress-ring: var(--color-agent-progress-ring);
        --color-button-ghost-background: var(--color-button-ghost-background);
        --color-button-ghost-hover: var(--color-button-ghost-hover);
        --color-button-ghost-active: var(--color-button-ghost-active);
        --color-button-ghost-disabled: var(--color-button-ghost-disabled);
        --color-button-ghost-foreground: var(--color-button-ghost-foreground);
        --color-button-ghost-disabled-foreground: var(--color-button-ghost-disabled-foreground);
        --color-dropdown-item-hover-background: var(--color-dropdown-item-hover-background);
        --color-kbd-background: var(--color-kbd-background);
        --color-kbd-subtle-background: var(--color-kbd-subtle-background);
        --color-kbd-foreground: var(--color-kbd-foreground);
        --color-docs-file-chip-background: var(--color-docs-file-chip-background);
        --color-docs-file-chip-border: var(--color-docs-file-chip-border);
        --color-docs-file-chip-foreground: var(--color-docs-file-chip-foreground);
        --color-docs-command-accent: var(--color-docs-command-accent);
        --color-docs-code-background: var(--color-docs-code-background);
        --color-docs-install-rail: var(--color-docs-install-rail);
        --color-badge-neutral-background: var(--color-badge-neutral-background);
        --color-team-menu-count-background: var(--color-team-menu-count-background);
        --color-team-menu-count-foreground: var(--color-team-menu-count-foreground);
        --color-badge-new-background: var(--color-badge-new-background);
        --color-badge-new-text: var(--color-badge-new-text);
        --color-tab-count-selected-background: var(--color-tab-count-selected-background);
        --color-pill-tab-blue-selected-background: var(--color-pill-tab-blue-selected-background);
        --color-pill-tab-blue-hover-background: var(--color-pill-tab-blue-hover-background);
        --color-notification-information-background: var(--color-notification-information-background);
        --color-notification-information-foreground: var(--color-notification-information-foreground);
        --color-notification-success-background: var(--color-notification-success-background);
        --color-notification-success-foreground: var(--color-notification-success-foreground);
        --color-notification-error-background: var(--color-notification-error-background);
        --color-notification-error-foreground: var(--color-notification-error-foreground);
        --color-notification-center-background: var(--color-notification-center-background);
        --color-status-lime-background: var(--color-status-lime-background);
        --color-status-lime-text: var(--color-status-lime-text);
        --color-status-yellow-background: var(--color-status-yellow-background);
        --color-status-yellow-text: var(--color-status-yellow-text);
        --color-status-rose-background: var(--color-status-rose-background);
        --color-status-rose-text: var(--color-status-rose-text);
        --color-status-cyan-background: var(--color-status-cyan-background);
        --color-status-cyan-text: var(--color-status-cyan-text);
        --color-status-orange-background: var(--color-status-orange-background);
        --color-status-orange-text: var(--color-status-orange-text);
        --color-status-blue-background: var(--color-status-blue-background);
        --color-status-blue-text: var(--color-status-blue-text);
        --color-status-purple-background: var(--color-status-purple-background);
        --color-status-purple-text: var(--color-status-purple-text);
        --color-status-dot-green-halo: var(--color-status-dot-green-halo);
        --color-status-dot-yellow-halo: var(--color-status-dot-yellow-halo);
        --color-status-dot-indigo-halo: var(--color-status-dot-indigo-halo);
        --color-date-range-background: var(--color-date-range-background);
        --color-date-range-edge-background: var(--color-date-range-edge-background);
        --color-calendar-event-blue-background: var(--color-calendar-event-blue-background);
        --color-calendar-event-blue-title: var(--color-calendar-event-blue-title);
        --color-calendar-event-blue-time: var(--color-calendar-event-blue-time);
        --color-calendar-event-pink-background: var(--color-calendar-event-pink-background);
        --color-calendar-event-pink-title: var(--color-calendar-event-pink-title);
        --color-calendar-event-pink-time: var(--color-calendar-event-pink-time);
        --color-calendar-event-purple-background: var(--color-calendar-event-purple-background);
        --color-calendar-event-purple-title: var(--color-calendar-event-purple-title);
        --color-calendar-event-purple-time: var(--color-calendar-event-purple-time);
        --color-calendar-event-lime-background: var(--color-calendar-event-lime-background);
        --color-calendar-event-lime-title: var(--color-calendar-event-lime-title);
        --color-calendar-event-lime-time: var(--color-calendar-event-lime-time);
        --color-calendar-event-emerald-background: var(--color-calendar-event-emerald-background);
        --color-calendar-event-emerald-title: var(--color-calendar-event-emerald-title);
        --color-calendar-event-emerald-time: var(--color-calendar-event-emerald-time);
        --color-text-error-placeholder: var(--color-text-error-placeholder);
        --color-chart-track: var(--color-chart-track);
        --color-chart-cursor: var(--color-chart-cursor);
        --color-chart-neutral: var(--color-chart-neutral);
        --color-chart-1: var(--color-chart-1);
        --color-chart-1-active: var(--color-chart-1-active);
        --color-chart-2: var(--color-chart-2);
        --color-chart-2-active: var(--color-chart-2-active);
        --color-chart-3: var(--color-chart-3);
        --color-chart-3-active: var(--color-chart-3-active);
        --color-chart-4: var(--color-chart-4);
        --color-chart-4-active: var(--color-chart-4-active);
        --color-chart-5: var(--color-chart-5);
        --color-chart-5-active: var(--color-chart-5-active);
        --color-chart-6: var(--color-chart-6);
        --color-chart-6-active: var(--color-chart-6-active);
        --color-chart-7: var(--color-chart-7);
        --color-chart-7-active: var(--color-chart-7-active);
        --color-chart-8: var(--color-chart-8);
        --color-chart-8-active: var(--color-chart-8-active);
        --color-chart-9: var(--color-chart-9);
        --color-chart-9-active: var(--color-chart-9-active);
        --color-chart-agents-bar: var(--color-chart-agents-bar);
        --color-chart-agents-bar-active: var(--color-chart-agents-bar-active);
        --button-transition-ms: 150ms;
        --text-title-1-semibold: 1.5rem;
        --text-title-1-semibold--line-height: 2.125rem;
        --text-title-1-semibold--letter-spacing: 0;
        --text-title-1-semibold--font-weight: 600;
        --text-body-regular: 0.875rem;
        --text-body-regular--line-height: 1.25rem;
        --text-body-regular--letter-spacing: 0;
        --text-body-regular--font-weight: 400;
        --text-body-medium: 0.875rem;
        --text-body-medium--line-height: 1.25rem;
        --text-body-medium--letter-spacing: 0;
        --text-body-medium--font-weight: 500;
        --text-caption-1-medium: 0.75rem;
        --text-caption-1-medium--line-height: 1rem;
        --text-caption-1-medium--letter-spacing: 0.15px;
        --text-caption-1-medium--font-weight: 500;
        --text-caption-1-semibold: 0.75rem;
        --text-caption-1-semibold--line-height: 1rem;
        --text-caption-1-semibold--letter-spacing: 0.15px;
        --text-caption-1-semibold--font-weight: 600;
      }
      :where(.dsh-llm-wiki) .bg-button-danger {
        position: relative;
        isolation: isolate;
        background-image: var(--gradient-button-danger-default);
        &::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          border-radius: inherit;
          background-image: var(--gradient-button-danger-hover);
          opacity: 0;
          transition: opacity var(--button-transition-ms) ease;
        }
        &:hover:not(:disabled):not([aria-disabled="true"])::before {
          opacity: 1;
        }
        &:active:not(:disabled):not([aria-disabled="true"]) {
          background-image: var(--gradient-button-danger-active);
        }
        &:active:not(:disabled):not([aria-disabled="true"])::before {
          opacity: 0;
        }
        &:disabled, &[aria-disabled="true"] {
          background-image: var(--gradient-button-danger-disabled);
        }
        &:disabled::before, &[aria-disabled="true"]::before {
          display: none;
        }
      }
      :where(.dsh-llm-wiki) .bg-button-primary {
        position: relative;
        isolation: isolate;
        background-image: var(--gradient-button-primary-default);
        &::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          border-radius: inherit;
          background-image: var(--gradient-button-primary-hover);
          opacity: 0;
          transition: opacity var(--button-transition-ms) ease;
        }
        &:hover:not(:disabled):not([aria-disabled="true"])::before {
          opacity: 1;
        }
        &:active:not(:disabled):not([aria-disabled="true"]) {
          background-image: var(--gradient-button-primary-active);
        }
        &:active:not(:disabled):not([aria-disabled="true"])::before {
          opacity: 0;
        }
        &:disabled, &[aria-disabled="true"] {
          background-image: var(--gradient-button-primary-disabled);
        }
        &:disabled::before, &[aria-disabled="true"]::before {
          display: none;
        }
      }
      :where(.dsh-llm-wiki) .pointer-events-none {
        pointer-events: none;
      }
      :where(.dsh-llm-wiki) .visible {
        visibility: visible;
      }
      :where(.dsh-llm-wiki) .absolute {
        position: absolute;
      }
      :where(.dsh-llm-wiki) .fixed {
        position: fixed;
      }
      :where(.dsh-llm-wiki) .relative {
        position: relative;
      }
      :where(.dsh-llm-wiki) .inset-0 {
        inset: 0px;
      }
      :where(.dsh-llm-wiki) .inset-x-0 {
        inset-inline: 0px;
      }
      :where(.dsh-llm-wiki) .top-0 {
        top: 0px;
      }
      :where(.dsh-llm-wiki) .left-0 {
        left: 0px;
      }
      :where(.dsh-llm-wiki) .isolate {
        isolation: isolate;
      }
      :where(.dsh-llm-wiki) .z-10 {
        z-index: 10;
      }
      :where(.dsh-llm-wiki) .container {
        width: 100%;
        @media (width >= 40rem) {
          max-width: 40rem;
        }
        @media (width >= 48rem) {
          max-width: 48rem;
        }
        @media (width >= 64rem) {
          max-width: 64rem;
        }
        @media (width >= 80rem) {
          max-width: 80rem;
        }
        @media (width >= 96rem) {
          max-width: 96rem;
        }
      }
      :where(.dsh-llm-wiki) .mt-1 {
        margin-top: var(--spacing);
      }
      :where(.dsh-llm-wiki) .block {
        display: block;
      }
      :where(.dsh-llm-wiki) .contents {
        display: contents;
      }
      :where(.dsh-llm-wiki) .flex {
        display: flex;
      }
      :where(.dsh-llm-wiki) .grid {
        display: grid;
      }
      :where(.dsh-llm-wiki) .hidden {
        display: none;
      }
      :where(.dsh-llm-wiki) .inline-flex {
        display: inline-flex;
      }
      :where(.dsh-llm-wiki) .table {
        display: table;
      }
      :where(.dsh-llm-wiki) .size-1\\.5 {
        width: calc(var(--spacing) * 1.5);
        height: calc(var(--spacing) * 1.5);
      }
      :where(.dsh-llm-wiki) .size-3 {
        width: calc(var(--spacing) * 3);
        height: calc(var(--spacing) * 3);
      }
      :where(.dsh-llm-wiki) .size-3\\.5 {
        width: calc(var(--spacing) * 3.5);
        height: calc(var(--spacing) * 3.5);
      }
      :where(.dsh-llm-wiki) .size-4 {
        width: calc(var(--spacing) * 4);
        height: calc(var(--spacing) * 4);
      }
      :where(.dsh-llm-wiki) .size-5 {
        width: calc(var(--spacing) * 5);
        height: calc(var(--spacing) * 5);
      }
      :where(.dsh-llm-wiki) .size-6 {
        width: calc(var(--spacing) * 6);
        height: calc(var(--spacing) * 6);
      }
      :where(.dsh-llm-wiki) .size-8 {
        width: calc(var(--spacing) * 8);
        height: calc(var(--spacing) * 8);
      }
      :where(.dsh-llm-wiki) .size-9 {
        width: calc(var(--spacing) * 9);
        height: calc(var(--spacing) * 9);
      }
      :where(.dsh-llm-wiki) .size-\\[18px\\] {
        width: 18px;
        height: 18px;
      }
      :where(.dsh-llm-wiki) .h-4 {
        height: calc(var(--spacing) * 4);
      }
      :where(.dsh-llm-wiki) .h-6 {
        height: calc(var(--spacing) * 6);
      }
      :where(.dsh-llm-wiki) .h-8 {
        height: calc(var(--spacing) * 8);
      }
      :where(.dsh-llm-wiki) .h-9 {
        height: calc(var(--spacing) * 9);
      }
      :where(.dsh-llm-wiki) .h-\\[25px\\] {
        height: 25px;
      }
      :where(.dsh-llm-wiki) .h-\\[28px\\] {
        height: 28px;
      }
      :where(.dsh-llm-wiki) .h-full {
        height: 100%;
      }
      :where(.dsh-llm-wiki) .min-h-0 {
        min-height: 0px;
      }
      :where(.dsh-llm-wiki) .w-\\[25px\\] {
        width: 25px;
      }
      :where(.dsh-llm-wiki) .w-\\[28px\\] {
        width: 28px;
      }
      :where(.dsh-llm-wiki) .min-w-0 {
        min-width: 0px;
      }
      :where(.dsh-llm-wiki) .flex-1 {
        flex: 1;
      }
      :where(.dsh-llm-wiki) .shrink-0 {
        flex-shrink: 0;
      }
      :where(.dsh-llm-wiki) .button-press-motion {
        transition: background-color var(--button-transition-ms) ease, border-color var(--button-transition-ms) ease, box-shadow var(--button-transition-ms) ease, color var(--button-transition-ms) ease, transform 420ms cubic-bezier(0.4, 0, 0.2, 1);
        &:active:not(:disabled):not([aria-disabled="true"]) {
          transform: scale(0.98);
          transition-duration: 150ms, 150ms, 150ms, 150ms, 220ms;
        }
        &:disabled, &[aria-disabled="true"] {
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          transition: none;
          transform: none;
        }
      }
      :where(.dsh-llm-wiki) .transform {
        transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, );
      }
      :where(.dsh-llm-wiki) .cursor-not-allowed {
        cursor: not-allowed;
      }
      :where(.dsh-llm-wiki) .cursor-pointer {
        cursor: pointer;
      }
      :where(.dsh-llm-wiki) .flex-col {
        flex-direction: column;
      }
      :where(.dsh-llm-wiki) .flex-wrap {
        flex-wrap: wrap;
      }
      :where(.dsh-llm-wiki) .items-center {
        align-items: center;
      }
      :where(.dsh-llm-wiki) .items-start {
        align-items: flex-start;
      }
      :where(.dsh-llm-wiki) .justify-center {
        justify-content: center;
      }
      :where(.dsh-llm-wiki) .gap-0\\.5 {
        gap: calc(var(--spacing) * 0.5);
      }
      :where(.dsh-llm-wiki) .gap-1 {
        gap: var(--spacing);
      }
      :where(.dsh-llm-wiki) .gap-1\\.5 {
        gap: calc(var(--spacing) * 1.5);
      }
      :where(.dsh-llm-wiki) .gap-2 {
        gap: calc(var(--spacing) * 2);
      }
      :where(.dsh-llm-wiki) .truncate {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      :where(.dsh-llm-wiki) .overflow-hidden {
        overflow: hidden;
      }
      :where(.dsh-llm-wiki) .overflow-visible {
        overflow: visible;
      }
      :where(.dsh-llm-wiki) .overflow-y-auto {
        overflow-y: auto;
      }
      :where(.dsh-llm-wiki) .rounded {
        border-radius: 0.25rem;
      }
      :where(.dsh-llm-wiki) .rounded-2lg {
        border-radius: var(--radius-2lg);
      }
      :where(.dsh-llm-wiki) .rounded-\\[7px\\] {
        border-radius: 7px;
      }
      :where(.dsh-llm-wiki) .rounded-\\[10px\\] {
        border-radius: 10px;
      }
      :where(.dsh-llm-wiki) .rounded-full {
        border-radius: calc(infinity * 1px);
      }
      :where(.dsh-llm-wiki) .rounded-lg {
        border-radius: var(--radius-lg);
      }
      :where(.dsh-llm-wiki) .rounded-md {
        border-radius: var(--radius-md);
      }
      :where(.dsh-llm-wiki) .rounded-sm {
        border-radius: var(--radius-sm);
      }
      :where(.dsh-llm-wiki) .border {
        border-style: var(--tw-border-style);
        border-width: 1px;
      }
      :where(.dsh-llm-wiki) .border-border-button-default {
        border-color: var(--color-border-button-default);
      }
      :where(.dsh-llm-wiki) .bg-accent-400 {
        background-color: var(--color-accent-400);
      }
      :where(.dsh-llm-wiki) .bg-background-primary-default {
        background-color: var(--color-background-primary-default);
      }
      :where(.dsh-llm-wiki) .bg-background-secondary-default {
        background-color: var(--color-background-secondary-default);
      }
      :where(.dsh-llm-wiki) .bg-background-tertiary-default {
        background-color: var(--color-background-tertiary-default);
      }
      :where(.dsh-llm-wiki) .bg-badge-neutral-background {
        background-color: var(--color-badge-neutral-background);
      }
      :where(.dsh-llm-wiki) .bg-button-ghost-background {
        background-color: var(--color-button-ghost-background);
      }
      :where(.dsh-llm-wiki) .bg-green-500 {
        background-color: var(--color-green-500);
      }
      :where(.dsh-llm-wiki) .bg-indigo-500 {
        background-color: var(--color-indigo-500);
      }
      :where(.dsh-llm-wiki) .bg-kbd-background {
        background-color: var(--color-kbd-background);
      }
      :where(.dsh-llm-wiki) .bg-segmented-control-background {
        background-color: var(--color-segmented-control-background);
      }
      :where(.dsh-llm-wiki) .bg-segmented-control-selected-background {
        background-color: var(--color-segmented-control-selected-background);
      }
      :where(.dsh-llm-wiki) .bg-status-blue-background {
        background-color: var(--color-status-blue-background);
      }
      :where(.dsh-llm-wiki) .bg-status-cyan-background {
        background-color: var(--color-status-cyan-background);
      }
      :where(.dsh-llm-wiki) .bg-status-dot-green-halo {
        background-color: var(--color-status-dot-green-halo);
      }
      :where(.dsh-llm-wiki) .bg-status-dot-indigo-halo {
        background-color: var(--color-status-dot-indigo-halo);
      }
      :where(.dsh-llm-wiki) .bg-status-dot-yellow-halo {
        background-color: var(--color-status-dot-yellow-halo);
      }
      :where(.dsh-llm-wiki) .bg-status-lime-background {
        background-color: var(--color-status-lime-background);
      }
      :where(.dsh-llm-wiki) .bg-status-orange-background {
        background-color: var(--color-status-orange-background);
      }
      :where(.dsh-llm-wiki) .bg-status-purple-background {
        background-color: var(--color-status-purple-background);
      }
      :where(.dsh-llm-wiki) .bg-status-rose-background {
        background-color: var(--color-status-rose-background);
      }
      :where(.dsh-llm-wiki) .bg-status-yellow-background {
        background-color: var(--color-status-yellow-background);
      }
      :where(.dsh-llm-wiki) .bg-yellow-500 {
        background-color: var(--color-yellow-500);
      }
      :where(.dsh-llm-wiki) .bg-linear-to-b {
        --tw-gradient-position: to bottom;
        @supports (background-image: linear-gradient(in lab, red, red)) {
          --tw-gradient-position: to bottom in oklab;
        }
        background-image: linear-gradient(var(--tw-gradient-stops));
      }
      :where(.dsh-llm-wiki) .from-\\[var\\(--atlas-paper-bg\\)\\] {
        --tw-gradient-from: var(--atlas-paper-bg);
        --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
      }
      :where(.dsh-llm-wiki) .from-background-primary-default {
        --tw-gradient-from: var(--color-background-primary-default);
        --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
      }
      :where(.dsh-llm-wiki) .to-transparent {
        --tw-gradient-to: transparent;
        --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
      }
      :where(.dsh-llm-wiki) .\\[mask-image\\:linear-gradient\\(to_bottom\\,black\\,transparent\\)\\] {
        mask-image: linear-gradient(to bottom,black,transparent);
      }
      :where(.dsh-llm-wiki) .p-0 {
        padding: 0px;
      }
      :where(.dsh-llm-wiki) .p-1 {
        padding: var(--spacing);
      }
      :where(.dsh-llm-wiki) .p-2 {
        padding: calc(var(--spacing) * 2);
      }
      :where(.dsh-llm-wiki) .p-\\[3px\\] {
        padding: 3px;
      }
      :where(.dsh-llm-wiki) .px-0 {
        padding-inline: 0px;
      }
      :where(.dsh-llm-wiki) .px-0\\.5 {
        padding-inline: calc(var(--spacing) * 0.5);
      }
      :where(.dsh-llm-wiki) .px-1 {
        padding-inline: var(--spacing);
      }
      :where(.dsh-llm-wiki) .px-1\\.5 {
        padding-inline: calc(var(--spacing) * 1.5);
      }
      :where(.dsh-llm-wiki) .px-2 {
        padding-inline: calc(var(--spacing) * 2);
      }
      :where(.dsh-llm-wiki) .px-2\\.5 {
        padding-inline: calc(var(--spacing) * 2.5);
      }
      :where(.dsh-llm-wiki) .px-3 {
        padding-inline: calc(var(--spacing) * 3);
      }
      :where(.dsh-llm-wiki) .py-0\\.5 {
        padding-block: calc(var(--spacing) * 0.5);
      }
      :where(.dsh-llm-wiki) .py-1 {
        padding-block: var(--spacing);
      }
      :where(.dsh-llm-wiki) .py-1\\.5 {
        padding-block: calc(var(--spacing) * 1.5);
      }
      :where(.dsh-llm-wiki) .py-px {
        padding-block: 1px;
      }
      :where(.dsh-llm-wiki) .pt-2 {
        padding-top: calc(var(--spacing) * 2);
      }
      :where(.dsh-llm-wiki) .text-center {
        text-align: center;
      }
      :where(.dsh-llm-wiki) .text-left {
        text-align: left;
      }
      :where(.dsh-llm-wiki) .font-sans {
        font-family: var(--font-sans);
      }
      :where(.dsh-llm-wiki) .text-body-medium {
        font-size: var(--text-body-medium);
        line-height: var(--tw-leading, var(--text-body-medium--line-height));
        letter-spacing: var(--tw-tracking, var(--text-body-medium--letter-spacing));
        font-weight: var(--tw-font-weight, var(--text-body-medium--font-weight));
      }
      :where(.dsh-llm-wiki) .text-body-regular {
        font-size: var(--text-body-regular);
        line-height: var(--tw-leading, var(--text-body-regular--line-height));
        letter-spacing: var(--tw-tracking, var(--text-body-regular--letter-spacing));
        font-weight: var(--tw-font-weight, var(--text-body-regular--font-weight));
      }
      :where(.dsh-llm-wiki) .text-caption-1-medium {
        font-size: var(--text-caption-1-medium);
        line-height: var(--tw-leading, var(--text-caption-1-medium--line-height));
        letter-spacing: var(--tw-tracking, var(--text-caption-1-medium--letter-spacing));
        font-weight: var(--tw-font-weight, var(--text-caption-1-medium--font-weight));
      }
      :where(.dsh-llm-wiki) .text-caption-1-semibold {
        font-size: var(--text-caption-1-semibold);
        line-height: var(--tw-leading, var(--text-caption-1-semibold--line-height));
        letter-spacing: var(--tw-tracking, var(--text-caption-1-semibold--letter-spacing));
        font-weight: var(--tw-font-weight, var(--text-caption-1-semibold--font-weight));
      }
      :where(.dsh-llm-wiki) .text-title-1-semibold {
        font-size: var(--text-title-1-semibold);
        line-height: var(--tw-leading, var(--text-title-1-semibold--line-height));
        letter-spacing: var(--tw-tracking, var(--text-title-1-semibold--letter-spacing));
        font-weight: var(--tw-font-weight, var(--text-title-1-semibold--font-weight));
      }
      :where(.dsh-llm-wiki) .text-xs {
        font-size: var(--text-xs);
        line-height: var(--tw-leading, var(--text-xs--line-height));
      }
      :where(.dsh-llm-wiki) .text-\\[11\\.5px\\] {
        font-size: 11.5px;
      }
      :where(.dsh-llm-wiki) .text-\\[12\\.5px\\] {
        font-size: 12.5px;
      }
      :where(.dsh-llm-wiki) .text-\\[12px\\] {
        font-size: 12px;
      }
      :where(.dsh-llm-wiki) .text-\\[13px\\] {
        font-size: 13px;
      }
      :where(.dsh-llm-wiki) .font-medium {
        --tw-font-weight: var(--font-weight-medium);
        font-weight: var(--font-weight-medium);
      }
      :where(.dsh-llm-wiki) .font-semibold {
        --tw-font-weight: var(--font-weight-semibold);
        font-weight: var(--font-weight-semibold);
      }
      :where(.dsh-llm-wiki) .tracking-normal {
        --tw-tracking: var(--tracking-normal);
        letter-spacing: var(--tracking-normal);
      }
      :where(.dsh-llm-wiki) .whitespace-nowrap {
        white-space: nowrap;
      }
      :where(.dsh-llm-wiki) .text-\\[var\\(--atlas-accent\\)\\] {
        color: var(--atlas-accent);
      }
      :where(.dsh-llm-wiki) .text-\\[var\\(--atlas-ink\\)\\] {
        color: var(--atlas-ink);
      }
      :where(.dsh-llm-wiki) .text-\\[var\\(--atlas-muted\\)\\] {
        color: var(--atlas-muted);
      }
      :where(.dsh-llm-wiki) .text-button-ghost-foreground {
        color: var(--color-button-ghost-foreground);
      }
      :where(.dsh-llm-wiki) .text-foreground-full {
        color: var(--color-foreground-full);
      }
      :where(.dsh-llm-wiki) .text-foreground-icon-primary {
        color: var(--color-foreground-icon-primary);
      }
      :where(.dsh-llm-wiki) .text-kbd-foreground {
        color: var(--color-kbd-foreground);
      }
      :where(.dsh-llm-wiki) .text-status-blue-text {
        color: var(--color-status-blue-text);
      }
      :where(.dsh-llm-wiki) .text-status-cyan-text {
        color: var(--color-status-cyan-text);
      }
      :where(.dsh-llm-wiki) .text-status-lime-text {
        color: var(--color-status-lime-text);
      }
      :where(.dsh-llm-wiki) .text-status-orange-text {
        color: var(--color-status-orange-text);
      }
      :where(.dsh-llm-wiki) .text-status-purple-text {
        color: var(--color-status-purple-text);
      }
      :where(.dsh-llm-wiki) .text-status-rose-text {
        color: var(--color-status-rose-text);
      }
      :where(.dsh-llm-wiki) .text-status-yellow-text {
        color: var(--color-status-yellow-text);
      }
      :where(.dsh-llm-wiki) .text-text-primary {
        color: var(--color-text-primary);
      }
      :where(.dsh-llm-wiki) .text-text-secondary {
        color: var(--color-text-secondary);
      }
      :where(.dsh-llm-wiki) .text-text-white {
        color: var(--color-text-white);
      }
      :where(.dsh-llm-wiki) .text-white {
        color: var(--color-white);
      }
      :where(.dsh-llm-wiki) .opacity-50 {
        opacity: 50%;
      }
      :where(.dsh-llm-wiki) .shadow-2xs {
        --tw-shadow: 0 1px var(--tw-shadow-color, rgb(0 0 0 / 0.05));
        box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
      }
      :where(.dsh-llm-wiki) .shadow-xs {
        --tw-shadow: 0 1px 2px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.05));
        box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
      }
      :where(.dsh-llm-wiki) .blur {
        --tw-blur: blur(8px);
        filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
      }
      :where(.dsh-llm-wiki) .backdrop-blur-\\[1px\\] {
        --tw-backdrop-blur: blur(1px);
        -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
        backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
      }
      :where(.dsh-llm-wiki) .backdrop-blur-\\[4px\\] {
        --tw-backdrop-blur: blur(4px);
        -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
        backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
      }
      :where(.dsh-llm-wiki) .transition-\\[background-color\\,border-color\\,box-shadow\\,color\\] {
        transition-property: background-color,border-color,box-shadow,color;
        transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
        transition-duration: var(--tw-duration, var(--default-transition-duration));
      }
      :where(.dsh-llm-wiki) .transition-\\[padding\\,font-size\\] {
        transition-property: padding,font-size;
        transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
        transition-duration: var(--tw-duration, var(--default-transition-duration));
      }
      :where(.dsh-llm-wiki) .transition-\\[transform\\,width\\,height\\] {
        transition-property: transform,width,height;
        transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
        transition-duration: var(--tw-duration, var(--default-transition-duration));
      }
      :where(.dsh-llm-wiki) .transition-colors {
        transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
        transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
        transition-duration: var(--tw-duration, var(--default-transition-duration));
      }
      :where(.dsh-llm-wiki) .duration-150 {
        --tw-duration: 150ms;
        transition-duration: 150ms;
      }
      :where(.dsh-llm-wiki) .duration-200 {
        --tw-duration: 200ms;
        transition-duration: 200ms;
      }
      :where(.dsh-llm-wiki) .ease-out {
        --tw-ease: var(--ease-out);
        transition-timing-function: var(--ease-out);
      }
      :where(.dsh-llm-wiki) .outline-none {
        --tw-outline-style: none;
        outline-style: none;
      }
      :where(.dsh-llm-wiki) .select-none {
        -webkit-user-select: none;
        user-select: none;
      }
      @media (hover: hover) {
        :where(.dsh-llm-wiki) .hover\\:border-border-button-hover:hover {
          border-color: var(--color-border-button-hover);
        }
        :where(.dsh-llm-wiki) .hover\\:bg-background-primary-hover:hover {
          background-color: var(--color-background-primary-hover);
        }
        :where(.dsh-llm-wiki) .hover\\:bg-button-ghost-hover:hover {
          background-color: var(--color-button-ghost-hover);
        }
        :where(.dsh-llm-wiki) .hover\\:text-text-primary:hover {
          color: var(--color-text-primary);
        }
      }
      :where(.dsh-llm-wiki) .focus-visible\\:relative:focus-visible {
        position: relative;
      }
      :where(.dsh-llm-wiki) .focus-visible\\:z-10:focus-visible {
        z-index: 10;
      }
      :where(.dsh-llm-wiki) .focus-visible\\:ring-2:focus-visible {
        --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
        box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
      }
      :where(.dsh-llm-wiki) .focus-visible\\:ring-border-focus-ring:focus-visible {
        --tw-ring-color: var(--color-border-focus-ring);
      }
      :where(.dsh-llm-wiki) .focus-visible\\:ring-offset-2:focus-visible {
        --tw-ring-offset-width: 2px;
        --tw-ring-offset-shadow: var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
      }
      :where(.dsh-llm-wiki) .active\\:border-border-button-active:active {
        border-color: var(--color-border-button-active);
      }
      :where(.dsh-llm-wiki) .active\\:bg-background-primary-active:active {
        background-color: var(--color-background-primary-active);
      }
      :where(.dsh-llm-wiki) .active\\:bg-button-ghost-active:active {
        background-color: var(--color-button-ghost-active);
      }
      :where(.dsh-llm-wiki) .disabled\\:cursor-not-allowed:disabled {
        cursor: not-allowed;
      }
      :where(.dsh-llm-wiki) .disabled\\:border-border-button-default:disabled {
        border-color: var(--color-border-button-default);
      }
      :where(.dsh-llm-wiki) .disabled\\:bg-background-primary-disabled:disabled {
        background-color: var(--color-background-primary-disabled);
      }
      :where(.dsh-llm-wiki) .disabled\\:bg-button-ghost-disabled:disabled {
        background-color: var(--color-button-ghost-disabled);
      }
      :where(.dsh-llm-wiki) .disabled\\:text-button-ghost-disabled-foreground:disabled {
        color: var(--color-button-ghost-disabled-foreground);
      }
      :where(.dsh-llm-wiki) .disabled\\:text-button-primary-disabled-foreground:disabled {
        color: var(--color-button-primary-disabled-foreground);
      }
      :where(.dsh-llm-wiki) .disabled\\:text-foreground-disabled-danger:disabled {
        color: var(--color-foreground-disabled-danger);
      }
      :where(.dsh-llm-wiki) .disabled\\:text-icon-button-disabled-foreground:disabled {
        color: var(--color-icon-button-disabled-foreground);
      }
      :where(.dsh-llm-wiki) .disabled\\:text-text-tertiary:disabled {
        color: var(--color-text-tertiary);
      }
      :where(.dsh-llm-wiki) .disabled\\:opacity-45:disabled {
        opacity: 45%;
      }
      :where(.dsh-llm-wiki) .disabled\\:opacity-60:disabled {
        opacity: 60%;
      }
      :where(.dsh-llm-wiki) .disabled\\:shadow-none:disabled {
        --tw-shadow: 0 0 #0000;
        box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:cursor-not-allowed[aria-disabled="true"] {
        cursor: not-allowed;
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:border-border-button-default[aria-disabled="true"] {
        border-color: var(--color-border-button-default);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:bg-background-primary-disabled[aria-disabled="true"] {
        background-color: var(--color-background-primary-disabled);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:bg-button-ghost-disabled[aria-disabled="true"] {
        background-color: var(--color-button-ghost-disabled);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:text-button-ghost-disabled-foreground[aria-disabled="true"] {
        color: var(--color-button-ghost-disabled-foreground);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:text-button-primary-disabled-foreground[aria-disabled="true"] {
        color: var(--color-button-primary-disabled-foreground);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:text-foreground-disabled-danger[aria-disabled="true"] {
        color: var(--color-foreground-disabled-danger);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:text-text-tertiary[aria-disabled="true"] {
        color: var(--color-text-tertiary);
      }
      :where(.dsh-llm-wiki) .aria-disabled\\:shadow-none[aria-disabled="true"] {
        --tw-shadow: 0 0 #0000;
        box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
      }
      :where(.dsh-llm-wiki) .rtl\\:rotate-180:dir(rtl) {
        rotate: 180deg;
      }
      .dsh-llm-wiki {
        --color-foreground-full: var(--color-white);
        --color-foreground-icon-primary: var(--color-neutral-950);
        --color-foreground-icon-hover: var(--color-black);
        --color-foreground-icon-secondary: var(--color-neutral-500);
        --color-foreground-icon-tertiary: var(--color-neutral-400);
        --color-foreground-icon-quaternary: var(--color-neutral-300);
        --color-foreground-icon-error: var(--color-red-600);
        --color-foreground-icon-disabled: var(--color-neutral-300);
        --color-foreground-disabled: var(--color-neutral-400);
        --color-foreground-disabled-danger: var(--color-red-300);
        --color-input-disabled-foreground: var(--color-neutral-300);
        --color-icon-button-disabled-foreground: var(--color-neutral-300);
        --color-button-primary-disabled-foreground: var(--color-neutral-400);
        --color-text-primary: var(--color-neutral-950);
        --color-text-secondary: var(--color-neutral-500);
        --color-text-tertiary: var(--color-neutral-400);
        --color-text-disabled: var(--color-neutral-300);
        --color-text-disabled-danger: var(--color-red-300);
        --color-text-placeholder: var(--color-neutral-400);
        --color-text-error-primary: var(--color-red-500);
        --color-text-destructive: color-mix(in srgb, oklch(50.5% 0.213 27.518) 80%, oklch(43.9% 0 none));
        @supports (color: color-mix(in lab, red, red)) {
          --color-text-destructive: color-mix(in srgb, var(--color-red-700) 80%, var(--color-neutral-600));
        }
        --color-input-disabled-text: var(--color-neutral-300);
        --color-text-white: var(--color-white);
        --color-background-full: var(--color-white);
        --color-ticket-detail-surface: var(--color-white);
        --color-ticket-detail-low-background: var(--color-indigo-200);
        --color-ticket-detail-low-hover: var(--color-indigo-300);
        --color-ticket-detail-medium-hover: var(--color-yellow-300);
        --color-ticket-detail-high-hover: var(--color-orange-300);
        --color-ticket-detail-urgent-hover: var(--color-rose-300);
        --color-ticket-detail-low-text: var(--color-indigo-800);
        --color-ticket-detail-resource-background: var(--color-blue-100);
        --color-ticket-detail-resource-text: var(--color-blue-600);
        --color-ticket-detail-favorite: #ffb83c;
        --color-project-board-empty-panel: rgb(242 242 242 / 0.8);
        --color-project-board-empty-front: #d9d9d9;
        --color-project-board-empty-middle: #e5e5e5;
        --color-project-board-empty-back: #ededed;
        --color-project-board-empty-detail: var(--color-white);
        --color-background-primary-default: var(--color-white);
        --color-background-inner-default: var(--color-white);
        --color-background-primary-hover: var(--color-neutral-100);
        --color-background-primary-active: var(--color-neutral-200);
        --color-background-primary-disabled: var(--color-neutral-100);
        --color-input-disabled-background: var(--color-neutral-100);
        --color-background-secondary-default: var(--color-neutral-100);
        --color-background-secondary-hover: var(--color-neutral-200);
        --color-background-tertiary-default: var(--color-neutral-200);
        --color-background-tertiary-hover: var(--color-neutral-300);
        --color-background-tertiary-error: var(--color-red-100);
        --color-background-recent-hire-role: var(--color-neutral-100);
        --color-avatar-neutral-background: var(--color-neutral-300);
        --color-background-quaternary-default: var(--color-neutral-300);
        --color-background-quaternary-hover: var(--color-neutral-400);
        --color-background-quaternary-error: var(--color-red-200);
        --color-file-upload-icon-background: var(--color-neutral-300);
        --color-file-upload-icon-foreground: var(--color-neutral-400);
        --color-file-upload-icon-foreground-hover: var(--color-neutral-500);
        --color-border-button-default: var(--color-neutral-200);
        --color-border-button-hover: var(--color-neutral-300);
        --color-border-button-active: var(--color-neutral-400);
        --color-border-button-white: var(--color-white);
        --color-border-error-default: var(--color-red-500);
        --color-border-checkbox-default: var(--color-neutral-300);
        --color-border-checkbox-hover: var(--color-neutral-400);
        --color-border-checkbox-active: var(--color-neutral-400);
        --color-border-checkbox-white: var(--color-white);
        --color-border-component-detail-container: var(--color-neutral-200);
        --color-border-ai-profile-card: var(--color-neutral-200);
        --color-border-table: var(--color-neutral-200);
        --color-border-button-group: var(--color-neutral-200);
        --color-border-sidebar-profile-hover: var(--color-neutral-300);
        --color-separator-border: var(--color-neutral-200);
        --color-separator-border-strong: var(--color-neutral-200);
        --color-border-focus-ring: var(--color-accent-500);
        --color-state-success-text: var(--color-lime-800);
        --color-state-success-base: var(--color-lime-200);
        --color-control-indicator-background: var(--color-white);
        --color-control-indicator-background-subtle: var(--color-neutral-100);
        --color-switch-off-chip-start: var(--color-white);
        --color-switch-off-chip-end: var(--color-neutral-100);
        --color-switch-on-chip-start: color-mix(in srgb, oklch(62.3% 0.214 259.815) 63%, oklch(54.6% 0.245 262.881));
        @supports (color: color-mix(in lab, red, red)) {
          --color-switch-on-chip-start: color-mix(in oklab, var(--color-accent-500) 63%, var(--color-accent-600));
        }
        --color-switch-on-chip-end: color-mix(in srgb, oklch(54.6% 0.245 262.881) 16%, oklch(48.8% 0.243 264.376));
        @supports (color: color-mix(in lab, red, red)) {
          --color-switch-on-chip-end: color-mix(in oklab, var(--color-accent-600) 16%, var(--color-accent-700));
        }
        --color-stat-card-icon-background: var(--color-white);
        --color-segmented-control-background: var(--color-neutral-100);
        --color-segmented-control-selected-background: var(--color-white);
        --color-theme-toggle-sidebar-background: var(--color-neutral-200);
        --color-theme-toggle-sidebar-selected-background: var(--color-white);
        --color-ai-chat-composer-add-background: var(--color-neutral-100);
        --color-ai-chat-composer-add-hover-background: var(--color-neutral-200);
        --color-composer-panel-tab-background: var(--color-neutral-200);
        --color-composer-panel-add-background: var(--color-neutral-200);
        --color-composer-panel-add-hover-background: var(--color-neutral-300);
        --color-composer-panel-tile-border: var(--color-neutral-200);
        --color-composer-panel-rail-background: var(--color-neutral-100);
        --color-questionnaire-key-background: var(--color-neutral-100);
        --color-questionnaire-key-hover-background: var(--color-neutral-200);
        --color-agent-progress-ring: var(--color-neutral-700);
        --color-button-ghost-background: var(--color-accent-100);
        --color-button-ghost-hover: var(--color-accent-200);
        --color-button-ghost-active: var(--color-accent-300);
        --color-button-ghost-disabled: var(--color-accent-50);
        --color-button-ghost-foreground: var(--color-accent-700);
        --color-button-ghost-disabled-foreground: var(--color-accent-300);
        --color-dropdown-item-hover-background: var(--color-neutral-100);
        --color-kbd-background: var(--color-neutral-300);
        --color-kbd-subtle-background: var(--color-neutral-200);
        --color-kbd-foreground: var(--color-neutral-500);
        --color-docs-file-chip-background: var(--color-purple-50);
        --color-docs-file-chip-border: var(--color-purple-100);
        --color-docs-file-chip-foreground: var(--color-purple-500);
        --color-docs-command-accent: var(--color-purple-400);
        --color-docs-code-background: var(--color-background-primary-default);
        --color-docs-install-rail: var(--color-border-button-default);
        --color-badge-neutral-background: var(--color-neutral-200);
        --color-team-menu-count-background: var(--color-neutral-200);
        --color-team-menu-count-foreground: var(--color-neutral-500);
        --color-badge-new-background: var(--color-accent-100);
        --color-badge-new-text: var(--color-accent-600);
        --color-tab-count-selected-background: var(--color-accent-100);
        --color-pill-tab-blue-selected-background: var(--color-accent-50);
        --color-pill-tab-blue-hover-background: var(--color-neutral-100);
        --color-notification-information-background: var(--color-blue-100);
        --color-notification-information-foreground: var(--color-blue-600);
        --color-notification-success-background: var(--color-lime-100);
        --color-notification-success-foreground: var(--color-lime-600);
        --color-notification-error-background: var(--color-rose-100);
        --color-notification-error-foreground: var(--color-rose-600);
        --color-notification-center-background: var(--color-white);
        --color-status-lime-background: var(--color-lime-200);
        --color-status-lime-text: var(--color-lime-800);
        --color-status-yellow-background: var(--color-yellow-200);
        --color-status-yellow-text: var(--color-yellow-800);
        --color-status-rose-background: var(--color-rose-200);
        --color-status-rose-text: var(--color-rose-800);
        --color-status-cyan-background: var(--color-cyan-200);
        --color-status-cyan-text: var(--color-cyan-800);
        --color-status-orange-background: var(--color-orange-200);
        --color-status-orange-text: var(--color-orange-800);
        --color-status-blue-background: var(--color-blue-200);
        --color-status-blue-text: var(--color-blue-800);
        --color-status-purple-background: var(--color-purple-100);
        --color-status-purple-text: var(--color-purple-600);
        --color-status-dot-green-halo: var(--color-green-100);
        --color-status-dot-yellow-halo: var(--color-yellow-200);
        --color-status-dot-indigo-halo: var(--color-indigo-100);
        --color-date-range-background: var(--color-accent-100);
        --color-date-range-edge-background: var(--color-accent-300);
        --color-calendar-event-blue-background: var(--color-blue-100);
        --color-calendar-event-blue-title: var(--color-blue-700);
        --color-calendar-event-blue-time: var(--color-blue-700);
        --color-calendar-event-pink-background: var(--color-pink-100);
        --color-calendar-event-pink-title: var(--color-pink-700);
        --color-calendar-event-pink-time: var(--color-pink-700);
        --color-calendar-event-purple-background: var(--color-purple-100);
        --color-calendar-event-purple-title: var(--color-purple-700);
        --color-calendar-event-purple-time: var(--color-purple-700);
        --color-calendar-event-lime-background: var(--color-lime-100);
        --color-calendar-event-lime-title: var(--color-lime-800);
        --color-calendar-event-lime-time: var(--color-lime-700);
        --color-calendar-event-emerald-background: var(--color-emerald-100);
        --color-calendar-event-emerald-title: var(--color-emerald-800);
        --color-calendar-event-emerald-time: var(--color-emerald-700);
        --color-text-error-placeholder: var(--color-red-400);
        --color-chart-track: var(--color-neutral-200);
        --color-chart-cursor: var(--color-neutral-300);
        --color-chart-neutral: var(--color-neutral-300);
        --color-chart-1: var(--color-teal-400);
        --color-chart-1-active: var(--color-teal-500);
        --color-chart-2: var(--color-lime-400);
        --color-chart-2-active: var(--color-lime-500);
        --color-chart-3: var(--color-pink-400);
        --color-chart-3-active: var(--color-pink-500);
        --color-chart-4: var(--color-sky-400);
        --color-chart-4-active: var(--color-sky-500);
        --color-chart-5: var(--color-purple-400);
        --color-chart-5-active: var(--color-purple-500);
        --color-chart-6: var(--color-blue-400);
        --color-chart-6-active: var(--color-blue-500);
        --color-chart-7: var(--color-emerald-400);
        --color-chart-7-active: var(--color-emerald-500);
        --color-chart-8: var(--color-yellow-400);
        --color-chart-8-active: var(--color-yellow-500);
        --color-chart-9: var(--color-indigo-400);
        --color-chart-9-active: var(--color-indigo-500);
        --color-chart-agents-bar: var(--color-purple-300);
        --color-chart-agents-bar-active: var(--color-purple-400);
        --gradient-button-primary-default: linear-gradient(180deg, var(--color-accent-500)    0%, var(--color-accent-600)    100%);
        --gradient-button-primary-hover: linear-gradient(180deg, var(--color-accent-400)    0%, var(--color-accent-500)    100%);
        --gradient-button-primary-active: linear-gradient(180deg, var(--color-accent-600)    0%, var(--color-accent-700)    100%);
        --gradient-button-primary-disabled: linear-gradient(180deg, var(--color-neutral-200) 0%, var(--color-neutral-300) 100%);
        --gradient-button-danger-default: linear-gradient(180deg, var(--color-red-500) 0%, var(--color-red-600) 100%);
        --gradient-button-danger-hover: linear-gradient(180deg, var(--color-red-400) 0%, var(--color-red-500) 100%);
        --gradient-button-danger-active: linear-gradient(180deg, var(--color-red-600) 0%, var(--color-red-700) 100%);
        --gradient-button-danger-disabled: linear-gradient(180deg, var(--color-red-100) 0%, var(--color-red-200) 100%);
      }
      .dsh-llm-wiki.dark {
        --color-foreground-full: var(--color-neutral-700);
        --color-foreground-icon-primary: var(--color-neutral-50);
        --color-foreground-icon-hover: var(--color-white);
        --color-foreground-icon-error: var(--color-red-400);
        --color-foreground-icon-tertiary: var(--color-neutral-600);
        --color-foreground-icon-quaternary: var(--color-neutral-700);
        --color-foreground-icon-disabled: var(--color-neutral-800);
        --color-foreground-disabled: var(--color-neutral-700);
        --color-foreground-disabled-danger: var(--color-red-400);
        --color-input-disabled-foreground: var(--color-neutral-600);
        --color-icon-button-disabled-foreground: var(--color-neutral-500);
        --color-button-primary-disabled-foreground: var(--color-neutral-500);
        --color-text-primary: var(--color-neutral-50);
        --color-text-tertiary: var(--color-neutral-600);
        --color-text-disabled: var(--color-neutral-800);
        --color-text-error-primary: var(--color-red-400);
        --color-text-destructive: color-mix(in srgb, oklch(63.7% 0.237 25.331) 80%, oklch(55.6% 0 none));
        @supports (color: color-mix(in lab, red, red)) {
          --color-text-destructive: color-mix(in srgb, var(--color-red-500) 80%, var(--color-neutral-500));
        }
        --color-input-disabled-text: color-mix(in srgb, oklch(55.6% 0 none) 40%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-input-disabled-text: color-mix(in srgb, var(--color-neutral-500) 40%, transparent);
        }
        --color-background-full: var(--color-neutral-925);
        --color-ticket-detail-surface: var(--color-neutral-925);
        --color-ticket-detail-low-background: color-mix(in srgb, oklch(25.7% 0.09 281.288) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-ticket-detail-low-background: color-mix(in srgb, var(--color-indigo-950) 60%, transparent);
        }
        --color-ticket-detail-low-hover: color-mix(in srgb, oklch(25.7% 0.09 281.288) 80%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-ticket-detail-low-hover: color-mix(in srgb, var(--color-indigo-950) 80%, transparent);
        }
        --color-ticket-detail-medium-hover: color-mix(in srgb, oklch(28.6% 0.066 53.813) 80%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-ticket-detail-medium-hover: color-mix(in srgb, var(--color-yellow-950) 80%, transparent);
        }
        --color-ticket-detail-high-hover: color-mix(in srgb, oklch(26.6% 0.079 36.259) 80%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-ticket-detail-high-hover: color-mix(in srgb, var(--color-orange-950) 80%, transparent);
        }
        --color-ticket-detail-urgent-hover: color-mix(in srgb, oklch(27.1% 0.105 12.094) 80%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-ticket-detail-urgent-hover: color-mix(in srgb, var(--color-rose-950) 80%, transparent);
        }
        --color-ticket-detail-low-text: var(--color-indigo-300);
        --color-ticket-detail-resource-background: color-mix(in srgb, oklch(28.2% 0.091 267.935) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-ticket-detail-resource-background: color-mix(in srgb, var(--color-blue-950) 60%, transparent);
        }
        --color-ticket-detail-resource-text: var(--color-blue-300);
        --color-project-board-empty-panel: color-mix(in srgb, oklch(26.9% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-project-board-empty-panel: color-mix(in srgb, var(--color-neutral-800) 60%, transparent);
        }
        --color-project-board-empty-front: color-mix(in srgb, oklch(26.9% 0 none) 75%, oklch(37.1% 0 none));
        @supports (color: color-mix(in lab, red, red)) {
          --color-project-board-empty-front: color-mix(in srgb, var(--color-neutral-800) 75%, var(--color-neutral-700));
        }
        --color-project-board-empty-middle: var(--color-neutral-700);
        --color-project-board-empty-back: color-mix(in srgb, oklch(43.9% 0 none) 35%, oklch(37.1% 0 none));
        @supports (color: color-mix(in lab, red, red)) {
          --color-project-board-empty-back: color-mix(in srgb, var(--color-neutral-600) 35%, var(--color-neutral-700));
        }
        --color-project-board-empty-detail: var(--color-neutral-500);
        --color-background-primary-default: var(--color-neutral-800);
        --color-background-inner-default: color-mix(in srgb, oklch(26.9% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-background-inner-default: color-mix(in srgb, var(--color-neutral-800) 60%, transparent);
        }
        --color-background-primary-hover: color-mix(in srgb, oklch(37.1% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-background-primary-hover: color-mix(in srgb, var(--color-neutral-700) 60%, transparent);
        }
        --color-background-primary-active: var(--color-neutral-800);
        --color-background-primary-disabled: var(--color-neutral-800);
        --color-input-disabled-background: color-mix(in srgb, oklch(26.9% 0 none) 30%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-input-disabled-background: color-mix(in srgb, var(--color-neutral-800) 30%, transparent);
        }
        --color-switch-off-chip-start: var(--color-background-tertiary-default);
        --color-switch-off-chip-end: var(--color-background-tertiary-default);
        --color-background-secondary-default: var(--color-neutral-900);
        --color-background-secondary-hover: var(--color-neutral-800);
        --color-background-tertiary-default: var(--color-neutral-800);
        --color-background-tertiary-hover: var(--color-neutral-700);
        --color-background-tertiary-error: color-mix(in srgb, oklch(25.8% 0.092 26.042) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-background-tertiary-error: color-mix(in srgb, var(--color-red-950) 60%, transparent);
        }
        --color-background-quaternary-default: var(--color-neutral-700);
        --color-background-quaternary-hover: var(--color-neutral-600);
        --color-background-recent-hire-role: color-mix(in srgb, oklch(20.5% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-background-recent-hire-role: color-mix(in srgb, var(--color-neutral-900) 60%, transparent);
        }
        --color-avatar-neutral-background: var(--color-background-primary-default);
        --color-file-upload-icon-background: var(--color-neutral-600);
        --color-file-upload-icon-foreground: var(--color-neutral-400);
        --color-file-upload-icon-foreground-hover: var(--color-neutral-300);
        --color-stat-card-icon-background: var(--color-neutral-800);
        --color-segmented-control-background: var(--color-neutral-925);
        --color-segmented-control-selected-background: var(--color-neutral-800);
        --color-theme-toggle-sidebar-background: var(--color-neutral-800);
        --color-theme-toggle-sidebar-selected-background: var(--color-neutral-700);
        --color-ai-chat-composer-add-background: var(--color-neutral-700);
        --color-ai-chat-composer-add-hover-background: var(--color-neutral-600);
        --color-composer-panel-tab-background: color-mix(in srgb, oklch(37.1% 0 none) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-composer-panel-tab-background: color-mix(in srgb, var(--color-neutral-700) 50%, transparent);
        }
        --color-composer-panel-add-background: var(--color-neutral-700);
        --color-composer-panel-add-hover-background: var(--color-neutral-600);
        --color-composer-panel-tile-border: color-mix(in srgb, #fff 14%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-composer-panel-tile-border: color-mix(in srgb, var(--color-white) 14%, transparent);
        }
        --color-composer-panel-rail-background: color-mix(in srgb, oklch(20.5% 0 none) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-composer-panel-rail-background: color-mix(in srgb, var(--color-neutral-900) 50%, transparent);
        }
        --color-questionnaire-key-background: var(--color-neutral-700);
        --color-questionnaire-key-hover-background: var(--color-neutral-600);
        --color-agent-progress-ring: color-mix(in srgb, #fff 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-agent-progress-ring: color-mix(in srgb, var(--color-white) 50%, transparent);
        }
        --color-button-ghost-background: var(--color-accent-900);
        --color-button-ghost-hover: var(--color-accent-800);
        --color-button-ghost-active: var(--color-accent-700);
        --color-button-ghost-disabled: var(--color-neutral-800);
        --color-button-ghost-foreground: var(--color-accent-300);
        --color-button-ghost-disabled-foreground: var(--color-neutral-600);
        --color-dropdown-item-hover-background: color-mix(in srgb, oklch(37.1% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-dropdown-item-hover-background: color-mix(in srgb, var(--color-neutral-700) 60%, transparent);
        }
        --color-kbd-background: var(--color-neutral-700);
        --color-kbd-subtle-background: var(--color-neutral-700);
        --color-kbd-foreground: var(--color-neutral-400);
        --color-docs-file-chip-background: color-mix(in srgb, oklch(29.1% 0.149 302.717) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-docs-file-chip-background: color-mix(in srgb, var(--color-purple-950) 50%, transparent);
        }
        --color-docs-file-chip-border: var(--color-purple-800);
        --color-docs-file-chip-foreground: var(--color-purple-400);
        --color-docs-code-background: var(--color-background-full);
        --color-docs-install-rail: color-mix(in srgb, oklch(26.9% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-docs-install-rail: color-mix(in srgb, var(--color-neutral-800) 60%, transparent);
        }
        --shadow-2xs: 0 1px rgb(0 0 0 / 0.16);
        --shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.18);
        --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.12), 0 1px 3px 0 rgb(0 0 0 / 0.16);
        --shadow-md: 0 2px 4px -1px rgb(0 0 0 / 0.12), 0 4px 6px -1px rgb(0 0 0 / 0.18);
        --shadow-lg: 0 4px 6px -2px rgb(0 0 0 / 0.10), 0 10px 15px -3px rgb(0 0 0 / 0.18);
        --shadow-xl: 0 10px 10px -5px rgb(0 0 0 / 0.08), 0 20px 25px -5px rgb(0 0 0 / 0.20);
        --shadow-card: 0 1px 1px 0 rgb(0 0 0 / 0.14);
        --shadow-dropdown: 0 1px 1px 0 rgb(0 0 0 / 0.14),
          0 4px 4px 0 rgb(0 0 0 / 0.10);
        --shadow-sidebar: 0 1px 0 0 rgb(0 0 0 / 0.10),
          0 1px 12px 0 rgb(0 0 0 / 0.16),
          0 0 1px 0 rgb(0 0 0 / 0.42);
        --shadow-waitlist: 0 0 6px 0 rgb(0 0 0 / 0.12),
          0 0 64px 0 rgb(0 0 0 / 0.22),
          0 0 1px 0 rgb(0 0 0 / 0.42),
          0 1px 12px 0 rgb(0 0 0 / 0.14),
          0 1px 0 0 rgb(0 0 0 / 0.08);
        --color-badge-neutral-background: var(--color-neutral-800);
        --color-team-menu-count-background: var(--color-neutral-700);
        --color-team-menu-count-foreground: var(--color-neutral-400);
        --color-badge-new-background: var(--color-accent-950);
        --color-badge-new-text: var(--color-accent-400);
        --color-tab-count-selected-background: color-mix(in srgb, oklch(42.4% 0.199 265.638) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-tab-count-selected-background: color-mix(in srgb, var(--color-accent-800) 60%, transparent);
        }
        --color-notification-information-background: color-mix(in srgb, oklch(42.4% 0.199 265.638) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-notification-information-background: color-mix(in srgb, var(--color-blue-800) 50%, transparent);
        }
        --color-notification-information-foreground: var(--color-blue-300);
        --color-notification-success-background: color-mix(in srgb, oklch(45.3% 0.124 130.933) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-notification-success-background: color-mix(in srgb, var(--color-lime-800) 50%, transparent);
        }
        --color-notification-success-foreground: var(--color-lime-300);
        --color-notification-error-background: color-mix(in srgb, oklch(45.5% 0.188 13.697) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-notification-error-background: color-mix(in srgb, var(--color-rose-800) 50%, transparent);
        }
        --color-notification-error-foreground: var(--color-rose-300);
        --color-notification-center-background: var(--color-neutral-900);
        --color-border-button-default: var(--color-neutral-700);
        --color-border-button-hover: var(--color-neutral-500);
        --color-border-button-active: var(--color-neutral-600);
        --color-border-button-white: var(--color-zinc-800);
        --color-border-error-default: var(--color-red-400);
        --color-border-checkbox-default: var(--color-neutral-700);
        --color-border-checkbox-hover: var(--color-neutral-500);
        --color-border-checkbox-active: var(--color-neutral-500);
        --color-border-component-detail-container: var(--color-neutral-800);
        --color-border-ai-profile-card: var(--color-neutral-800);
        --color-border-table: var(--color-neutral-800);
        --color-border-button-group: color-mix(in srgb, oklch(43.9% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-border-button-group: color-mix(in srgb, var(--color-neutral-600) 60%, transparent);
        }
        --color-border-sidebar-profile-hover: var(--color-neutral-600);
        --color-separator-border: var(--color-neutral-800);
        --color-separator-border-strong: color-mix(in srgb, oklch(37.1% 0 none) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-separator-border-strong: color-mix(in srgb, var(--color-neutral-700) 60%, transparent);
        }
        --color-status-lime-background: color-mix(in srgb, oklch(27.4% 0.072 132.109) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-lime-background: color-mix(in srgb, var(--color-lime-950) 60%, transparent);
        }
        --color-status-lime-text: var(--color-lime-500);
        --color-status-yellow-background: color-mix(in srgb, oklch(28.6% 0.066 53.813) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-yellow-background: color-mix(in srgb, var(--color-yellow-950) 60%, transparent);
        }
        --color-status-yellow-text: var(--color-yellow-500);
        --color-status-rose-background: color-mix(in srgb, oklch(27.1% 0.105 12.094) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-rose-background: color-mix(in srgb, var(--color-rose-950) 60%, transparent);
        }
        --color-status-rose-text: var(--color-rose-500);
        --color-status-cyan-background: color-mix(in srgb, oklch(30.2% 0.056 229.695) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-cyan-background: color-mix(in srgb, var(--color-cyan-950) 60%, transparent);
        }
        --color-status-cyan-text: var(--color-cyan-400);
        --color-status-orange-background: color-mix(in srgb, oklch(26.6% 0.079 36.259) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-orange-background: color-mix(in srgb, var(--color-orange-950) 60%, transparent);
        }
        --color-status-orange-text: var(--color-orange-500);
        --color-status-blue-background: color-mix(in srgb, oklch(28.2% 0.091 267.935) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-blue-background: color-mix(in srgb, var(--color-blue-950) 60%, transparent);
        }
        --color-status-blue-text: var(--color-blue-300);
        --color-status-purple-background: color-mix(in srgb, oklch(38.1% 0.176 304.987) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-purple-background: color-mix(in srgb, var(--color-purple-900) 50%, transparent);
        }
        --color-status-purple-text: var(--color-purple-300);
        --color-status-dot-green-halo: color-mix(in srgb, oklch(44.8% 0.119 151.328) 40%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-dot-green-halo: color-mix(in srgb, var(--color-green-800) 40%, transparent);
        }
        --color-status-dot-yellow-halo: color-mix(in srgb, oklch(47.6% 0.114 61.907) 40%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-dot-yellow-halo: color-mix(in srgb, var(--color-yellow-800) 40%, transparent);
        }
        --color-status-dot-indigo-halo: color-mix(in srgb, oklch(39.8% 0.195 277.366) 40%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-status-dot-indigo-halo: color-mix(in srgb, var(--color-indigo-800) 40%, transparent);
        }
        --color-date-range-background: var(--color-accent-950);
        --color-date-range-edge-background: var(--color-accent-800);
        --color-pill-tab-blue-selected-background: color-mix(in srgb, oklch(28.2% 0.091 267.935) 60%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-pill-tab-blue-selected-background: color-mix(in srgb, var(--color-accent-950) 60%, transparent);
        }
        --color-pill-tab-blue-hover-background: var(--color-neutral-800);
        --color-calendar-event-blue-background: var(--color-blue-950);
        --color-calendar-event-blue-title: var(--color-blue-300);
        --color-calendar-event-blue-time: var(--color-blue-300);
        --color-calendar-event-pink-background: var(--color-pink-950);
        --color-calendar-event-pink-title: var(--color-pink-300);
        --color-calendar-event-pink-time: var(--color-pink-300);
        --color-calendar-event-purple-background: var(--color-purple-950);
        --color-calendar-event-purple-title: var(--color-purple-300);
        --color-calendar-event-purple-time: var(--color-purple-300);
        --color-calendar-event-lime-background: var(--color-lime-950);
        --color-calendar-event-lime-title: var(--color-lime-300);
        --color-calendar-event-lime-time: var(--color-lime-300);
        --color-calendar-event-emerald-background: var(--color-emerald-950);
        --color-calendar-event-emerald-title: var(--color-emerald-300);
        --color-calendar-event-emerald-time: var(--color-emerald-300);
        --gradient-button-primary-disabled: linear-gradient(
          180deg,
          var(--color-neutral-700) 0%,
          var(--color-neutral-800) 100%
        );
        --gradient-button-danger-disabled: linear-gradient(
          180deg,
          var(--color-red-900) 0%,
          var(--color-red-950) 100%
        );
        --color-chart-track: var(--color-neutral-800);
        --color-chart-cursor: var(--color-neutral-700);
        --color-chart-neutral: var(--color-neutral-800);
        --color-chart-agents-bar: var(--color-purple-500);
        --color-chart-agents-bar-active: var(--color-purple-600);
      }
      .dsh-llm-wiki.dark[data-accent] {
        --color-badge-new-background: color-mix(in srgb, oklch(28.2% 0.091 267.935) 50%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          --color-badge-new-background: color-mix(in srgb, var(--color-accent-950) 50%, transparent);
        }
      }
      .dsh-llm-wiki {
        --color-accent-50: #fcf3f1;
        --color-accent-100: #f8e4df;
        --color-accent-200: #f2cbc2;
        --color-accent-300: #e8a798;
        --color-accent-400: #e18876;
        --color-accent-500: #d8705f;
        --color-accent-600: #c15847;
        --color-accent-700: #a14536;
        --color-accent-800: #853b2f;
        --color-accent-900: #6e332a;
        --color-accent-950: #3c1813;
        --color-status-orange-background: #f8e8e2;
        --color-status-orange-text: #9b4435;
        --color-status-yellow-background: #f5ecdc;
        --color-status-yellow-text: #875b1c;
        --color-status-lime-background: #e4f0e9;
        --color-status-lime-text: #2a684c;
        --color-status-blue-background: #e6ecf5;
        --color-status-blue-text: #36537d;
        --color-status-purple-background: #ede9f2;
        --color-status-purple-text: #5a4a78;
        --color-status-cyan-background: #e5efef;
        --color-status-cyan-text: #2f6262;
        --color-status-dot-yellow-halo: #f5e7cf;
        --color-status-dot-indigo-halo: #e1e8f3;
        --color-status-dot-green-halo: #dff0e7;
        --font-sans: "Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ui-sans-serif, system-ui, sans-serif;
        --font-mono: "JetBrains Mono", "SFMono-Regular", Menlo, Monaco, Consolas, ui-monospace, monospace;
      }
      .dsh-llm-wiki.dark {
        --color-status-orange-background: rgb(216 112 95 / 0.18);
        --color-status-orange-text: #f0a495;
        --color-status-yellow-background: rgb(199 131 54 / 0.18);
        --color-status-yellow-text: #e4b678;
        --color-status-lime-background: rgb(61 139 104 / 0.2);
        --color-status-lime-text: #7bc5a3;
        --color-status-blue-background: rgb(91 115 153 / 0.22);
        --color-status-blue-text: #9eb8dd;
        --color-status-purple-background: rgb(138 122 168 / 0.2);
        --color-status-purple-text: #c1b4db;
        --color-status-cyan-background: rgb(108 140 132 / 0.2);
        --color-status-cyan-text: #9ac0b7;
      }
      .dsh-llm-wiki, .dsh-llm-wiki *, .dsh-llm-wiki *::before, .dsh-llm-wiki *::after {
        box-sizing: border-box;
      }
      .dsh-llm-wiki button, .dsh-llm-wiki input, .dsh-llm-wiki select, .dsh-llm-wiki textarea {
        font-family: inherit;
      }
      :where(.dsh-llm-wiki) :where(.dsh-llm-wiki button) {
        border-width: 0;
        border-style: solid;
        border-color: transparent;
        background-color: transparent;
      }
      .dsh-llm-wiki input[type="search"]::-webkit-search-cancel-button {
        -webkit-appearance: none;
      }
      @keyframes animate-number-fade {
        from {
          opacity: 0.35;
        }
        to {
          opacity: 1;
        }
      }
      :where(.dsh-llm-wiki) .animate-number-fade {
        animation: animate-number-fade 220ms ease-out;
      }
      @property --tw-rotate-x {
        syntax: "*";
        inherits: false;
      }
      @property --tw-rotate-y {
        syntax: "*";
        inherits: false;
      }
      @property --tw-rotate-z {
        syntax: "*";
        inherits: false;
      }
      @property --tw-skew-x {
        syntax: "*";
        inherits: false;
      }
      @property --tw-skew-y {
        syntax: "*";
        inherits: false;
      }
      @property --tw-border-style {
        syntax: "*";
        inherits: false;
        initial-value: solid;
      }
      @property --tw-gradient-position {
        syntax: "*";
        inherits: false;
      }
      @property --tw-gradient-from {
        syntax: "<color>";
        inherits: false;
        initial-value: #0000;
      }
      @property --tw-gradient-via {
        syntax: "<color>";
        inherits: false;
        initial-value: #0000;
      }
      @property --tw-gradient-to {
        syntax: "<color>";
        inherits: false;
        initial-value: #0000;
      }
      @property --tw-gradient-stops {
        syntax: "*";
        inherits: false;
      }
      @property --tw-gradient-via-stops {
        syntax: "*";
        inherits: false;
      }
      @property --tw-gradient-from-position {
        syntax: "<length-percentage>";
        inherits: false;
        initial-value: 0%;
      }
      @property --tw-gradient-via-position {
        syntax: "<length-percentage>";
        inherits: false;
        initial-value: 50%;
      }
      @property --tw-gradient-to-position {
        syntax: "<length-percentage>";
        inherits: false;
        initial-value: 100%;
      }
      @property --tw-font-weight {
        syntax: "*";
        inherits: false;
      }
      @property --tw-tracking {
        syntax: "*";
        inherits: false;
      }
      @property --tw-shadow {
        syntax: "*";
        inherits: false;
        initial-value: 0 0 #0000;
      }
      @property --tw-shadow-color {
        syntax: "*";
        inherits: false;
      }
      @property --tw-shadow-alpha {
        syntax: "<percentage>";
        inherits: false;
        initial-value: 100%;
      }
      @property --tw-inset-shadow {
        syntax: "*";
        inherits: false;
        initial-value: 0 0 #0000;
      }
      @property --tw-inset-shadow-color {
        syntax: "*";
        inherits: false;
      }
      @property --tw-inset-shadow-alpha {
        syntax: "<percentage>";
        inherits: false;
        initial-value: 100%;
      }
      @property --tw-ring-color {
        syntax: "*";
        inherits: false;
      }
      @property --tw-ring-shadow {
        syntax: "*";
        inherits: false;
        initial-value: 0 0 #0000;
      }
      @property --tw-inset-ring-color {
        syntax: "*";
        inherits: false;
      }
      @property --tw-inset-ring-shadow {
        syntax: "*";
        inherits: false;
        initial-value: 0 0 #0000;
      }
      @property --tw-ring-inset {
        syntax: "*";
        inherits: false;
      }
      @property --tw-ring-offset-width {
        syntax: "<length>";
        inherits: false;
        initial-value: 0px;
      }
      @property --tw-ring-offset-color {
        syntax: "*";
        inherits: false;
        initial-value: #fff;
      }
      @property --tw-ring-offset-shadow {
        syntax: "*";
        inherits: false;
        initial-value: 0 0 #0000;
      }
      @property --tw-blur {
        syntax: "*";
        inherits: false;
      }
      @property --tw-brightness {
        syntax: "*";
        inherits: false;
      }
      @property --tw-contrast {
        syntax: "*";
        inherits: false;
      }
      @property --tw-grayscale {
        syntax: "*";
        inherits: false;
      }
      @property --tw-hue-rotate {
        syntax: "*";
        inherits: false;
      }
      @property --tw-invert {
        syntax: "*";
        inherits: false;
      }
      @property --tw-opacity {
        syntax: "*";
        inherits: false;
      }
      @property --tw-saturate {
        syntax: "*";
        inherits: false;
      }
      @property --tw-sepia {
        syntax: "*";
        inherits: false;
      }
      @property --tw-drop-shadow {
        syntax: "*";
        inherits: false;
      }
      @property --tw-drop-shadow-color {
        syntax: "*";
        inherits: false;
      }
      @property --tw-drop-shadow-alpha {
        syntax: "<percentage>";
        inherits: false;
        initial-value: 100%;
      }
      @property --tw-drop-shadow-size {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-blur {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-brightness {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-contrast {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-grayscale {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-hue-rotate {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-invert {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-opacity {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-saturate {
        syntax: "*";
        inherits: false;
      }
      @property --tw-backdrop-sepia {
        syntax: "*";
        inherits: false;
      }
      @property --tw-duration {
        syntax: "*";
        inherits: false;
      }
      @property --tw-ease {
        syntax: "*";
        inherits: false;
      }
      @layer properties {
        @supports ((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {
          :where(.dsh-llm-wiki) *,:where(.dsh-llm-wiki)  ::before,:where(.dsh-llm-wiki)  ::after,:where(.dsh-llm-wiki)  ::backdrop {
            --tw-rotate-x: initial;
            --tw-rotate-y: initial;
            --tw-rotate-z: initial;
            --tw-skew-x: initial;
            --tw-skew-y: initial;
            --tw-border-style: solid;
            --tw-gradient-position: initial;
            --tw-gradient-from: #0000;
            --tw-gradient-via: #0000;
            --tw-gradient-to: #0000;
            --tw-gradient-stops: initial;
            --tw-gradient-via-stops: initial;
            --tw-gradient-from-position: 0%;
            --tw-gradient-via-position: 50%;
            --tw-gradient-to-position: 100%;
            --tw-font-weight: initial;
            --tw-tracking: initial;
            --tw-shadow: 0 0 #0000;
            --tw-shadow-color: initial;
            --tw-shadow-alpha: 100%;
            --tw-inset-shadow: 0 0 #0000;
            --tw-inset-shadow-color: initial;
            --tw-inset-shadow-alpha: 100%;
            --tw-ring-color: initial;
            --tw-ring-shadow: 0 0 #0000;
            --tw-inset-ring-color: initial;
            --tw-inset-ring-shadow: 0 0 #0000;
            --tw-ring-inset: initial;
            --tw-ring-offset-width: 0px;
            --tw-ring-offset-color: #fff;
            --tw-ring-offset-shadow: 0 0 #0000;
            --tw-blur: initial;
            --tw-brightness: initial;
            --tw-contrast: initial;
            --tw-grayscale: initial;
            --tw-hue-rotate: initial;
            --tw-invert: initial;
            --tw-opacity: initial;
            --tw-saturate: initial;
            --tw-sepia: initial;
            --tw-drop-shadow: initial;
            --tw-drop-shadow-color: initial;
            --tw-drop-shadow-alpha: 100%;
            --tw-drop-shadow-size: initial;
            --tw-backdrop-blur: initial;
            --tw-backdrop-brightness: initial;
            --tw-backdrop-contrast: initial;
            --tw-backdrop-grayscale: initial;
            --tw-backdrop-hue-rotate: initial;
            --tw-backdrop-invert: initial;
            --tw-backdrop-opacity: initial;
            --tw-backdrop-saturate: initial;
            --tw-backdrop-sepia: initial;
            --tw-duration: initial;
            --tw-ease: initial;
          }
        }
      }

      /*
       * 统一视觉体系（BoardUI 基础款 × Ronas IT 柔雾画布 × Sociafy 色彩图表 × Corca 暗色锚点 × Flo 看板）：
       * - 三阶表面层级（柔雾画布 → 嵌入式底槽 → 浮起纯白纸卡），彻底告别白底套白底；
       * - 暖珊瑚陶土橙 (#E07B6C) 作为主品牌色；
       * - 支持 DSH 明暗模式自动同步（.dsh-llm-wiki / .dsh-llm-wiki.dark）。
       */

      .dsh-llm-wiki {
        position: relative;

        /* ========================================================================
         * 明确统一的色彩体系（60-30-10 暖石建筑风 · Warm Stone & Terracotta）
         * - 60% 主导中性底色：暖雪灰画布 + 暖石凹槽（统一暖色温 Hue ~32°，零冷暖冲突）
         * - 30% 纸面与文字层次：纯白浮卡 + 暖炭黑主字 + 暖灰次字 + 暖调轻阴影
         * - 10% 唯一品牌主色：暖陶土珊瑚 (#D8705F)，仅用于主按钮、激活锚点、第一数据序
         * - <5% 克制语义色：仅用于三态状态点（琥珀/雾蓝/鼠尾草绿）与服务在线状态
         * ======================================================================== */
        --atlas-canvas: #f6f5f2;
        --atlas-well: #eeede9;
        --atlas-card: #ffffff;
        --atlas-paper-bg: #faf9f7;
        --atlas-ink: #1f1d1b;
        --atlas-muted: #706b65;
        --atlas-accent: #d8705f;
        --atlas-accent-strong: #b85343;
        --atlas-border: rgb(38 32 26 / 0.08);
        --atlas-border-strong: rgb(38 32 26 / 0.15);
        --atlas-track: rgb(38 32 26 / 0.08);
        --atlas-shadow-card: 0 1px 2px rgb(38 30 24 / 0.045), 0 4px 12px rgb(38 30 24 / 0.03);
        --atlas-shadow-elevated: 0 2px 6px rgb(38 30 24 / 0.06), 0 10px 24px rgb(38 30 24 / 0.07);

        /* 克制统一的数据可视化色阶（暖陶土 → 暖炭黑 → 暖砂赭 → 矿石青灰 → 暖灰褐 → 雾板岩蓝） */
        --atlas-chart-1: #d8705f;
        --atlas-chart-2: #4a4641;
        --atlas-chart-3: #c29563;
        --atlas-chart-4: #6c8c84;
        --atlas-chart-5: #9e968e;
        --atlas-chart-6: #7c8b9e;

        /* 苹果级统一动效语言 Token（全站唯一节奏与曲线源） */
        --motion-instant: 90ms;
        --motion-fast: 160ms;
        --motion-normal: 240ms;
        --motion-slow: 340ms;
        --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
        --ease-in: cubic-bezier(0.4, 0, 1, 1);
        --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);

        /* 语义状态色（严格专色专用，绝不装饰化滥用） */
        --atlas-line: var(--atlas-border);
        --atlas-surface: var(--atlas-card);
        --atlas-tint: color-mix(in srgb, var(--atlas-accent) 10%, transparent);
        --atlas-tint-2: color-mix(in srgb, var(--atlas-accent) 17%, transparent);
        --atlas-ok: #3d8b68;
        --atlas-warn: #c78336;
        --atlas-info: #5b7399;
        --atlas-ok-tint: color-mix(in srgb, var(--atlas-ok) 12%, transparent);
        --atlas-warn-tint: color-mix(in srgb, var(--atlas-warn) 13%, transparent);

        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        background: var(--atlas-canvas);
        color: var(--atlas-ink);
        font-family: var(--font-sans);
        font-size: 13px;
        line-height: 1.6;
        -webkit-font-smoothing: antialiased;
      }

      .dsh-llm-wiki.dark {
        --atlas-canvas: #121110;
        --atlas-well: #1a1917;
        --atlas-card: #21201d;
        --atlas-paper-bg: #1c1b18;
        --atlas-ink: #f4f2ee;
        --atlas-muted: #9e9890;
        --atlas-accent: #e48979;
        --atlas-accent-strong: #f0a799;
        --atlas-border: rgb(244 240 232 / 0.08);
        --atlas-border-strong: rgb(244 240 232 / 0.15);
        --atlas-track: rgb(244 240 232 / 0.1);
        --atlas-shadow-card: 0 1px 2px rgb(0 0 0 / 0.28), 0 4px 12px rgb(0 0 0 / 0.2);
        --atlas-shadow-elevated: 0 4px 10px rgb(0 0 0 / 0.35), 0 12px 28px rgb(0 0 0 / 0.3);

        --atlas-chart-1: #e48979;
        --atlas-chart-2: #bdb6ac;
        --atlas-chart-3: #d4a876;
        --atlas-chart-4: #7fa39a;
        --atlas-chart-5: #8a837b;
        --atlas-chart-6: #8fa1b8;

        --atlas-ok: #66b58f;
        --atlas-warn: #dca058;
        --atlas-info: #8aa4cc;
      }

      /* ---------- header ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__header {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding: 10px 20px;
        background: var(--atlas-card);
        border-bottom: 1px solid var(--atlas-border);
        box-shadow: 0 1px 3px rgb(16 24 40 / 0.03);
        z-index: 5;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tabs {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border-radius: 11px;
        background: var(--atlas-well);
        min-width: 0;
        overflow-x: auto;
        scrollbar-width: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tabs::-webkit-scrollbar {
        display: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab-thumb {
        position: absolute;
        top: 3px;
        bottom: 3px;
        left: 0;
        border-radius: 8px;
        background: var(--atlas-card);
        box-shadow: 0 1px 2px rgb(16 24 40 / 0.08), 0 1px 1px rgb(16 24 40 / 0.04);
        transition: transform var(--motion-normal) var(--ease-spring), width var(--motion-normal) var(--ease-spring);
        pointer-events: none;
        z-index: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab {
        position: relative;
        z-index: 1;
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--atlas-muted);
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        white-space: nowrap;
        padding: 5px 12px;
        cursor: pointer;
        transition: color var(--motion-fast) var(--ease-out), transform var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab:hover {
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab:active {
        transform: scale(0.975);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab.is-active {
        color: var(--atlas-ink);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab.is-active svg {
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tab:focus-visible {
        outline: 2px solid var(--atlas-accent);
        outline-offset: 1px;
      }

      :where(.dsh-llm-wiki) .atlas-header-search {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
      }

      :where(.dsh-llm-wiki) .atlas-header-search__icon {
        position: absolute;
        left: 10px;
        color: var(--atlas-muted);
        pointer-events: none;
      }

      :where(.dsh-llm-wiki) .atlas-header-search__input {
        width: 100%;
        height: 32px;
        padding: 0 42px 0 30px;
        border: 1px solid var(--atlas-border);
        border-radius: 999px;
        background: var(--atlas-well);
        color: var(--atlas-ink);
        font-size: 12px;
        transition:
          border-color var(--motion-fast) var(--ease-out),
          background-color var(--motion-fast) var(--ease-out),
          box-shadow var(--motion-fast) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-header-search__input::placeholder {
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-header-search__input:focus {
        outline: none;
        background: var(--atlas-card);
        border-color: var(--atlas-accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--atlas-accent) 16%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-header-search__kbd,:where(.dsh-llm-wiki)
      .atlas-header-search__clear {
        position: absolute;
        right: 8px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      :where(.dsh-llm-wiki) .atlas-header-search__kbd {
        pointer-events: none;
        opacity: 0.72;
      }

      :where(.dsh-llm-wiki) .atlas-header-search__clear {
        appearance: none;
        width: 20px;
        height: 20px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--atlas-muted);
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out), color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-header-search__clear:hover {
        background: var(--atlas-border);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-spin-btn.is-spinning svg {
        animation: atlas-spin 720ms linear infinite;
      }

      @keyframes atlas-spin {
        to {
          transform: rotate(360deg);
        }
      }

      :where(.dsh-llm-wiki) .atlas-theme-btn svg {
        transition: transform var(--motion-normal) var(--ease-spring);
      }

      :where(.dsh-llm-wiki) .atlas-theme-btn:active svg {
        transform: rotate(-28deg) scale(0.88);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__actions {
        flex: none;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      /* 进度环 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ring {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 9px 3px 6px;
        border-radius: 999px;
        background: var(--atlas-well);
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ring-track {
        stroke: var(--atlas-track);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ring-fill {
        stroke: var(--atlas-accent);
        stroke-linecap: round;
        transition: stroke-dashoffset 240ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ring-text {
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ring-total {
        font-weight: 400;
        color: var(--atlas-muted);
      }

      /* 图标按钮 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__icon-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: 1px solid var(--atlas-border);
        border-radius: 8px;
        background: var(--atlas-card);
        color: var(--atlas-muted);
        cursor: pointer;
        transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__icon-button:hover:not(:disabled) {
        background: var(--atlas-well);
        color: var(--atlas-ink);
        border-color: var(--atlas-border-strong);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__icon-button[aria-pressed='true'] {
        background: var(--atlas-tint);
        border-color: var(--atlas-accent);
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__icon-button:disabled {
        opacity: 0.4;
        cursor: default;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__icon-button:focus-visible {
        outline: 2px solid var(--atlas-accent);
        outline-offset: 1px;
      }

      /* ---------- body（双 Tab 保活视口） ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__viewport {
        position: relative;
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__body {
        flex: 1 1 auto;
        min-height: 0;
        height: 100%;
        overflow: auto;
        padding: 14px 16px 16px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__body.is-home {
        padding: 18px 22px 36px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__body.is-hidden {
        display: none;
      }

      /* ---------- 三栏（知识库视图） ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__panes {
        display: grid;
        gap: 0;
        height: 100%;
        min-height: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__panes > .dsh-llm-wiki__rail {
        padding: 10px 8px 14px;
        border-radius: 16px;
        background: var(--atlas-well);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__panes > .dsh-llm-wiki__column {
        padding: 0 10px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__panes > .dsh-llm-wiki__column.is-detail {
        padding: 0 0 0 10px;
      }

      /* 分隔条 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__divider {
        display: flex;
        align-items: stretch;
        justify-content: center;
        width: 5px;
        cursor: col-resize;
        touch-action: none;
        outline: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__divider > span {
        width: 1px;
        background: var(--dsw-alias-border-l1);
        transition: width 120ms ease, background-color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__divider:hover > span,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__divider.is-dragging > span,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__divider:focus-visible > span {
        width: 2px;
        background: var(--dsw-alias-brand-primary);
      }

      /* 折叠后窄条里的展开按钮 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__pane-handle {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 100%;
        padding: 0;
        border: 0;
        border-radius: 0 6px 6px 0;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
        transition: background-color 120ms ease, color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__pane-handle:hover {
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__pane-handle:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__column {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
        min-height: 0;
        overflow: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__column.is-detail {
        gap: 0;
      }

      /* ---------- 分类 / 模块列表 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-height: 0;
        overflow: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 0 6px;
        width: 100%;
        padding: 7px 8px 7px 6px;
        border: 0;
        border-left: 2px solid transparent;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        text-align: left;
        cursor: pointer;
        transition: background-color 120ms ease, color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item:hover {
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item.is-active {
        background: var(--atlas-tint);
        border-left-color: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-label-primary);
        font-weight: 600;
      }

      /* 分类色点：与地图图例同源 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__dot-cat {
        flex: none;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--cat, var(--dsw-alias-label-secondary));
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item > .dsh-llm-wiki__rail-bar {
        grid-column: 1 / -1;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-bar {
        grid-column: 1 / -1;
        height: 2px;
        margin-top: 5px;
        border-radius: 1px;
        background: var(--dsw-alias-border-l1);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-bar i {
        display: block;
        height: 100%;
        border-radius: 1px;
        background: var(--atlas-ok);
        transition: width 240ms ease;
      }

      /* ---------- 工具条 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__toolbar {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__search {
        flex: 1 1 auto;
        min-width: 0;
        font: inherit;
        font-size: 12px;
        padding: 6px 10px;
        border: 1px solid var(--atlas-line);
        border-radius: 6px;
        background: var(--atlas-surface);
        color: var(--dsw-alias-label-primary);
        transition: border-color 120ms ease, background-color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__search::placeholder {
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__search:focus-visible {
        outline: none;
        border-color: var(--dsw-alias-brand-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__segmented {
        display: inline-flex;
        flex: none;
        gap: 2px;
        padding: 2px;
        border: 1px solid var(--atlas-line);
        border-radius: 7px;
        background: var(--atlas-surface);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__segmented button {
        appearance: none;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        padding: 3px 9px;
        cursor: pointer;
        transition: background-color 120ms ease, color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__segmented button:hover {
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__segmented button.is-active {
        background: var(--atlas-tint);
        color: var(--dsw-alias-brand-primary);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__segmented button:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }

      /* 进度筛选：无边框，靠字重与颜色区分选中 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filters {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        flex: none;
        font-size: 11px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter {
        appearance: none;
        border: 0;
        border-bottom: 2px solid transparent;
        padding: 1px 0 2px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
        transition: color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter:hover {
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter.is-active {
        color: var(--dsw-alias-brand-primary);
        font-weight: 600;
        border-bottom-color: currentColor;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter[data-filter='mastered'].is-active {
        color: var(--atlas-ok);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter[data-filter='reviewing'].is-active {
        color: var(--atlas-warn);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: 2px;
        border-radius: 3px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__filter-count {
        margin-left: 4px;
        font-variant-numeric: tabular-nums;
        opacity: 0.6;
      }

      /* ---------- 卡片列表（知识库中栏） ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__cards {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        width: 100%;
        padding: 10px 12px;
        border: 1px solid var(--atlas-border);
        border-radius: 12px;
        background: var(--atlas-card);
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        box-shadow: 0 1px 2px rgb(16 24 40 / 0.03);
        transition: background-color 140ms ease, border-color 140ms ease, box-shadow 140ms ease, transform 140ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-item:hover {
        border-color: var(--atlas-border-strong);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-item.is-selected {
        background: var(--atlas-card);
        border-color: var(--atlas-accent);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--atlas-accent) 16%, transparent), var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-item:focus-visible {
        outline: 2px solid var(--atlas-accent);
        outline-offset: 1px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-text {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
        flex: 1 1 auto;
      }

      :where(.dsh-llm-wiki) .atlas-vault-card__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-title {
        font-size: 13px;
        font-weight: 500;
        color: var(--atlas-ink);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-item.is-selected .dsh-llm-wiki__card-title {
        font-weight: 600;
        color: var(--atlas-accent-strong);
      }

      :where(.dsh-llm-wiki) .atlas-vault-card__excerpt {
        font-size: 11.5px;
        line-height: 1.5;
        color: var(--atlas-muted);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-sub {
        font-size: 11px;
        color: var(--atlas-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* 状态点：只有 6px 的实心圆，不写文字 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__status-dot {
        flex: none;
        width: 6px;
        height: 6px;
        border-radius: 50%;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__status-dot.is-reviewing {
        background: var(--dsw-alias-state-warn-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__status-dot.is-mastered {
        background: var(--dsw-alias-state-success-primary);
      }

      /* ---------- 分页 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__pager {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: none;
        padding-top: 4px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ghost {
        appearance: none;
        border: 0;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        padding: 3px 7px;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 120ms ease, color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ghost:hover:not(:disabled) {
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ghost:disabled {
        opacity: 0.35;
        cursor: default;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ghost:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: 1px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__row-count {
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
        font-variant-numeric: tabular-nums;
      }

      /* ---------- 知识地图 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map {
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1 1 auto;
        min-height: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-canvas {
        display: block;
        width: 100%;
        height: auto;
        flex: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-edge {
        stroke: var(--dsw-alias-border-l2);
        stroke-width: 1;
        opacity: 0.5;
        transition: opacity 120ms ease, stroke 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-edge.is-active {
        stroke: var(--dsw-alias-brand-primary);
        stroke-width: 1.5;
        opacity: 0.95;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-node {
        cursor: pointer;
        transition: opacity 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-node.is-dim {
        opacity: 0.3;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-dot {
        fill: var(--cat, var(--dsw-alias-label-secondary));
        stroke: none;
        transition: r 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-node.is-selected .dsh-llm-wiki__map-dot {
        stroke: var(--dsw-alias-bg-base);
        stroke-width: 2;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-node:focus-visible {
        outline: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-node:focus-visible .dsh-llm-wiki__map-dot {
        stroke: var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        stroke-width: 3;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-label {
        font-size: 11.5px;
        fill: var(--dsw-alias-label-primary);
        paint-order: stroke;
        stroke: var(--dsw-alias-bg-base);
        stroke-width: 3px;
        stroke-linejoin: round;
        pointer-events: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-node.is-selected .dsh-llm-wiki__map-label {
        fill: var(--dsw-alias-label-primary);
        font-weight: 600;
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        flex: none;
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-legend-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__map-legend-item i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--cat, var(--dsw-alias-label-secondary));
      }

      /*
       * 分类色是内容语义色：只用于小圆点，且永远与文字标签并存，不单独承载信息。
       * 用 color-mix 混入底色，深浅主题都能落在合适的明度上；
       * 不支持 color-mix 的旧环境回落到中性灰，不会出现不可读的配色。
       */
      .dsh-llm-wiki .cat-foundation {
        --cat: color-mix(in srgb, #9a6547 82%, var(--dsw-alias-bg-base));
      }

      .dsh-llm-wiki .cat-orchestration {
        --cat: color-mix(in srgb, #557b76 82%, var(--dsw-alias-bg-base));
      }

      .dsh-llm-wiki .cat-method {
        --cat: color-mix(in srgb, #6c718e 82%, var(--dsw-alias-bg-base));
      }

      .dsh-llm-wiki .cat-projects {
        --cat: color-mix(in srgb, #367c6d 82%, var(--dsw-alias-bg-base));
      }

      .dsh-llm-wiki .cat-decision {
        --cat: color-mix(in srgb, #a76459 82%, var(--dsw-alias-bg-base));
      }

      /* ---------- 路线列表样式 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route {
        list-style: none;
        margin: 0;
        padding: 0 0 0 18px;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route::before {
        content: '';
        position: absolute;
        left: 3px;
        top: 14px;
        bottom: 14px;
        width: 1px;
        background: var(--dsw-alias-border-l1);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-item {
        position: relative;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-item::before {
        content: '';
        position: absolute;
        left: -15px;
        top: 50%;
        width: 7px;
        height: 7px;
        margin-top: -3.5px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--module-accent) 82%, var(--dsw-alias-bg-base));
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-button {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 1px 10px;
        width: 100%;
        padding: 9px 12px;
        border: 1px solid var(--atlas-line);
        border-left: 3px solid var(--module-accent, var(--atlas-line));
        border-radius: 8px;
        background: var(--atlas-surface);
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition: background-color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-button:hover {
        background: var(--dsw-alias-bg-layer-2);
        border-color: var(--dsw-alias-brand-primary);
        border-left-color: var(--module-accent, var(--dsw-alias-brand-primary));
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-button:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-item.is-active .dsh-llm-wiki__route-button {
        background: var(--dsw-alias-bg-layer-2);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-title {
        font-size: 13px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-meta {
        grid-column: 1;
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-bar {
        grid-column: 1 / -1;
        height: 2px;
        margin-top: 6px;
        border-radius: 1px;
        background: var(--dsw-alias-border-l1);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__route-bar i {
        display: block;
        height: 100%;
        border-radius: 1px;
        background: color-mix(in srgb, var(--module-accent) 82%, var(--dsw-alias-bg-base));
        transition: width 240ms ease;
      }

      /* ---------- 详情（浮起精读纸面） ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 22px 26px 28px;
        border-radius: 18px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: var(--atlas-shadow-card);
        max-width: 820px;
        width: 100%;
        margin: 0 auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 10px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eyebrow {
        flex-basis: 100%;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail-title {
        margin: 0;
        flex-basis: 100%;
        font-size: 20px;
        font-weight: 700;
        line-height: 1.35;
        letter-spacing: -0.01em;
        color: var(--atlas-ink);
      }

      /* 引题：卡片标题下第一行，比正文重一档 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__lead {
        margin: 0;
        font-size: 14px;
        font-weight: 500;
      }

      /* 结论块：短答，左侧品牌色竖条 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__summary {
        margin: 0;
        padding: 12px 14px;
        border-left: 3px solid var(--dsw-alias-brand-primary);
        border-radius: 0 8px 8px 0;
        background: var(--atlas-tint);
        font-size: 14px;
        line-height: 1.7;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__prose {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__prose p {
        margin: 0;
        font-size: 13px;
        line-height: 1.75;
      }

      /* 提词器：只放大答案，其余元信息在聚焦视图里根本不渲染 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__prose.is-large p {
        font-size: 18px;
        line-height: 1.85;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail.is-focus {
        gap: 22px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail-head .dsh-llm-wiki__icon-button {
        margin-left: auto;
        align-self: center;
      }

      /* 附注：项目证据，用细左线表示"补充材料" */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__note {
        margin: 0;
        padding-left: 12px;
        border-left: 1px solid var(--dsw-alias-border-l1);
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }

      /* 红线块：表达边界 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__callout {
        margin: 0;
        padding: 10px 12px;
        border-left: 2px solid var(--atlas-warn);
        border-radius: 0 6px 6px 0;
        background: var(--atlas-warn-tint);
        font-size: 12px;
        color: var(--dsw-alias-label-primary);
      }

      /* 表达结构：一行流程，靠箭头自证 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin: 0;
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__flow-arrow {
        opacity: 0.45;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__group-block {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__label {
        margin: 0;
        font-size: 11px;
        font-weight: 500;
        letter-spacing: 0.06em;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__block-count {
        margin-left: 6px;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__hint {
        margin: 0;
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 12px;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__source {
        margin: 0;
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
        font-family: var(--ds-font-family-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
        word-break: break-all;
      }

      /* ---------- chips ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chip {
        display: inline-flex;
        align-items: center;
        font-size: 11px;
        padding: 2px 9px;
        border-radius: 999px;
        border: 0;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chip.is-action {
        font: inherit;
        font-size: 11px;
        background: var(--atlas-surface);
        box-shadow: inset 0 0 0 1px var(--atlas-line);
        color: var(--dsw-alias-label-primary);
        cursor: pointer;
        transition: box-shadow 120ms ease, color 120ms ease, background-color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chip.is-action:hover {
        background: var(--atlas-tint);
        box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-brand-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chip.is-action:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: 1px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chip.is-warn {
        box-shadow: inset 0 0 0 1px var(--dsw-alias-state-warn-primary);
        color: var(--dsw-alias-state-warn-primary);
        background: transparent;
      }

      /* ---------- 分模块折叠 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__groups {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__group-head {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 4px 2px;
        border: 0;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        text-align: left;
        cursor: pointer;
        transition: color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__group-head:hover {
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__group-head:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: 2px;
        border-radius: 4px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__group-label {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__chevron {
        flex: none;
        width: 10px;
        text-align: center;
        font-variant-numeric: tabular-nums;
        opacity: 0.7;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__swatch {
        flex: none;
        width: 6px;
        height: 6px;
        border-radius: 50%;
      }

      /* ---------- 状态 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__state {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__state.is-error {
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__state-message {
        font-family: var(--ds-font-family-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
        font-size: 12px;
        color: var(--dsw-alias-state-error-primary);
        word-break: break-word;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__state-hint {
        margin: 0;
        font-size: 11px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__empty {
        margin: 0;
        padding: 8px 0;
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__spinner {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid var(--dsw-alias-border-l2);
        border-top-color: var(--dsw-alias-brand-primary);
        animation: dsh-llm-wiki-spin 800ms linear infinite;
      }

      @keyframes dsh-llm-wiki-spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :where(.dsh-llm-wiki) .dsh-llm-wiki__spinner {
          animation-duration: 2s;
        }

        :where(.dsh-llm-wiki) .dsh-llm-wiki__ring-fill,:where(.dsh-llm-wiki)
        .dsh-llm-wiki__rail-bar i {
          transition: none;
        }
      }

      /* ---------- 评测 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eval {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eval-status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--dsw-alias-state-idle-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eval-status.is-online .dsh-llm-wiki__dot {
        background: var(--dsw-alias-state-success-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eval-port {
        color: var(--dsw-alias-label-secondary);
        font-variant-numeric: tabular-nums;
      }

      /* ---------- 保存失败提示 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__banner {
        flex: none;
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        padding: 6px 24px;
        font-size: 11px;
        color: var(--dsw-alias-state-error-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__banner code {
        font-family: var(--ds-font-family-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
        word-break: break-word;
      }

      /* ---------- 窄屏回退 ---------- */

      @media (max-width: 860px) {
        :where(.dsh-llm-wiki) .dsh-llm-wiki__panes {
          grid-template-columns: minmax(0, 1fr) !important;
          height: auto;
        }

        :where(.dsh-llm-wiki) .dsh-llm-wiki__divider,:where(.dsh-llm-wiki)
        .dsh-llm-wiki__pane-handle {
          display: none;
        }

        :where(.dsh-llm-wiki) .dsh-llm-wiki__rail {
          flex-direction: row;
          flex-wrap: wrap;
          gap: 4px;
        }

        :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item {
          width: auto;
        }

        :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-bar {
          display: none;
        }
      }

      /* ---------- 选区浮层 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__selection-layer {
        position: absolute;
        inset: 0;
        z-index: 30;
        pointer-events: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__selection {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border: 1px solid var(--atlas-line);
        border-radius: 8px;
        background: var(--dsw-alias-bg-overlay);
        box-shadow: 0 6px 20px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
        transform: translate(-50%, -100%);
        pointer-events: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__selection.is-below {
        transform: translate(-50%, 0);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__selection button {
        appearance: none;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12px;
        padding: 4px 10px;
        cursor: pointer;
        transition: background-color 120ms ease, color 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__selection button:hover {
        background: var(--atlas-tint);
        color: var(--dsw-alias-brand-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__selection button:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: -2px;
      }

      /* ---------- 就地改写 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__editable {
        position: relative;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__edit-tools {
        position: absolute;
        top: -2px;
        right: 0;
        display: flex;
        align-items: center;
        gap: 2px;
        opacity: 0;
        transition: opacity 120ms ease;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__editable:hover > .dsh-llm-wiki__edit-tools,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__editable:focus-within > .dsh-llm-wiki__edit-tools {
        opacity: 1;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__edited-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--dsw-alias-brand-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__editor {
        display: block;
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 6px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        line-height: 1.7;
        resize: vertical;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__editor:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
        outline-offset: 1px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__editor-actions {
        display: flex;
        gap: 6px;
        margin-top: 6px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__history {
        display: flex;
        flex-direction: column;
        gap: 1px;
        margin-top: 6px;
        padding: 4px;
        border: 1px solid var(--atlas-line);
        border-radius: 8px;
        background: var(--dsw-alias-bg-overlay);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__history-row {
        display: grid;
        grid-template-columns: 48px minmax(0, 1fr);
        gap: 8px;
        width: 100%;
        padding: 5px 8px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 11px;
        text-align: left;
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__history-row:hover {
        background: var(--atlas-tint);
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__history-label {
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__history-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* ---------- 就地问答 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask {
        position: sticky;
        bottom: 0;
        z-index: 10;
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 16px;
        padding: 12px 14px;
        border: 1px solid var(--atlas-line);
        border-left: 3px solid var(--dsw-alias-brand-primary);
        border-radius: 8px;
        background: var(--dsw-alias-bg-overlay);
        box-shadow: 0 -6px 24px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-head {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-actions {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-left: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-error {
        font-size: 11px;
        color: var(--dsw-alias-state-error-primary);
      }

      /* ---------- 面板内的输入区 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-quote {
        margin: 0;
        padding-left: 10px;
        border-left: 2px solid var(--atlas-line);
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-input {
        flex: 1 1 auto;
        min-width: 0;
        font: inherit;
        font-size: 13px;
        padding: 7px 10px;
        border: 1px solid var(--atlas-line);
        border-radius: 6px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-input::placeholder {
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-input:focus-visible {
        outline: none;
        border-color: var(--dsw-alias-brand-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-answer {
        font-size: 13px;
        line-height: 1.75;
        max-height: 34vh;
        overflow: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-answer p {
        margin: 0;
        white-space: pre-wrap;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__ask-reset {
        position: absolute;
        top: 10px;
        right: 36px;
      }

      /* ---------- 正文章节 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail-body {
        display: flex;
        flex-direction: column;
        gap: 22px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__section {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      /* 章节之间用一条细线隔开，标题负责说清这段是什么 */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__section + .dsh-llm-wiki__section {
        padding-top: 20px;
        border-top: 1px solid var(--atlas-line);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__section > .dsh-llm-wiki__label {
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: none;
      }

      /* ---------- 顶栏全库搜索 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__search-slot {
        flex: 1 1 240px;
        display: flex;
        justify-content: flex-end;
        min-width: 120px;
        max-width: 360px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__search.is-header {
        height: 28px;
        font-size: 12px;
      }

      /* ---------- 分区树 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail.is-tree {
        gap: 0;
        padding: 8px 6px 16px;
        overflow-y: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__tree-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: 0;
        padding: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-list {
        padding-left: 10px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-list.is-special {
        padding-left: 14px;
        margin: 2px 0 4px;
        border-left: 1px dashed var(--atlas-line);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-node {
        display: flex;
        flex-direction: column;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-row {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-row > .dsh-llm-wiki__rail-item {
        flex: 1;
        min-width: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: left;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item.is-child {
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item.is-special {
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
        font-style: normal;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__rail-item.is-special.is-active,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__rail-item.is-child.is-active {
        color: var(--dsw-alias-brand-primary);
        background: var(--atlas-tint);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-toggle {
        flex: none;
        width: 18px;
        height: 22px;
        padding: 0;
        border: none;
        border-radius: 4px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-size: 10px;
        line-height: 1;
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-toggle:hover {
        background: var(--atlas-tint);
        color: var(--dsw-alias-brand-primary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__tree-toggle:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color);
        outline-offset: 1px;
      }

      /* ---------- 消化状态徽章 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__digest-badge {
        flex: none;
        font-size: 12px;
        line-height: 1;
        opacity: 0.9;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__digest-badge.is-ingested {
        filter: saturate(0.6);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__digest-badge.is-linked {
        filter: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__digest-badge.is-practiced {
        filter: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__card-item.has-meta .dsh-llm-wiki__card-sub {
        white-space: normal;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__column.is-full {
        grid-column: 3;
        min-width: 0;
      }

      /* ---------- Markdown 正文 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__markdown {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        word-break: break-word;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-p {
        margin: 0;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-h {
        margin: 6px 0 0;
        font-weight: 600;
        line-height: 1.35;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-h.is-h1 {
        font-size: 17px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-h.is-h2 {
        font-size: 15px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-h.is-h3,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__md-h.is-h4 {
        font-size: 13px;
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-list {
        margin: 0;
        padding-left: 20px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-check {
        margin-right: 6px;
        color: var(--atlas-ok);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-pre {
        margin: 0;
        padding: 10px 12px;
        border: 1px solid var(--atlas-line);
        border-radius: 8px;
        background: var(--atlas-surface);
        overflow-x: auto;
        font-size: 12px;
        line-height: 1.5;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-code {
        padding: 1px 4px;
        border-radius: 4px;
        background: var(--atlas-tint);
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-pre .dsh-llm-wiki__md-code {
        padding: 0;
        background: transparent;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-table-wrap {
        overflow-x: auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-table {
        border-collapse: collapse;
        font-size: 12px;
        min-width: 100%;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-table th,:where(.dsh-llm-wiki)
      .dsh-llm-wiki__md-table td {
        padding: 6px 10px;
        border-bottom: 1px solid var(--atlas-line);
        text-align: left;
        vertical-align: top;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-table th {
        font-weight: 600;
        color: var(--dsw-alias-label-secondary);
        white-space: nowrap;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-quote {
        margin: 0;
        padding: 4px 0 4px 12px;
        border-left: 2px solid var(--atlas-line);
        color: var(--dsw-alias-label-secondary);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-hr {
        margin: 4px 0;
        border: none;
        border-top: 1px solid var(--atlas-line);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-link {
        color: var(--dsw-alias-brand-primary);
        text-decoration: none;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-link:hover {
        text-decoration: underline;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__wikilink {
        display: inline;
        padding: 0 2px;
        border: none;
        border-radius: 3px;
        background: var(--atlas-tint);
        color: var(--dsw-alias-brand-primary);
        font: inherit;
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__wikilink:hover {
        background: var(--atlas-tint-2);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__wikilink:focus-visible {
        outline: 2px solid var(--dsw-focus-ring-color);
        outline-offset: 1px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__wikilink.is-missing {
        color: var(--dsw-alias-label-secondary);
        background: transparent;
        cursor: help;
        text-decoration: underline dotted;
      }

      /* ---------- 详情操作区 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__detail-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-left: auto;
      }

      /* ---------- 评测徽章 ---------- */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eval-badge {
        flex: none;
        padding: 2px 8px;
        border: 1px solid var(--atlas-line);
        border-radius: 999px;
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        text-decoration: none;
        white-space: nowrap;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__eval-badge.is-online {
        color: var(--atlas-ok);
        border-color: color-mix(in srgb, var(--atlas-ok) 40%, transparent);
        background: var(--atlas-ok-tint);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__banner.is-warn {
        color: var(--atlas-warn);
        border-color: color-mix(in srgb, var(--atlas-warn) 40%, transparent);
        background: var(--atlas-warn-tint);
      }

      /* ---------- 知识库快捷入口与列表工具条 ---------- */

      :where(.dsh-llm-wiki) .atlas-rail-shortcuts {
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding-bottom: 10px;
        margin-bottom: 10px;
        border-bottom: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-rail-shortcut {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 7px 9px;
        border: 1px solid var(--atlas-border);
        border-radius: 10px;
        background: var(--atlas-card);
        color: var(--atlas-ink);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: border-color 140ms ease, box-shadow 140ms ease, color 140ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-rail-shortcut > span:first-of-type {
        flex: 1 1 auto;
        text-align: left;
      }

      :where(.dsh-llm-wiki) .atlas-rail-shortcut svg {
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .atlas-rail-shortcut:hover {
        border-color: var(--atlas-border-strong);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-rail-shortcut.is-active {
        border-color: var(--atlas-accent);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--atlas-accent) 16%, transparent);
        color: var(--atlas-accent-strong);
      }

      :where(.dsh-llm-wiki) .atlas-list-search {
        position: relative;
        display: flex;
        align-items: center;
        flex: 1 1 auto;
        min-width: 0;
      }

      :where(.dsh-llm-wiki) .atlas-list-search__icon {
        position: absolute;
        left: 10px;
        color: var(--atlas-muted);
        pointer-events: none;
      }

      :where(.dsh-llm-wiki) .atlas-list-search__input {
        width: 100%;
        height: 32px;
        padding: 0 10px 0 30px;
        border: 1px solid var(--atlas-border);
        border-radius: 10px;
        background: var(--atlas-card);
        color: var(--atlas-ink);
        font-size: 12px;
        transition: border-color 140ms ease, box-shadow 140ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-list-search__input::placeholder {
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-list-search__input:focus {
        outline: none;
        border-color: var(--atlas-accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--atlas-accent) 16%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-filter-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-filter-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border: 1px solid var(--atlas-border);
        border-radius: 999px;
        background: var(--atlas-card);
        color: var(--atlas-muted);
        font-size: 11px;
        cursor: pointer;
        transition: background-color 130ms ease, border-color 130ms ease, color 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-filter-pill span {
        opacity: 0.65;
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .atlas-filter-pill:hover {
        color: var(--atlas-ink);
        border-color: var(--atlas-border-strong);
      }

      :where(.dsh-llm-wiki) .atlas-filter-pill.is-active {
        background: var(--atlas-tint);
        border-color: var(--atlas-accent);
        color: var(--atlas-accent-strong);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-status-bar {
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-inline-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border: 1px solid var(--atlas-border);
        border-radius: 7px;
        background: var(--atlas-well);
        color: var(--atlas-ink);
        font-size: 11px;
        font-weight: 500;
        text-decoration: none;
        cursor: pointer;
        transition: border-color 130ms ease, background-color 130ms ease, color 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-inline-chip.is-link:hover {
        border-color: var(--atlas-accent);
        background: var(--atlas-tint);
        color: var(--atlas-accent-strong);
      }

      :where(.dsh-llm-wiki) .atlas-link-reset {
        appearance: none;
        border: 0;
        background: transparent;
        color: var(--atlas-accent);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        padding: 2px 6px;
        border-radius: 6px;
        transition: background-color 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-link-reset:hover {
        background: var(--atlas-tint);
      }

      /* ==========================================================================
         主页（封面字阵 + 日常刷刷 + 微趋势 KPI + Bento 图表 + Flo 消化看板）
         ========================================================================== */

      :where(.dsh-llm-wiki) .atlas-home {
        display: flex;
        flex-direction: column;
        gap: 18px;
        max-width: 1440px;
        margin: 0 auto;
        width: 100%;
      }

      /* ---------- 第一屏 · 双璧封面区 ---------- */

      :where(.dsh-llm-wiki) .atlas-home__hero {
        display: grid;
        grid-template-columns: minmax(320px, 1fr) minmax(420px, 1.38fr);
        gap: 16px;
        align-items: stretch;
      }

      @media (max-width: 960px) {
        :where(.dsh-llm-wiki) .atlas-home__hero {
          grid-template-columns: 1fr;
        }
      }

      /* 1. Corca 中文动态高频标签字阵（深色高对比锚点卡） */

      :where(.dsh-llm-wiki) .atlas-kinetic-card {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 336px;
        padding: 16px 18px;
        border-radius: 20px;
        background:
          radial-gradient(circle at 50% 48%, rgb(216 112 95 / 0.12), transparent 58%),
          #11100f;
        color: #8c8780;
        border: 1px solid rgb(244 240 232 / 0.08);
        box-shadow:
          inset 0 1px 0 rgb(244 240 232 / 0.07),
          0 10px 28px rgb(24 18 14 / 0.16);
        overflow: hidden;
        user-select: none;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        z-index: 1;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #a1a4b0;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__anchor-pill {
        padding: 2px 8px;
        border-radius: 999px;
        background: rgb(255 255 255 / 0.08);
        border: 1px solid rgb(255 255 255 / 0.1);
        color: #f3f4f6;
        font-family: var(--font-mono);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__stage {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 14px 4px;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 12px;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-word {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 1px;
        padding: 2px 4px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: #777a84;
        font-family: var(--font-mono);
        font-size: 13.5px;
        font-weight: 500;
        line-height: 1.2;
        cursor: pointer;
        transition: color 140ms ease, transform 140ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-word:hover {
        color: #e5e7eb;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-word.is-center {
        color: #ffffff;
        font-size: 16px;
        font-weight: 700;
        padding: 3px 8px;
        background: rgb(255 255 255 / 0.07);
        border: 1px solid rgb(255 255 255 / 0.14);
        box-shadow: 0 0 24px rgb(224 123 108 / 0.22);
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-char {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 0.64em;
        height: 1.35em;
        border-radius: 4px;
        border: 1px solid transparent;
        transition: border-color 80ms ease, color 80ms ease, background-color 80ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-char.is-cjk {
        min-width: 1.05em;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-char.is-scrambled {
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 10px;
        border-top: 1px solid rgb(255 255 255 / 0.08);
        font-size: 11px;
        color: #777a84;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__pulse {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #c2c5cf;
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__pulse i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #4ade80;
        box-shadow: 0 0 0 3px rgb(74 222 128 / 0.22);
      }

      :where(.dsh-llm-wiki) .atlas-kinetic-card__hint {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* 2. shawn. 质感「日常刷刷」模块卡 */

      :where(.dsh-llm-wiki) .atlas-feed-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 336px;
        height: 100%;
        padding: 16px 18px 16px;
        border-radius: 20px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: var(--atlas-shadow-card);
        outline: none;
      }

      :where(.dsh-llm-wiki) .atlas-feed-card:focus-visible {
        box-shadow: 0 0 0 2px var(--atlas-accent), var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-feed-card__head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-card__brand {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      :where(.dsh-llm-wiki) .atlas-feed-card__icon-wrap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        background: color-mix(in srgb, var(--atlas-accent) 14%, transparent);
        color: var(--atlas-accent);
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-feed-card__title {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: var(--atlas-ink);
        line-height: 1.25;
      }

      :where(.dsh-llm-wiki) .atlas-feed-card__sub {
        margin: 1px 0 0;
        font-size: 11.5px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-feed-card__controls {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }

      :where(.dsh-llm-wiki) .atlas-feed-stage-wrap {
        position: relative;
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        padding-bottom: 7px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-stage {
        position: relative;
        z-index: 1;
        flex: 1 1 auto;
        min-height: 248px;
        display: flex;
        flex-direction: column;
        border-radius: 15px;
        background: var(--atlas-paper-bg);
        border: 1px solid var(--atlas-border);
        box-shadow: 0 2px 10px rgb(16 24 40 / 0.045);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-feed-stage__meta {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px 9px;
        border-bottom: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-feed-stage__submeta {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 11.5px;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-feed-stage__counter {
        flex: none;
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-feed-scroller {
        height: 100%;
        max-height: 186px;
        overflow-y: auto;
        padding: 13px 16px 14px;
        scrollbar-width: thin;
      }

      :where(.dsh-llm-wiki) .atlas-feed-content {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-content [data-shawn-block] {
        transform-origin: left top;
        transition: transform var(--motion-instant) linear, opacity var(--motion-instant) linear;
        will-change: transform, opacity;
      }

      :where(.dsh-llm-wiki) .atlas-feed-item-title {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.4;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-feed-quote {
        margin: 0;
        padding: 8px 12px;
        border-left: 3px solid var(--atlas-accent);
        border-radius: 0 10px 10px 0;
        background: color-mix(in srgb, var(--atlas-accent) 8%, transparent);
        font-size: 12.5px;
        line-height: 1.65;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-feed-bullets {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-bullets li {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 12.5px;
        line-height: 1.6;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-feed-bullet-idx {
        flex: none;
        margin-top: 2px;
        font-family: var(--font-mono);
        font-size: 10.5px;
        font-weight: 600;
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .atlas-feed-para {
        margin: 0;
        font-size: 13px;
        line-height: 1.7;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-feed-quiz-front {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-quiz-hint {
        margin: 0;
        font-size: 12.5px;
        color: var(--atlas-muted);
        line-height: 1.6;
      }

      :where(.dsh-llm-wiki) .atlas-feed-quiz-back {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-boundary {
        margin: 0;
        padding: 7px 10px;
        border-radius: 8px;
        background: var(--atlas-warn-tint);
        color: var(--atlas-ink);
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-tags {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }

      /* 独立底栏双胶囊操作区（绝不遮挡正文，按钮零裁切） */
      :where(.dsh-llm-wiki) .atlas-feed-dock {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 12px;
        border-top: 1px solid var(--atlas-border);
        background: color-mix(in srgb, var(--atlas-card) 82%, var(--atlas-paper-bg));
      }

      :where(.dsh-llm-wiki) .atlas-feed-dock__pill,:where(.dsh-llm-wiki)
      .atlas-feed-dock__right {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .atlas-feed-dock__pill {
        padding: 3px 5px;
        border-radius: 999px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: 0 1px 3px rgb(16 24 40 / 0.05);
      }

      :where(.dsh-llm-wiki) .atlas-dock-icon,:where(.dsh-llm-wiki)
      .atlas-dock-btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 26px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--atlas-muted);
        font-size: 11.5px;
        font-weight: 500;
        text-decoration: none;
        cursor: pointer;
        transition: background-color 130ms ease, color 130ms ease, transform 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-dock-icon {
        width: 26px;
        padding: 0;
      }

      :where(.dsh-llm-wiki) .atlas-dock-btn {
        padding: 0 9px;
      }

      :where(.dsh-llm-wiki) .atlas-dock-icon:hover,:where(.dsh-llm-wiki)
      .atlas-dock-btn:hover {
        background: var(--atlas-well);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-dock-btn.is-active {
        background: var(--atlas-tint);
        color: var(--atlas-accent-strong);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-dock-icon:active,:where(.dsh-llm-wiki)
      .atlas-dock-btn:active {
        transform: scale(0.96);
      }

      :where(.dsh-llm-wiki) .atlas-feed-toast {
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--atlas-ok-tint);
        color: var(--atlas-ok);
        font-size: 11px;
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-feed-empty {
        flex: 1 1 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 200px;
        border-radius: 14px;
        background: var(--atlas-well);
        color: var(--atlas-muted);
        font-size: 12.5px;
      }

      /* ---------- 第二区 · 5 张微趋势 KPI 卡片 ---------- */

      :where(.dsh-llm-wiki) .atlas-kpi-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
        gap: 12px;
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card {
        appearance: none;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 8px;
        padding: 14px 16px;
        border: 1px solid var(--atlas-border);
        border-radius: 16px;
        background: var(--atlas-card);
        color: var(--atlas-ink);
        text-align: left;
        cursor: pointer;
        box-shadow: var(--atlas-shadow-card);
        transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card:hover {
        transform: translateY(-1px);
        border-color: var(--atlas-border-strong);
        box-shadow: var(--atlas-shadow-elevated);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card:active {
        transform: scale(0.985);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card.is-active {
        border-color: var(--atlas-accent);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--atlas-accent) 18%, transparent), var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__top {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      /* 统一 5 张 KPI 图标为沉静暖石中性徽章，彻底消除五颜六色图标噪点 */
      :where(.dsh-llm-wiki) .atlas-kpi-card__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 9px;
        background: var(--atlas-well);
        color: var(--atlas-muted);
        flex: none;
        transition: background-color var(--motion-fast) var(--ease-out), color var(--motion-fast) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card:hover .atlas-kpi-card__icon,:where(.dsh-llm-wiki)
      .atlas-kpi-card.is-active .atlas-kpi-card__icon {
        background: var(--atlas-tint);
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__label {
        font-size: 12px;
        font-weight: 500;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__main {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__main.is-with-svg {
        align-items: center;
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__val {
        font-size: 26px;
        font-weight: 700;
        line-height: 1.1;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__denom {
        font-size: 14px;
        font-weight: 500;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card__meta,:where(.dsh-llm-wiki)
      .atlas-kpi-card__sub {
        font-size: 11px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-microbar {
        display: flex;
        gap: 2px;
        height: 5px;
        border-radius: 999px;
        overflow: hidden;
        background: var(--atlas-track);
      }

      :where(.dsh-llm-wiki) .atlas-kpi-microbar i {
        display: block;
        height: 100%;
        border-radius: 999px;
      }

      /* ---------- 第三区 · Bento 高阶可视化图表行 ---------- */

      :where(.dsh-llm-wiki) .atlas-home__charts {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
      }

      @media (max-width: 1060px) {
        :where(.dsh-llm-wiki) .atlas-home__charts {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 720px) {
        :where(.dsh-llm-wiki) .atlas-home__charts {
          grid-template-columns: 1fr;
        }
      }

      :where(.dsh-llm-wiki) .atlas-bento-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
        padding: 16px 18px;
        border-radius: 18px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-bento-card__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 30px;
      }

      :where(.dsh-llm-wiki) .atlas-bento-card__title {
        margin: 0;
        font-size: 13.5px;
        font-weight: 700;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-bento-card__caption {
        font-size: 11px;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* 1. 矩形树图 Treemap（自动撑满卡片剩余高度，零底边留白） */

      :where(.dsh-llm-wiki) .atlas-treemap {
        position: relative;
        flex: 1 1 auto;
        width: 100%;
        min-height: 238px;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__cell {
        position: absolute;
        padding: 3px;
        border: 0;
        background: transparent;
        cursor: pointer;
        text-align: left;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__inner {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 100%;
        height: 100%;
        padding: 8px 10px;
        border-radius: 11px;
        background: var(--cell-soft);
        border: 1px solid color-mix(in srgb, var(--cell-fill) 32%, transparent);
        color: var(--atlas-ink);
        overflow: hidden;
        transition:
          transform var(--motion-fast) var(--ease-out),
          background-color var(--motion-fast) var(--ease-out),
          border-color var(--motion-fast) var(--ease-out),
          box-shadow var(--motion-fast) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-treemap__cell:hover .atlas-treemap__inner,:where(.dsh-llm-wiki)
      .atlas-treemap__cell.is-hovered .atlas-treemap__inner {
        background: color-mix(in srgb, var(--cell-fill) 22%, transparent);
        border-color: var(--cell-fill);
        box-shadow: 0 4px 14px color-mix(in srgb, var(--cell-fill) 20%, transparent);
        transform: translateY(-1px);
      }

      :where(.dsh-llm-wiki) .atlas-treemap__cell:active .atlas-treemap__inner {
        transform: scale(0.975);
      }

      :where(.dsh-llm-wiki) .atlas-treemap__popover {
        position: absolute;
        left: 8px;
        right: 8px;
        bottom: 8px;
        z-index: 6;
        padding: 7px 10px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--atlas-card) 92%, transparent);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid var(--atlas-border-strong);
        box-shadow: var(--atlas-shadow-elevated);
        pointer-events: none;
        animation: atlas-fade-up var(--motion-fast) var(--ease-out) both;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__popover-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11.5px;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-treemap__popover-head span {
        font-variant-numeric: tabular-nums;
        color: var(--atlas-accent);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__popover-subs {
        margin-top: 2px;
        font-size: 10.5px;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__name {
        font-size: 12px;
        font-weight: 650;
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__num {
        font-size: 16px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        line-height: 1.1;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__num small {
        font-size: 10.5px;
        font-weight: 500;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-treemap__subs {
        font-size: 10.5px;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__cell.is-compact .atlas-treemap__inner {
        padding: 4px 6px;
        justify-content: center;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__cell.is-compact .atlas-treemap__name {
        font-size: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-treemap__cell.is-compact .atlas-treemap__num {
        font-size: 11px;
      }

      /* 2. 分段环形图 Donut（自动撑满并居中对齐右侧卡片高度） */

      :where(.dsh-llm-wiki) .atlas-donut-layout {
        flex: 1 1 auto;
        display: flex;
        align-items: center;
        gap: 18px;
        min-height: 238px;
      }

      :where(.dsh-llm-wiki) .atlas-donut-svg-wrap {
        position: relative;
        width: 154px;
        height: 154px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-donut-svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      :where(.dsh-llm-wiki) .atlas-donut-arc {
        cursor: pointer;
        transition: stroke-width 150ms ease, opacity 150ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-donut-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        text-align: center;
      }

      :where(.dsh-llm-wiki) .atlas-donut-center__val {
        font-size: 22px;
        font-weight: 700;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-donut-center__sub {
        margin-top: 2px;
        font-size: 10.5px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend {
        list-style: none;
        margin: 0;
        padding: 0;
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__row {
        appearance: none;
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 6px 8px;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--atlas-ink);
        font-size: 12px;
        cursor: pointer;
        text-align: left;
        transition: background-color 130ms ease, border-color 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__row:hover {
        background: var(--atlas-well);
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__row.is-active {
        background: var(--atlas-tint);
        border-color: color-mix(in srgb, var(--atlas-accent) 45%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__row i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__name {
        flex: 1 1 auto;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__val {
        flex: none;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .atlas-donut-legend__val small {
        font-weight: 400;
        color: var(--atlas-muted);
      }

      /* 3. 作者双层进度榜 + 12 周暖珊瑚摄入热力图 */

      :where(.dsh-llm-wiki) .atlas-author-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      :where(.dsh-llm-wiki) .atlas-author-row {
        appearance: none;
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        padding: 6px 8px;
        border: 1px solid transparent;
        border-radius: 10px;
        background: transparent;
        color: var(--atlas-ink);
        text-align: left;
        cursor: pointer;
        transition: background-color 130ms ease, border-color 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-author-row:hover {
        background: var(--atlas-well);
      }

      :where(.dsh-llm-wiki) .atlas-author-row.is-active {
        background: var(--atlas-tint);
        border-color: color-mix(in srgb, var(--atlas-accent) 45%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-author-row__rank {
        width: 18px;
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--atlas-muted);
        text-align: center;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-author-row__top {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 4px;
      }

      :where(.dsh-llm-wiki) .atlas-author-row__name {
        font-size: 12px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-author-row__plat {
        flex: none;
        font-size: 10.5px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-author-bar {
        height: 5px;
        border-radius: 999px;
        background: var(--atlas-track);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-author-bar__total {
        display: block;
        height: 100%;
        border-radius: 999px;
        background: color-mix(in srgb, var(--atlas-accent) 32%, transparent);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-author-bar__total i {
        display: block;
        height: 100%;
        border-radius: 999px;
        background: var(--atlas-ok);
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-wrap {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
        min-height: 238px;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-legend {
        display: inline-flex;
        align-items: center;
        gap: 3px;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-legend i {
        width: 10px;
        height: 10px;
        border-radius: 3px;
        display: inline-block;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-grid {
        display: flex;
        gap: 6px;
        align-items: stretch;
        flex: 1 1 auto;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-weekdays {
        display: grid;
        grid-template-rows: repeat(7, 1fr);
        gap: 4px;
        font-size: 10px;
        color: var(--atlas-muted);
        align-items: center;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cols {
        flex: 1 1 auto;
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 4px;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-col {
        display: grid;
        grid-template-rows: repeat(7, 1fr);
        gap: 4px;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell {
        border-radius: 4px;
        min-height: 16px;
        transition: transform 120ms ease, filter 120ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell:hover {
        transform: scale(1.16);
        filter: brightness(0.95);
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell.is-future {
        opacity: 0.25;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell[data-tier='0'],:where(.dsh-llm-wiki)
      .atlas-heatmap-legend i[data-tier='0'] {
        background: var(--atlas-well);
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell[data-tier='1'],:where(.dsh-llm-wiki)
      .atlas-heatmap-legend i[data-tier='1'] {
        background: #f4dcd6;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell[data-tier='2'],:where(.dsh-llm-wiki)
      .atlas-heatmap-legend i[data-tier='2'] {
        background: #e9b4a8;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell[data-tier='3'],:where(.dsh-llm-wiki)
      .atlas-heatmap-legend i[data-tier='3'] {
        background: #d8705f;
      }

      :where(.dsh-llm-wiki) .atlas-heatmap-cell[data-tier='4'],:where(.dsh-llm-wiki)
      .atlas-heatmap-legend i[data-tier='4'] {
        background: #a84838;
      }

      .dsh-llm-wiki.dark .atlas-heatmap-cell[data-tier='1'],
      .dsh-llm-wiki.dark .atlas-heatmap-legend i[data-tier='1'] {
        background: #4e2520;
      }

      .dsh-llm-wiki.dark .atlas-heatmap-cell[data-tier='2'],
      .dsh-llm-wiki.dark .atlas-heatmap-legend i[data-tier='2'] {
        background: #7c372e;
      }

      .dsh-llm-wiki.dark .atlas-heatmap-cell[data-tier='3'],
      .dsh-llm-wiki.dark .atlas-heatmap-legend i[data-tier='3'] {
        background: #b95547;
      }

      .dsh-llm-wiki.dark .atlas-heatmap-cell[data-tier='4'],
      .dsh-llm-wiki.dark .atlas-heatmap-legend i[data-tier='4'] {
        background: #e88f7e;
      }

      /* ---------- 第四区 · Flo "Agent inbox" 消化看板 / 卡片墙 / 列表 ---------- */

      :where(.dsh-llm-wiki) .atlas-flow-section {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px 18px 18px;
        border-radius: 20px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-flow-section__head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-kanban-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
        align-items: start;
      }

      @media (max-width: 960px) {
        :where(.dsh-llm-wiki) .atlas-kanban-grid {
          grid-template-columns: 1fr;
        }
      }

      :where(.dsh-llm-wiki) .atlas-kanban-col {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 10px;
        border-radius: 16px;
        background: var(--atlas-well);
        border: 1px solid var(--atlas-border);
        min-height: 160px;
      }

      :where(.dsh-llm-wiki) .atlas-kanban-col__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 2px 4px;
      }

      :where(.dsh-llm-wiki) .atlas-kanban-col__label {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-kanban-col__cards {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-kanban-col__empty {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 96px;
        border-radius: 12px;
        border: 1px dashed var(--atlas-border-strong);
        color: var(--atlas-muted);
        font-size: 12px;
      }

      /* 卡片墙多列网格（彻底消灭右侧 70% 留白） */
      :where(.dsh-llm-wiki) .atlas-cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
        gap: 12px;
        align-items: start;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card {
        border-radius: 12px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: 0 1px 2px rgb(16 24 40 / 0.04);
        overflow: hidden;
        transition: border-color 150ms ease, box-shadow 150ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card:hover {
        border-color: var(--atlas-border-strong);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card.is-expanded {
        border-color: color-mix(in srgb, var(--atlas-accent) 55%, var(--atlas-border));
        box-shadow: var(--atlas-shadow-elevated);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__trigger {
        display: flex;
        flex-direction: column;
        gap: 7px;
        padding: 12px 13px;
        cursor: pointer;
        outline: none;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__trigger:focus-visible {
        box-shadow: inset 0 0 0 2px var(--atlas-accent);
        border-radius: 11px;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__author {
        font-size: 11px;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__chevron {
        color: var(--atlas-muted);
        transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card.is-expanded .atlas-flow-card__chevron {
        transform: rotate(180deg);
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__title {
        margin: 0;
        font-size: 13px;
        font-weight: 600;
        line-height: 1.45;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__excerpt {
        margin: 0;
        font-size: 12px;
        line-height: 1.55;
        color: var(--atlas-muted);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 2px;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__meta {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        color: var(--atlas-muted);
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__links-count {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        color: var(--atlas-ink);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__age {
        padding: 1px 5px;
        border-radius: 5px;
        background: var(--atlas-warn-tint);
        color: var(--atlas-warn);
        font-weight: 600;
      }

      /* 原位手风琴展开（Flo 风格丝滑纵展） */
      :where(.dsh-llm-wiki) .atlas-flow-card__accordion {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows 240ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card.is-expanded .atlas-flow-card__accordion {
        grid-template-rows: 1fr;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__accordion-inner {
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__expanded-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 10px 13px 13px;
        border-top: 1px solid var(--atlas-border);
        background: var(--atlas-paper-bg);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__bullets {
        margin: 0;
        padding-left: 16px;
        display: flex;
        flex-direction: column;
        gap: 5px;
        font-size: 12px;
        line-height: 1.55;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__full-excerpt {
        margin: 0;
        font-size: 12px;
        line-height: 1.6;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__chips {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        padding-top: 2px;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__ext {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        color: var(--atlas-muted);
        transition: background-color 130ms ease, color 130ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__ext:hover {
        background: var(--atlas-well);
        color: var(--atlas-ink);
      }

      /* 紧凑列表视图 */
      :where(.dsh-llm-wiki) .atlas-list-stack {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .atlas-list-row {
        border-radius: 12px;
        background: var(--atlas-paper-bg);
        border: 1px solid var(--atlas-border);
        overflow: hidden;
        transition: border-color 140ms ease;
      }

      :where(.dsh-llm-wiki) .atlas-list-row:hover {
        border-color: var(--atlas-border-strong);
      }

      :where(.dsh-llm-wiki) .atlas-list-row__bar {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto auto auto auto;
        align-items: center;
        gap: 10px;
        padding: 9px 12px;
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .atlas-list-row__title {
        font-size: 13px;
        font-weight: 600;
        color: var(--atlas-ink);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-list-row__author,:where(.dsh-llm-wiki)
      .atlas-list-row__date {
        font-size: 11.5px;
        color: var(--atlas-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      :where(.dsh-llm-wiki) .atlas-list-row__open {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--atlas-muted);
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .atlas-list-row__open:hover {
        background: var(--atlas-well);
        color: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .atlas-list-row__detail {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 14px 12px;
        border-top: 1px solid var(--atlas-border);
        background: var(--atlas-card);
      }

      @media (prefers-reduced-motion: reduce) {
        :where(.dsh-llm-wiki) .atlas-flow-card__accordion,:where(.dsh-llm-wiki)
        .atlas-flow-card__chevron,:where(.dsh-llm-wiki)
        .atlas-kpi-card,:where(.dsh-llm-wiki)
        .atlas-treemap__inner,:where(.dsh-llm-wiki)
        .atlas-feed-content [data-shawn-block],:where(.dsh-llm-wiki)
        .dsh-llm-wiki__tab-thumb,:where(.dsh-llm-wiki)
        .atlas-toast,:where(.dsh-llm-wiki)
        .atlas-ask-drawer,:where(.dsh-llm-wiki)
        .atlas-selection-pop,:where(.dsh-llm-wiki)
        .atlas-crossfade,:where(.dsh-llm-wiki)
        .atlas-fade-in,:where(.dsh-llm-wiki)
        .atlas-error-shake,:where(.dsh-llm-wiki)
        .atlas-counter-pop,:where(.dsh-llm-wiki)
        .atlas-spin-btn.is-spinning svg,:where(.dsh-llm-wiki)
        .atlas-feed-content.is-slide-next,:where(.dsh-llm-wiki)
        .atlas-feed-content.is-slide-prev,:where(.dsh-llm-wiki)
        .atlas-feed-content.is-flip-reveal {
          transition: none !important;
          animation: none !important;
        }
      }

      /* ==========================================================================
         苹果级统一微动效 & 辅助组件（Undo Toast / AskDrawer / TagBanner / Flip）
         ========================================================================== */

      @keyframes atlas-fade-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes atlas-fade-up {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes atlas-slide-next {
        from {
          opacity: 0;
          transform: translateX(18px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes atlas-slide-prev {
        from {
          opacity: 0;
          transform: translateX(-18px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes atlas-flip-reveal {
        from {
          opacity: 0;
          transform: scale(0.975) translateY(5px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }

      @keyframes atlas-counter-pop {
        from {
          opacity: 0.45;
          transform: translateY(5px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes atlas-error-shake {
        0%,
        100% {
          transform: translateX(0);
        }
        25% {
          transform: translateX(-3px);
        }
        75% {
          transform: translateX(3px);
        }
      }

      :where(.dsh-llm-wiki) .atlas-fade-in,:where(.dsh-llm-wiki)
      .atlas-crossfade {
        animation: atlas-fade-in var(--motion-fast) var(--ease-out) both;
      }

      :where(.dsh-llm-wiki) .atlas-feed-content.is-slide-next {
        animation: atlas-slide-next var(--motion-normal) var(--ease-spring) both;
      }

      :where(.dsh-llm-wiki) .atlas-feed-content.is-slide-prev {
        animation: atlas-slide-prev var(--motion-normal) var(--ease-spring) both;
      }

      :where(.dsh-llm-wiki) .atlas-feed-content.is-flip-reveal {
        animation: atlas-flip-reveal var(--motion-normal) var(--ease-out) both;
      }

      :where(.dsh-llm-wiki) .atlas-counter-pop {
        animation: atlas-counter-pop var(--motion-fast) var(--ease-out) both;
      }

      :where(.dsh-llm-wiki) .atlas-error-shake {
        animation: atlas-error-shake 220ms var(--ease-out);
      }

      /* 统一 BoardUI ButtonGroup（浅灰凹槽 + 纯白高对比浮起选中态，一眼可辨） */
      :where(.dsh-llm-wiki) .atlas-bui-group {
        background: var(--atlas-well);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-bui-group__item {
        background: transparent;
        color: var(--atlas-muted);
        font-weight: 500;
        transition:
          background-color var(--motion-fast) var(--ease-out),
          color var(--motion-fast) var(--ease-out),
          box-shadow var(--motion-fast) var(--ease-out),
          transform var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-bui-group__item:hover:not(.is-selected):not(:disabled) {
        color: var(--atlas-ink);
        background: color-mix(in srgb, var(--atlas-card) 52%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-bui-group__item:active:not(:disabled) {
        transform: scale(0.97);
      }

      :where(.dsh-llm-wiki) .atlas-bui-group__item.is-selected {
        background: var(--atlas-card);
        color: var(--atlas-ink);
        font-weight: 650;
        box-shadow:
          0 1px 3px rgb(16 24 40 / 0.10),
          0 0 0 1px color-mix(in srgb, var(--atlas-border-strong) 80%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-bui-group__item.is-selected svg {
        color: var(--atlas-accent);
      }

      .dsh-llm-wiki.dark .atlas-bui-group__item.is-selected {
        background: #2b2e39;
        color: #ffffff;
        box-shadow:
          0 1px 3px rgb(0 0 0 / 0.35),
          0 0 0 1px rgb(255 255 255 / 0.12);
      }

      /* 作者榜双层图例 */
      :where(.dsh-llm-wiki) .atlas-author-legend {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
        font-size: 11px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-author-legend__dots {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-author-legend__dots i {
        display: inline-block;
        width: 12px;
        height: 4px;
        border-radius: 999px;
      }

      :where(.dsh-llm-wiki) .atlas-author-legend__dots i.is-total {
        background: color-mix(in srgb, var(--atlas-accent) 42%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-author-legend__dots i.is-digested {
        background: var(--atlas-ok);
      }

      /* 降权后的回退操作（远离正向主动作，防误碰） */
      :where(.dsh-llm-wiki) .atlas-flow-card__trailing {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__demote {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 3px 7px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--atlas-muted);
        font-size: 11px;
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out), color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__demote:hover:not(:disabled) {
        background: var(--atlas-well);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-flow-card__demote:disabled {
        opacity: 0.4;
        cursor: default;
      }

      /* 知识库标签筛选可逆条 */
      :where(.dsh-llm-wiki) .atlas-tag-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 10px;
        border-radius: 10px;
        background: var(--atlas-tint);
        border: 1px solid color-mix(in srgb, var(--atlas-accent) 32%, transparent);
        animation: atlas-fade-up var(--motion-fast) var(--ease-out) both;
      }

      :where(.dsh-llm-wiki) .atlas-tag-banner__label {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        font-weight: 600;
        color: var(--atlas-accent-strong);
      }

      :where(.dsh-llm-wiki) .atlas-tag-banner__actions {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      :where(.dsh-llm-wiki) .atlas-tag-banner__btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 7px;
        border: 0;
        border-radius: 6px;
        background: var(--atlas-card);
        color: var(--atlas-ink);
        font-size: 11px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-tag-banner__btn:hover {
        background: var(--atlas-well);
      }

      :where(.dsh-llm-wiki) .atlas-tag-banner__clear {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--atlas-accent-strong);
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .atlas-tag-banner__clear:hover {
        background: color-mix(in srgb, var(--atlas-accent) 18%, transparent);
      }

      /* 全局底部非阻断 Undo Toast */
      :where(.dsh-llm-wiki) .atlas-toast-layer {
        position: fixed;
        left: 50%;
        bottom: 18px;
        transform: translateX(-50%);
        z-index: 60;
        pointer-events: none;
      }

      :where(.dsh-llm-wiki) .atlas-toast {
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        max-width: min(460px, calc(100vw - 32px));
        padding: 8px 10px 8px 12px;
        border-radius: 999px;
        background: #1c1c1f;
        color: #f9fafb;
        border: 1px solid rgb(255 255 255 / 0.12);
        box-shadow: 0 10px 28px rgb(0 0 0 / 0.24), 0 2px 6px rgb(0 0 0 / 0.14);
        font-size: 12px;
        animation: atlas-fade-up var(--motion-normal) var(--ease-spring) both;
      }

      .dsh-llm-wiki.dark .atlas-toast {
        background: #272932;
        border-color: rgb(255 255 255 / 0.16);
      }

      :where(.dsh-llm-wiki) .atlas-toast__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: 999px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-toast.is-success .atlas-toast__icon {
        background: rgb(87 180 133 / 0.22);
        color: #4ade80;
      }

      :where(.dsh-llm-wiki) .atlas-toast.is-info .atlas-toast__icon {
        background: rgb(224 123 108 / 0.22);
        color: #f0aa9b;
      }

      :where(.dsh-llm-wiki) .atlas-toast.is-warn .atlas-toast__icon {
        background: rgb(230 165 69 / 0.24);
        color: #fbbf24;
      }

      :where(.dsh-llm-wiki) .atlas-toast__msg {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-toast__action {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 3px 9px;
        border: 0;
        border-radius: 999px;
        background: rgb(255 255 255 / 0.14);
        color: #ffffff;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: background-color var(--motion-instant) var(--ease-out), transform var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-toast__action:hover {
        background: var(--atlas-accent);
      }

      :where(.dsh-llm-wiki) .atlas-toast__action:active {
        transform: scale(0.96);
      }

      :where(.dsh-llm-wiki) .atlas-toast__close {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: rgb(255 255 255 / 0.6);
        cursor: pointer;
      }

      :where(.dsh-llm-wiki) .atlas-toast__close:hover {
        background: rgb(255 255 255 / 0.12);
        color: #ffffff;
      }

      /* 统一升级 AskPanel & SelectionMenu 视觉与滑入动效 */
      :where(.dsh-llm-wiki) .atlas-ask-drawer {
        border-radius: 16px !important;
        background: var(--atlas-card) !important;
        border: 1px solid var(--atlas-border-strong) !important;
        box-shadow: var(--atlas-shadow-elevated) !important;
        animation: atlas-fade-up var(--motion-normal) var(--ease-spring) both;
      }

      :where(.dsh-llm-wiki) .atlas-ask-drawer__title {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        font-size: 13px;
        font-weight: 650;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-ask-drawer__card {
        font-size: 11.5px;
        font-weight: 400;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-ask-loading {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-selection-pop {
        border-radius: 999px !important;
        background: var(--atlas-card) !important;
        border: 1px solid var(--atlas-border-strong) !important;
        box-shadow: var(--atlas-shadow-elevated) !important;
        padding: 3px !important;
        animation: atlas-fade-up var(--motion-fast) var(--ease-spring) both;
      }

      :where(.dsh-llm-wiki) .atlas-selection-pop button {
        display: inline-flex !important;
        align-items: center;
        gap: 4px;
        border-radius: 999px !important;
        padding: 4px 10px !important;
        font-size: 12px !important;
        font-weight: 500;
      }

      :where(.dsh-llm-wiki) .atlas-selection-pop button:hover {
        background: var(--atlas-well) !important;
      }


      /* ================================================================
       * v2 方向 A：认知生长台 · 艾宾浩斯记忆曲线 · 每日干货雷达
       * 严格遵循 Warm Stone & Terracotta 60-30-10 体系，零红字焦虑
       * ================================================================ */

      :where(.dsh-llm-wiki) .atlas-growth-strip {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
      }

      @media (max-width: 1080px) {
        :where(.dsh-llm-wiki) .atlas-growth-strip {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      :where(.dsh-llm-wiki) .atlas-kpi-card--split {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 8px;
        cursor: default;
      }

      :where(.dsh-llm-wiki) .atlas-analytics-toggle {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        width: 100%;
        padding: 5px 10px;
        border-radius: 8px;
        border: 1px solid var(--atlas-border);
        background: var(--atlas-well);
        color: var(--atlas-ink-soft);
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background-color var(--motion-instant) var(--ease-out),
          color var(--motion-instant) var(--ease-out),
          border-color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-analytics-toggle:hover {
        background: var(--atlas-paper-bg);
        color: var(--atlas-ink);
        border-color: var(--atlas-border-strong);
      }

      :where(.dsh-llm-wiki) .atlas-analytics-toggle.is-open {
        background: var(--atlas-accent-soft);
        border-color: color-mix(in srgb, var(--atlas-accent) 36%, transparent);
        color: var(--atlas-accent-ink);
      }

      /* 按需展开「统计透视」抽屉（GPU-friendly grid-template-rows 过渡） */
      :where(.dsh-llm-wiki) .atlas-analytics-drawer {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        transition:
          grid-template-rows var(--motion-normal) var(--ease-spring),
          opacity var(--motion-fast) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-analytics-drawer.is-open {
        grid-template-rows: 1fr;
        opacity: 1;
      }

      :where(.dsh-llm-wiki) .atlas-analytics-drawer__inner {
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-analytics-drawer.is-open .atlas-analytics-drawer__inner {
        padding-top: 2px;
        padding-bottom: 2px;
      }

      /* 艾宾浩斯记忆柔和胶囊 */
      :where(.dsh-llm-wiki) .atlas-memory-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--atlas-well);
        color: var(--atlas-muted);
        font-size: 11px;
        font-weight: 500;
        line-height: 1.4;
      }

      :where(.dsh-llm-wiki) .atlas-memory-pill i {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-memory-pill[data-tier='anchored'] {
        color: var(--atlas-ok);
        background: color-mix(in srgb, var(--atlas-ok) 12%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-memory-pill[data-tier='fading'] {
        color: var(--atlas-accent-ink);
        background: var(--atlas-accent-soft);
      }

      /* 知识库中栏列表里的微书签阅读印记 */
      :where(.dsh-llm-wiki) .atlas-read-mark {
        display: inline-flex;
        align-items: center;
        color: var(--atlas-muted);
        opacity: 0.72;
      }

      :where(.dsh-llm-wiki) .atlas-read-mark[data-tier='anchored'] {
        color: var(--atlas-ok);
        opacity: 0.95;
      }

      :where(.dsh-llm-wiki) .atlas-read-mark[data-tier='fresh'] {
        color: var(--atlas-chart-3);
        opacity: 0.9;
      }

      :where(.dsh-llm-wiki) .atlas-read-mark[data-tier='fading'] {
        color: var(--atlas-accent);
        opacity: 0.88;
      }

      /* 每日干货雷达：跨知识库联动卡片区 */
      :where(.dsh-llm-wiki) .atlas-radar-relations {
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        background: var(--atlas-well);
        border: 1px solid var(--atlas-border);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-relations__head {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--atlas-accent-ink);
      }

      :where(.dsh-llm-wiki) .atlas-radar-relations__list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-relation-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        line-height: 1.5;
      }

      :where(.dsh-llm-wiki) .atlas-radar-relation-reason {
        color: var(--atlas-muted);
        font-size: 11.5px;
      }

      /* 雷达空态 & 订阅源管理 */
      :where(.dsh-llm-wiki) .atlas-radar-empty {
        flex: 1;
        min-height: 220px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 8px;
        padding: 20px 24px;
        border-radius: 14px;
        background: var(--atlas-paper-bg);
        border: 1px dashed var(--atlas-border-strong);
      }

      :where(.dsh-llm-wiki) .atlas-radar-empty__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: var(--atlas-accent-soft);
        color: var(--atlas-accent-ink);
      }

      :where(.dsh-llm-wiki) .atlas-radar-empty__title {
        font-size: 14px;
        font-weight: 650;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-radar-empty__hint {
        margin: 0;
        max-width: 400px;
        font-size: 12px;
        line-height: 1.6;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-radar-empty__meta {
        margin: 0;
        font-size: 11px;
        color: var(--atlas-muted);
        opacity: 0.85;
      }

      :where(.dsh-llm-wiki) .atlas-radar-sources {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: 14px;
        background: var(--atlas-paper-bg);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-sources__bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-select {
        padding: 2px 6px;
        border-radius: 6px;
        border: 1px solid var(--atlas-border-strong);
        background: var(--atlas-card);
        color: var(--atlas-ink);
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-source-list {
        list-style: none;
        margin: 0;
        padding: 0;
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 160px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-source-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 8px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-source-del {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        background: transparent;
        color: var(--atlas-muted);
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out), color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-radar-source-del:hover {
        background: var(--atlas-well);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-radar-add-form {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding-top: 6px;
        border-top: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-input {
        flex: 1 1 130px;
        min-width: 0;
        padding: 5px 8px;
        border-radius: 7px;
        border: 1px solid var(--atlas-border-strong);
        background: var(--atlas-card);
        color: var(--atlas-ink);
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-input.is-url {
        flex: 2 1 200px;
      }

      @media (prefers-reduced-motion: reduce) {
        :where(.dsh-llm-wiki) .atlas-analytics-drawer {
          transition: none;
        }
      }


      /* ================================================================
       * v2.1 全宽沉浸精读主舞台 + 雷达 2 列编辑台 + 统计透视收纳标签阵
       * ================================================================ */

      :where(.dsh-llm-wiki) .atlas-home__hero.is-fullwidth {
        grid-template-columns: minmax(0, 1fr);
      }

      /* 严格控制主舞台高度，确保一屏同时容纳「每日干货主舞台 + 行业脉动滚动条 + 4 卡成长条」 */
      :where(.dsh-llm-wiki) .atlas-home__hero.is-fullwidth .atlas-feed-card {
        height: 428px;
        min-height: 400px;
        max-height: 438px;
      }

      :where(.dsh-llm-wiki) .atlas-home__hero.is-fullwidth .atlas-feed-stage {
        min-height: 0;
      }

      :where(.dsh-llm-wiki) .atlas-home__hero.is-fullwidth .atlas-feed-scroller {
        padding: 16px 20px 22px;
      }

      :where(.dsh-llm-wiki) .atlas-editorial-split {
        display: grid;
        grid-template-columns: minmax(0, 1.55fr) minmax(250px, 1fr);
        gap: 22px;
        align-items: start;
      }

      @media (max-width: 860px) {
        :where(.dsh-llm-wiki) .atlas-editorial-split {
          grid-template-columns: minmax(0, 1fr);
          gap: 14px;
        }
      }

      :where(.dsh-llm-wiki) .atlas-editorial-main {
        display: flex;
        flex-direction: column;
        gap: 13px;
        min-width: 0;
      }

      :where(.dsh-llm-wiki) .atlas-editorial-aside {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }

      :where(.dsh-llm-wiki) .atlas-feed-item-title.is-editorial {
        font-size: 19px;
        line-height: 1.42;
        letter-spacing: -0.015em;
        margin: 0;
      }

      :where(.dsh-llm-wiki) .atlas-problem-callout {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 10px 13px;
        border-radius: 10px;
        border-left: 3px solid var(--atlas-accent);
        background: var(--atlas-well);
      }

      :where(.dsh-llm-wiki) .atlas-problem-callout__label {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        font-weight: 650;
        letter-spacing: 0.02em;
        color: var(--atlas-accent-ink);
      }

      :where(.dsh-llm-wiki) .atlas-problem-callout__text {
        margin: 0;
        font-size: 13px;
        line-height: 1.62;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-feed-bullets.is-editorial {
        gap: 10px;
        font-size: 13.5px;
        line-height: 1.72;
      }

      :where(.dsh-llm-wiki) .atlas-radar-relations.is-sidebar {
        margin-top: 0;
        padding: 13px 14px;
        gap: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-relation-card {
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-relation-card .atlas-radar-relation-reason {
        margin: 0;
        font-size: 12px;
        line-height: 1.55;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-radar-spec-note {
        padding: 8px 12px;
        border-radius: 8px;
        background: transparent;
        border: 1px dashed var(--atlas-border-strong);
        font-size: 11.5px;
        line-height: 1.55;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-radar-spec-note strong {
        color: var(--atlas-ink-soft);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-radar-sources {
        min-height: 350px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-source-list {
        max-height: 230px;
      }

      /* 统计透视抽屉：上方宽幅高频标签阵 + 下方 3 张 Bento 图表 */
      :where(.dsh-llm-wiki) .atlas-analytics-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      :where(.dsh-llm-wiki) .atlas-analytics-matrix-wrap .atlas-matrix-card {
        height: 232px;
        min-height: 232px;
      }

      /* ================================================================
       * v2.3 方案 A 每日干货双栏精读台 + 行业脉动横滚条 + 精修正文决策页
       * ================================================================ */

      :where(.dsh-llm-wiki) .atlas-radar-desk {
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1;
        min-height: 0;
      }

      :where(.dsh-llm-wiki) .atlas-radar-desk__bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-radar-date {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 2px;
        border-radius: 10px;
        background: var(--atlas-well);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-date__btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        color: var(--atlas-ink-soft);
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out), color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-radar-date__btn:hover:not(:disabled) {
        background: var(--atlas-card);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-radar-date__btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }

      :where(.dsh-llm-wiki) .atlas-radar-date__select {
        appearance: none;
        border: 0;
        background: transparent;
        color: var(--atlas-ink);
        font-size: 12px;
        font-weight: 600;
        padding: 3px 8px;
        cursor: pointer;
      }

      /* 左 32% 极简标题目录 + 右 68% shawn. 质感单卡 */
      :where(.dsh-llm-wiki) .atlas-radar-split {
        display: grid;
        grid-template-columns: minmax(210px, 32%) minmax(0, 1fr);
        gap: 12px;
        flex: 1;
        min-height: 0;
      }

      @media (max-width: 820px) {
        :where(.dsh-llm-wiki) .atlas-radar-split {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      :where(.dsh-llm-wiki) .atlas-radar-split__list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-height: 0;
        overflow-y: auto;
        padding: 6px;
        border-radius: 14px;
        background: var(--atlas-well);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
        width: 100%;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid transparent;
        text-align: left;
        cursor: pointer;
        transition:
          background-color var(--motion-instant) var(--ease-out),
          border-color var(--motion-instant) var(--ease-out),
          box-shadow var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item:hover {
        background: color-mix(in srgb, var(--atlas-card) 72%, transparent);
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item.is-selected {
        background: var(--atlas-card);
        border-color: var(--atlas-border-strong);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item.is-processed {
        opacity: 0.56;
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item__title {
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.42;
        color: var(--atlas-ink);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item.is-selected .atlas-radar-toc-item__title {
        color: var(--atlas-accent-ink);
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item__meta {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        color: var(--atlas-muted);
        min-width: 0;
      }

      :where(.dsh-llm-wiki) .atlas-radar-toc-item__dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: var(--atlas-accent);
        margin-left: auto;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-radar-split__stage {
        display: flex;
        flex-direction: column;
        min-height: 0;
        min-width: 0;
        border-radius: 14px;
        background: var(--atlas-paper-bg);
        border: 1px solid var(--atlas-border);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-radar-preview-content {
        display: flex;
        flex-direction: column;
        gap: 13px;
        max-width: 68ch;
      }

      :where(.dsh-llm-wiki) .atlas-radar-preview-guide {
        margin: 0;
        font-size: 14px;
        line-height: 1.78;
        color: var(--atlas-ink-soft);
      }

      :where(.dsh-llm-wiki) .atlas-feed-scroller.is-radar-preview {
        padding: 18px 22px 24px;
      }

      /* 非知识类「行业脉动横滚条」（36px 暖石细栏 + 左右羽化遮罩） */
      :where(.dsh-llm-wiki) .atlas-ticker {
        height: 36px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 10px 0 12px;
        border-radius: 11px;
        border: 1px solid var(--atlas-border);
        background: var(--atlas-card);
        box-shadow: var(--atlas-shadow-card);
        font-size: 12px;
        color: var(--atlas-ink-soft);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .atlas-ticker__badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 8px;
        border-radius: 999px;
        background: var(--atlas-accent-soft);
        color: var(--atlas-accent-ink);
        font-size: 11px;
        font-weight: 650;
        white-space: nowrap;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-ticker__window {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        mask-image: linear-gradient(90deg, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
        -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
      }

      :where(.dsh-llm-wiki) .atlas-ticker__track {
        display: flex;
        width: max-content;
        animation: atlas-ticker-scroll 78s linear infinite;
      }

      :where(.dsh-llm-wiki) .atlas-ticker__set {
        display: flex;
        align-items: center;
        gap: 26px;
        padding-right: 26px;
        white-space: nowrap;
      }

      :where(.dsh-llm-wiki) .atlas-ticker__item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--atlas-ink-soft);
        text-decoration: none;
        transition: color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-ticker__item:hover {
        color: var(--atlas-accent-ink);
      }

      :where(.dsh-llm-wiki) .atlas-ticker__cat {
        font-style: normal;
        font-size: 10.5px;
        font-weight: 600;
        padding: 1px 6px;
        border-radius: 999px;
        background: var(--atlas-well);
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-ticker__cat[data-cat='ai-models'] {
        color: var(--atlas-accent-ink);
        background: var(--atlas-accent-soft);
      }

      :where(.dsh-llm-wiki) .atlas-ticker__empty {
        flex: 1;
        min-width: 0;
        font-size: 11.5px;
        color: var(--atlas-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :where(.dsh-llm-wiki) .atlas-ticker__controls {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        flex: none;
      }

      :where(.dsh-llm-wiki) .atlas-ticker__ctrl {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        color: var(--atlas-muted);
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out), color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-ticker__ctrl:hover {
        background: var(--atlas-well);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-ticker:hover .atlas-ticker__track,:where(.dsh-llm-wiki)
      .atlas-ticker.is-paused .atlas-ticker__track {
        animation-play-state: paused;
      }

      @keyframes atlas-ticker-scroll {
        to {
          transform: translateX(-50%);
        }
      }

      /* 正文精读与决策页（统一 Warm Stone & Terracotta 精致视觉） */
      :where(.dsh-llm-wiki) .atlas-reader {
        display: flex;
        flex-direction: column;
        gap: 18px;
        color: var(--atlas-ink);
        padding-bottom: 32px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-reader__meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-reader__links {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__title {
        margin: 0;
        font-size: 24px;
        font-weight: 700;
        line-height: 1.38;
        letter-spacing: -0.02em;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-reader__orig-title {
        margin: -10px 0 0;
        font-size: 13px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-reader__decision {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 18px 20px;
        border-radius: 16px;
        border: 1px solid var(--atlas-border);
        background: var(--atlas-card);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-reader__decision-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__decision-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 650;
        color: var(--atlas-accent-ink);
      }

      :where(.dsh-llm-wiki) .atlas-reader__actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__reason,:where(.dsh-llm-wiki)
      .atlas-reader__summary {
        margin: 0;
        font-size: 13.5px;
        line-height: 1.72;
        color: var(--atlas-ink-soft);
      }

      :where(.dsh-llm-wiki) .atlas-reader__reason strong {
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-reader__analysis {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding-top: 10px;
        border-top: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-reader__relations {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__rel-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 7px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--atlas-well);
        font-size: 12.5px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__rel-reason {
        color: var(--atlas-muted);
        font-size: 12px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__muted {
        margin: 0;
        font-size: 12.5px;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-reader__layout {
        display: grid;
        grid-template-columns: 200px minmax(0, 1fr);
        gap: 28px;
        align-items: start;
      }

      :where(.dsh-llm-wiki) .atlas-reader__layout.no-toc {
        display: block;
        max-width: 820px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__toc {
        position: sticky;
        top: 16px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 72vh;
        overflow-y: auto;
        padding: 12px;
        border-radius: 12px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-reader__toc-title {
        font-size: 11.5px;
        font-weight: 650;
        color: var(--atlas-muted);
        padding: 2px 6px 6px;
      }

      :where(.dsh-llm-wiki) .atlas-reader__toc-btn {
        text-align: left;
        padding: 5px 8px;
        border-radius: 7px;
        font-size: 12px;
        line-height: 1.45;
        color: var(--atlas-muted);
        cursor: pointer;
        transition: background-color var(--motion-instant) var(--ease-out), color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .atlas-reader__toc-btn:hover {
        background: var(--atlas-well);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-reader__toc-btn.is-active {
        background: var(--atlas-accent-soft);
        color: var(--atlas-accent-ink);
        font-weight: 600;
      }

      :where(.dsh-llm-wiki) .atlas-reader__body {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 22px 26px;
        border-radius: 16px;
        background: var(--atlas-card);
        border: 1px solid var(--atlas-border);
        box-shadow: var(--atlas-shadow-card);
      }

      :where(.dsh-llm-wiki) .atlas-reader__guide-box {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px 14px;
        border-radius: 10px;
        background: var(--atlas-paper-bg);
        border: 1px solid var(--atlas-border);
      }

      :where(.dsh-llm-wiki) .atlas-reader__guide-box p {
        margin: 0;
        font-size: 14px;
        line-height: 1.75;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-reader__guide-label {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11.5px;
        font-weight: 650;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-reader__lang-bar {
        display: flex;
        align-items: center;
      }

      :where(.dsh-llm-wiki) .atlas-reader__markdown {
        font-size: 14.5px;
        line-height: 1.85;
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .atlas-reader__external-note {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        padding: 14px 16px;
        border-radius: 12px;
        background: var(--atlas-well);
        font-size: 13px;
        line-height: 1.65;
        color: var(--atlas-muted);
      }

      :where(.dsh-llm-wiki) .atlas-reader__external-note p {
        margin: 0;
      }

      @media (max-width: 820px) {
        :where(.dsh-llm-wiki) .atlas-reader__layout {
          display: block;
        }
        :where(.dsh-llm-wiki) .atlas-reader__toc {
          position: static;
          max-height: 160px;
          margin-bottom: 16px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :where(.dsh-llm-wiki) .atlas-ticker__window {
          overflow-x: auto;
          mask-image: none;
          -webkit-mask-image: none;
        }
        :where(.dsh-llm-wiki) .atlas-ticker__track {
          animation: none;
        }
        :where(.dsh-llm-wiki) .atlas-ticker__set[aria-hidden='true'] {
          display: none;
        }
      }

      @media (prefers-reduced-motion: no-preference) {
        :where(.dsh-llm-wiki) .atlas-reader {
          animation: atlas-reader-enter 180ms var(--ease-out) both;
        }
        @keyframes atlas-reader-enter {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      }


      /* ================================================================
       * Markdown 图片块与带复制键的代码块（雷达正文页 & 知识库通用）
       * ================================================================ */

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-figure {
        margin: 16px 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-img-link {
        display: block;
        max-width: 100%;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid var(--atlas-border);
        background: var(--atlas-paper-bg);
        box-shadow: var(--atlas-shadow-card);
        transition: border-color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-img-link:hover {
        border-color: var(--atlas-border-strong);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-img {
        display: block;
        max-width: 100%;
        height: auto;
        margin: 0 auto;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-figcaption {
        font-size: 12px;
        color: var(--atlas-muted);
        text-align: center;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-codeblock {
        margin: 14px 0;
        border-radius: 12px;
        border: 1px solid var(--atlas-border);
        background: var(--atlas-paper-bg);
        overflow: hidden;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-codehead {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 12px;
        border-bottom: 1px solid var(--atlas-border);
        background: var(--atlas-well);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-codelang {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--atlas-muted);
        text-transform: lowercase;
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-copy {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border-radius: 7px;
        border: 1px solid var(--atlas-border);
        background: var(--atlas-card);
        color: var(--atlas-ink-soft);
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background-color var(--motion-instant) var(--ease-out),
          color var(--motion-instant) var(--ease-out),
          border-color var(--motion-instant) var(--ease-out);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-copy:hover {
        border-color: var(--atlas-border-strong);
        color: var(--atlas-ink);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-copy.is-copied {
        border-color: color-mix(in srgb, var(--atlas-ok) 45%, transparent);
        background: color-mix(in srgb, var(--atlas-ok) 12%, transparent);
        color: var(--atlas-ok);
      }

      :where(.dsh-llm-wiki) .dsh-llm-wiki__md-codeblock .dsh-llm-wiki__md-pre {
        margin: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        padding: 14px 16px;
        overflow-x: auto;
      }
      `;

      // src/app-shell.tsx
      var TABS = [
        { id: "dashboard", labelKey: "tab.dashboard", Icon: M3 },
        { id: "vault", labelKey: "tab.vault", Icon: $0 }
      ];
      var THEME_STORAGE_KEY = "dsh-llm-wiki:theme";
      function readStoredTheme() {
        try {
          const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
          if (raw === "light" || raw === "dark" || raw === "auto") return raw;
        } catch {
        }
        return "auto";
      }
      function parseOpaqueLuminance(color) {
        const match = color.match(/rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)/);
        if (!match) return null;
        const alpha = match[4] !== void 0 ? Number(match[4]) : 1;
        if (alpha < 0.1) return null;
        return (0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3])) / 255;
      }
      function useHostDarkMode(rootRef) {
        const [dark, setDark] = import_react40.default.useState(false);
        import_react40.default.useEffect(() => {
          const check = () => {
            const html = document.documentElement;
            const body = document.body;
            const attrTheme = html.getAttribute("data-theme") || body?.getAttribute("data-theme") || html.getAttribute("data-color-scheme") || "";
            if (/dark/i.test(attrTheme) || html.classList.contains("dark") || body?.classList.contains("dark")) {
              setDark(true);
              return;
            }
            if (/light/i.test(attrTheme)) {
              setDark(false);
              return;
            }
            let node = rootRef.current?.parentElement ?? body ?? html;
            while (node) {
              const lum = parseOpaqueLuminance(window.getComputedStyle(node).backgroundColor);
              if (lum !== null) {
                setDark(lum < 0.45);
                return;
              }
              node = node.parentElement;
            }
            setDark(false);
          };
          check();
          const observer = new MutationObserver(check);
          observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class", "data-theme", "data-color-scheme", "style"]
          });
          if (document.body) {
            observer.observe(document.body, {
              attributes: true,
              attributeFilter: ["class", "data-theme", "style"]
            });
          }
          return () => observer.disconnect();
        }, [rootRef]);
        return dark;
      }
      function AppShellPage(props) {
        const t2 = props?.t ?? ((key) => key);
        const rootRef = import_react40.default.useRef(null);
        const searchInputRef = import_react40.default.useRef(null);
        const tabsWrapRef = import_react40.default.useRef(null);
        const tabRefs = import_react40.default.useRef({});
        const hostDark = useHostDarkMode(rootRef);
        const [themePref, setThemePref] = import_react40.default.useState(
          () => typeof window !== "undefined" ? readStoredTheme() : "auto"
        );
        const isDark = themePref === "auto" ? hostDark : themePref === "dark";
        const toggleTheme = import_react40.default.useCallback(() => {
          setThemePref((cur) => {
            const currentlyDark = cur === "auto" ? hostDark : cur === "dark";
            const next = currentlyDark ? "light" : "dark";
            try {
              window.localStorage.setItem(THEME_STORAGE_KEY, next);
            } catch {
            }
            return next;
          });
        }, [hostDark]);
        const [tab, setTab] = import_react40.default.useState("dashboard");
        const [thumb, setThumb] = import_react40.default.useState(null);
        const [search, setSearch] = import_react40.default.useState("");
        const [externalQuery, setExternalQuery] = import_react40.default.useState("");
        const [activeTag, setActiveTag] = import_react40.default.useState(null);
        const [openRelPath, setOpenRelPath] = import_react40.default.useState(null);
        const [openSectionDir, setOpenSectionDir] = import_react40.default.useState(null);
        const [nonce, setNonce] = import_react40.default.useState(0);
        const [refreshing, setRefreshing] = import_react40.default.useState(false);
        const [askRequest, setAskRequest] = import_react40.default.useState(null);
        const [toast, setToast] = import_react40.default.useState(null);
        const toastIdRef = import_react40.default.useRef(1);
        const showToast = import_react40.default.useCallback((next) => {
          toastIdRef.current += 1;
          setToast({ ...next, id: toastIdRef.current });
        }, []);
        const stats = useVaultStats(nonce);
        import_react40.default.useLayoutEffect(() => {
          const measure = () => {
            const btn = tabRefs.current[tab];
            if (!btn) return;
            setThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
          };
          measure();
          const wrap = tabsWrapRef.current;
          if (!wrap || typeof ResizeObserver === "undefined") return;
          const ro = new ResizeObserver(measure);
          ro.observe(wrap);
          return () => ro.disconnect();
        }, [tab]);
        import_react40.default.useEffect(() => {
          const onKeyDown = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
              event.preventDefault();
              searchInputRef.current?.focus();
              searchInputRef.current?.select();
            }
          };
          window.addEventListener("keydown", onKeyDown);
          return () => window.removeEventListener("keydown", onKeyDown);
        }, []);
        import_react40.default.useEffect(() => {
          if (!search.trim()) {
            setExternalQuery("");
            setActiveTag(null);
            return;
          }
          const timer = window.setTimeout(() => {
            setExternalQuery(search.trim());
            setTab("vault");
          }, 300);
          return () => window.clearTimeout(timer);
        }, [search]);
        const bump = import_react40.default.useCallback(() => setNonce((value) => value + 1), []);
        const refresh = import_react40.default.useCallback(async () => {
          setRefreshing(true);
          try {
            await postVaultRefresh();
            showToast({ tone: "info", message: "知识库索引已同步刷新" });
          } catch {
          } finally {
            bump();
            setRefreshing(false);
          }
        }, [bump, showToast]);
        const jumpTo = import_react40.default.useCallback((next) => {
          setTab(next);
          tabRefs.current[next]?.focus();
        }, []);
        function onTabKeyDown(event) {
          const index = TABS.findIndex((entry) => entry.id === tab);
          let next;
          if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
          else if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = TABS.length - 1;
          else return;
          event.preventDefault();
          const nextId = TABS[next].id;
          setTab(nextId);
          tabRefs.current[nextId]?.focus();
        }
        return /* @__PURE__ */ import_react40.default.createElement("div", { ref: rootRef, className: `dsh-llm-wiki${isDark ? " dark" : ""}` }, /* @__PURE__ */ import_react40.default.createElement("style", null, styles_default), /* @__PURE__ */ import_react40.default.createElement("header", { className: "dsh-llm-wiki__header" }, /* @__PURE__ */ import_react40.default.createElement(
          "nav",
          {
            ref: tabsWrapRef,
            className: "dsh-llm-wiki__tabs",
            role: "tablist",
            "aria-label": t2("panel.title")
          },
          thumb && /* @__PURE__ */ import_react40.default.createElement(
            "span",
            {
              className: "dsh-llm-wiki__tab-thumb",
              "aria-hidden": "true",
              style: {
                transform: `translateX(${thumb.left}px)`,
                width: `${thumb.width}px`
              }
            }
          ),
          TABS.map(({ id, labelKey, Icon }) => /* @__PURE__ */ import_react40.default.createElement(
            "button",
            {
              key: id,
              type: "button",
              role: "tab",
              id: `dsh-llm-wiki-tab-${id}`,
              ref: (element) => {
                tabRefs.current[id] = element;
              },
              "aria-selected": tab === id,
              "aria-controls": `dsh-llm-wiki-panel-${id}`,
              tabIndex: tab === id ? 0 : -1,
              className: `dsh-llm-wiki__tab${tab === id ? " is-active" : ""}`,
              onClick: () => setTab(id),
              onKeyDown: onTabKeyDown
            },
            /* @__PURE__ */ import_react40.default.createElement(Icon, { className: "size-3.5 shrink-0", "aria-hidden": true }),
            /* @__PURE__ */ import_react40.default.createElement("span", null, t2(labelKey))
          ))
        ), /* @__PURE__ */ import_react40.default.createElement("div", { className: "dsh-llm-wiki__search-slot" }, /* @__PURE__ */ import_react40.default.createElement("div", { className: "atlas-header-search" }, /* @__PURE__ */ import_react40.default.createElement(pv, { className: "atlas-header-search__icon size-3.5", "aria-hidden": true }), /* @__PURE__ */ import_react40.default.createElement(
          "input",
          {
            ref: searchInputRef,
            type: "search",
            className: "atlas-header-search__input",
            value: search,
            placeholder: t2("vault.searchAll"),
            "aria-label": t2("vault.searchAll"),
            onChange: (event) => setSearch(event.target.value)
          }
        ), search ? /* @__PURE__ */ import_react40.default.createElement(
          "button",
          {
            type: "button",
            className: "atlas-header-search__clear",
            "aria-label": "清空搜索",
            onClick: () => {
              setSearch("");
              setExternalQuery("");
              setActiveTag(null);
              searchInputRef.current?.focus();
            }
          },
          /* @__PURE__ */ import_react40.default.createElement(P7, { className: "size-3.5", "aria-hidden": true })
        ) : /* @__PURE__ */ import_react40.default.createElement("span", { className: "atlas-header-search__kbd", "aria-hidden": "true" }, /* @__PURE__ */ import_react40.default.createElement(Kbd, null, "⌘K")))), /* @__PURE__ */ import_react40.default.createElement("div", { className: "dsh-llm-wiki__actions" }, /* @__PURE__ */ import_react40.default.createElement(
          IconButton,
          {
            size: "small",
            icon: isDark ? QN : $h,
            "aria-label": isDark ? "切换日间模式" : "切换夜间模式",
            title: isDark ? "切换日间模式" : "切换夜间模式",
            className: "atlas-theme-btn",
            onClick: toggleTheme
          }
        ), /* @__PURE__ */ import_react40.default.createElement(
          IconButton,
          {
            size: "small",
            icon: dZ,
            "aria-label": t2("state.refresh"),
            title: t2("state.refresh"),
            className: refreshing ? "atlas-spin-btn is-spinning" : "atlas-spin-btn",
            onClick: refresh,
            disabled: refreshing
          }
        ))), /* @__PURE__ */ import_react40.default.createElement("div", { className: "dsh-llm-wiki__viewport" }, /* @__PURE__ */ import_react40.default.createElement(
          "div",
          {
            id: "dsh-llm-wiki-panel-dashboard",
            role: "tabpanel",
            "aria-labelledby": "dsh-llm-wiki-tab-dashboard",
            className: `dsh-llm-wiki__body is-home${tab !== "dashboard" ? " is-hidden" : ""}`,
            hidden: tab !== "dashboard"
          },
          /* @__PURE__ */ import_react40.default.createElement(
            DashboardTab,
            {
              t: t2,
              state: stats.state,
              busy: stats.busy,
              refreshNonce: nonce,
              onRetry: stats.reload,
              onOpenDoc: (relPath) => {
                setOpenRelPath(relPath);
                setActiveTag(null);
                jumpTo("vault");
              },
              onOpenSection: (dir) => {
                setOpenSectionDir(dir);
                setActiveTag(null);
                jumpTo("vault");
              },
              onSearchTag: (tagQuery) => {
                setSearch(tagQuery);
                setExternalQuery(tagQuery);
                setActiveTag(tagQuery);
                setOpenSectionDir("all");
                jumpTo("vault");
              },
              onAsk: (request2) => setAskRequest(request2),
              onChanged: bump,
              onToast: showToast
            }
          )
        ), /* @__PURE__ */ import_react40.default.createElement(
          "div",
          {
            id: "dsh-llm-wiki-panel-vault",
            role: "tabpanel",
            "aria-labelledby": "dsh-llm-wiki-tab-vault",
            className: `dsh-llm-wiki__body${tab !== "vault" ? " is-hidden" : ""}`,
            hidden: tab !== "vault"
          },
          /* @__PURE__ */ import_react40.default.createElement(
            VaultTab,
            {
              t: t2,
              isTabActive: tab === "vault",
              telemetryDocs: stats.state.status === "ready" ? stats.state.data.telemetryDocs : void 0,
              refreshNonce: nonce,
              externalQuery,
              activeTag,
              onClearTag: () => {
                setSearch("");
                setExternalQuery("");
                setActiveTag(null);
              },
              onBackHome: () => jumpTo("dashboard"),
              askRequest,
              onCloseAsk: () => setAskRequest(null),
              onApplyAsk: () => setAskRequest(null),
              onAsk: (request2) => setAskRequest(request2),
              onDigestChanged: bump,
              onToast: showToast,
              openRelPath,
              onOpenConsumed: () => setOpenRelPath(null),
              openSectionDir,
              onOpenSectionConsumed: () => setOpenSectionDir(null)
            }
          )
        )), tab === "dashboard" && askRequest?.initialAsk && /* @__PURE__ */ import_react40.default.createElement(
          AskPanel,
          {
            t: t2,
            request: askRequest,
            onClose: () => setAskRequest(null),
            onApply: () => setAskRequest(null)
          }
        ), /* @__PURE__ */ import_react40.default.createElement(SelectionMenu, { t: t2, onSelect: (request2) => setAskRequest(request2) }), /* @__PURE__ */ import_react40.default.createElement(AtlasToast, { toast, onDismiss: () => setToast(null) }));
      }

      // src/entry.tsx
      var NS = "dsh-llm-wiki";
      var PANEL_KEY = "llm-wiki";
      var inject = ["slots", "locale"];
      function apply(ctx) {
        const { meta: _zh, ...zhDict } = zh_default;
        const { meta: _en, ...enDict } = en_default;
        ctx.effect(() => ctx.locale.register(NS, "zh", zhDict));
        ctx.effect(() => ctx.locale.register(NS, "en", enDict));
        const t2 = ctx.locale.bind(NS);
        const ask = (prompt) => {
          const workspace = typeof ctx.get === "function" ? ctx.get("uiWorkspace") : void 0;
          if (!workspace || typeof workspace.startSession !== "function") return false;
          workspace.startSession(void 0, { prompt, whenDraftExists: "append" });
          return true;
        };
        ctx.slots.inject(
          "main",
          () => ctx.slots.register(
            { name: "main", key: PANEL_KEY, locale: NS, inject: () => ({ ask }) },
            AppShellPage
          )
        );
        ctx.slots.inject(
          "sidebar.panellist",
          () => ctx.slots.register(
            {
              name: "sidebar.panellist",
              id: PANEL_KEY,
              order: 20,
              label: () => t2("panel.title")
            },
            WorkbenchIcon
          )
        );
      }

    })(module, exports, require);
    return module.exports;
  },
});

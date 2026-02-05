# ultrawide-scale-fit

带鱼屏（超宽屏）适配示例工程：以 **2500×1080** 作为外层容器尺寸，通过缩放/居中保证在不同分辨率下展示一致，并保留 **1920×1080** 的“安全内容区”用于放置核心 UI。

## 预览与运行

- 直接用浏览器打开 `index.html` 即可预览
- 页面包含纵向滚动的分屏切换（Swiper），顶部导航可跳转到对应分屏

## 技术栈 / 依赖

- HTML / CSS / JavaScript
- jQuery `3.7.1`（CDN）
- Swiper `8.3.0`（CDN）

## 目录结构

```text
.
├── index.html
├── css
│   ├── index.css
└── js
    ├── index.js
```
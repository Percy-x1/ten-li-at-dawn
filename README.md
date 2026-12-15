# 十里桃林 · 桃溪春晓

[进入桃林](https://percy-x1.github.io/ten-li-at-dawn/)

![桃溪春晓实时画面](preview.jpg)

沿着青石路走过拱桥，或在溪边开启 86 秒的电影巡游。场景由 Three.js 实时渲染，初次打开需要加载约 16 MB 资源，并生成桃树和计算间接光。请使用支持 WebGL 2 与浮点颜色缓冲的浏览器，开启硬件加速。

## 如何漫游

- 按 W、A、S、D 移动，拖动鼠标环视。触屏用左下角摇杆移动，在右侧滑动环视。
- 按 C 或点击「电影巡游」自动游览，按 V 切换飞行，按 E 上升、Q 下降。
- 按 G 切换画质或跳转到观景点，移动设备建议选择「流畅」。
- 按 M 开关环境音，按 F 全屏，按 H 隐藏界面，按 R 返回花径。

## 站点与素材

此仓库保存 GitHub Pages 静态发布文件。可在仓库根目录运行 `python3 -m http.server 8080`，打开 [本地预览](http://localhost:8080/)。

- [Three.js](https://threejs.org/) 采用 [MIT 许可](assets/THREE-LICENSE.txt)。
- 题字采用 [Ma Shan Zheng](https://fonts.google.com/specimen/Ma+Shan+Zheng) 字体子集，见 [SIL Open Font License](assets/OFL.txt)。
- HDR 环境光源自 Greg Zaal 的 [Spruit Sunrise](https://polyhaven.com/a/spruit_sunrise)，由 Poly Haven 以 CC0 提供。

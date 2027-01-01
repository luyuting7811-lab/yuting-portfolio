# 卢雨婷的作品集设计系统

[在浏览器试用](https://luyuting7811-lab.github.io/yuting-portfolio/design/) · [Figma 变量](design/LYT.tokens.json) · [共用 CSS](assets/tokens.css)

## 阅读顺序

先看 Reefline 的选品交互，接着看产品设计、海外数字营销、品牌策划和视觉影像。首页按专业方向分节。每节内部以相近明度和色温排序，跨色域的图通过留白和构图分隔。点击目录可以一次看到全部项目。

## 封面与背景

背景使用 Mist，标题使用 Deep。首页延续 Reefline 的海水色。产品和品牌用浅色托起玻璃小景，营销用深海色衬托原型中的数据和选题，影像用角色、时长和播放标记。每个物件的比例各自校正，中文标题和副标题沿同一基线对齐。小景由 AI 生成，仅作为封面，原作品在详情页展示。

SHEIN O1 的格阵取自公开版默认演示。每列 25 个方格，60 列共 1,500 件模拟商品。亮色代表放行，904 件占 60.3%。数据仅用于交互演示。页面缩略图保留图形，数据切换在作品内完成。

## 自动布局与网格

桌面内容最大宽度 1280 px，封面区按六列等宽轨道排布。主图占六列，常规作品占两列，宽幅作品占三列。761–1050 px 收紧边距并增加竖向空间。551–760 px 使用两列，三个作品中的最后一个跨两列。550 px 及以下单列，标题贴近图像下缘。Little Loop 位于海外数字营销第二位，深青底与同组卡片共用标题和信息布局，右侧将线碗与图解叠放，左侧用一段线迹呼应钩织主题。

在 Figma 里可以把页面设为纵向 Auto Layout，把标题行设为横向，按钮尺寸用 Hug contents，图像区域用 Fill container。主图、单项和宽幅预览做成同一个组件的三个尺寸变体。把 LYT.tokens.json 导入变量面板，即可使用界面色、尺寸、字族和时间变量。字体文件需独立安装，网站使用本地子集。

## 文字与组件

| 角色 | 字体和行为 |
| --- | --- |
| 品牌标题 | Source Serif 4 可变正体和斜体，按容器宽度缩放 |
| 操作和数字 | Geist，进度与页码使用等宽数字 |
| 中文标题和按钮 | Noto Sans SC 界面字形子集，缺字按平台中文字体回退 |
| 长文 | 英文稿用 Source Serif 4，中文用系统正文字体，单行约 68 个拉丁字符 |
| 项目封面 | 默认显示主视觉和名称。悬停时主体轻抬，键盘聚焦显示描边，按下轻微缩放 |
| 搜索与筛选 | 分类按钮使用 aria-pressed。点击目录可直接搜索。支持空结果、清空、回车打开、Esc 关闭 |
| 作品阅读 | 加载期间保留当前画面，作品就绪后直接进入。慢加载可重试或单开，返回时保留原分类和位置。工具栏聚焦时，可用左右方向键切换作品 |
| 动效 | 交互约 230 ms。悬停时主体轻抬，减少动态效果偏好会关闭动画 |

## 参考与许可

[Apple App Store Today](https://apps.apple.com/us/iphone/today) 的专题与合集层级用于规划阅读顺序。首页基于 [Astro Portfolio 的 Grid 和 PortfolioPreview](https://github.com/withastro/astro/tree/28d9f3450e121d9a8656df593c9e5519c06ce93e/examples/portfolio/src/components) 改写为可直接部署的静态结构，[MIT 许可](assets/astro-LICENSE.txt) 随仓库提供。未引入 Astro 运行环境。

[Adobe Source Serif](https://github.com/adobe-fonts/source-serif) · [Geist](https://github.com/vercel/geist-font) · [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) · [Figma 自动布局](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma) · [组件变体](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants) · [变量格式](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/)

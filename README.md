# 荣记五金 · 装箱计算器

[打开计算器](https://infr025t.github.io/rongji-packing/) ｜ [下载单文件网页](https://raw.githubusercontent.com/infr025t/rongji-packing/main/docs/index.html)

《东莞 2003》第二集《第二十二箱》里的 H-17 铰链装箱计算器。输入订单数量（对）和每箱上限（只），勾选或取消「左右分装」，就能看到总箱数和每个尾箱的数量。

一对铰链有一只左件和一只右件。以每箱最多装 100 只为例，1,050 对混装刚好装满 21 箱。如果左右件不能放进同一箱，两边各剩 50 只，各自需要一个尾箱，合计 22 箱。

| 订单数量 | 允许混装 | 左右分装 |
| ---: | ---: | ---: |
| 1,050 对 | 21 箱 | 22 箱 |
| 1,000 对 | 20 箱 | 20 箱 |

计算只在浏览器中进行。把网页另存为 `index.html` 后，双击即可离线使用。

## 维护

GitHub Pages 从 `main` 分支的 `docs/` 目录发布。页面的样式和脚本都在 [index.html](docs/index.html) 里，不需要构建或安装依赖。

在仓库根目录用 Node.js 运行测试。

```sh
node --test tests/packing.test.mjs
```

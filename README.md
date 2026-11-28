# 离线扩展模块的双宿主装载与初始化保真

源是用于本地模拟扩展的 JavaScript 模块，不访问网络或实际设备。host 的 register 将标签记录在本次装载流水。宿主清单声明选用入口。 fixture:conditional 由宿主条件映射，fixture:host 提供清单声明的 API。缺失的 API 无默认替代。两个目标的 size 以工件的 UTF-8 字节计。

modules 存放扩展的 ESM 源。hosts.json 声明宿主条件、能力及加载顺序。未指明目标的请求可以分别用于 desk 和 offline。

loadExport 指定要从一个模块打开的公开绑定。其他入口若能独立运行，仍可作为本目标的构建结果。

## 本地运行

使用 Node.js 22，无需安装依赖。查看资料清单及文件字节数：

```sh
node inspect-inputs.mjs
```

也可以传入一个资料目录供检查。清单入口检查 UTF-8、空文件和 JSON 外层格式。源码示例可用编辑器查看。

```sh
npm test
```

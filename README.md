# 小红书学习 Skill 🍠

> 让 Codex 像一个认真做功课的研究助理：打开真实小红书页面，读正文、看评论、采样视频关键帧，再把内容变成可执行的方法。

这个仓库提供一个 Codex Skill：`xiaohongshu-learning`。它适合需要从小红书图文、视频、搜索结果、高赞评论中提炼经验的人，尤其适合内容运营、产品调研、旅行攻略、AI 工作流学习和竞品研究。

## 为什么有这个 Skill？

很多小红书内容的关键信息不只在标题里：

- 视频封面可能只写了一个夸张标题；
- 正文里才有完整流程；
- 评论区可能有真实踩坑、补充链接、价格和工具名；
- 视频里有画面步骤，但普通网页抓取看不到。

这个 Skill 的目标不是“爬数据”，而是帮助 Codex 做一件更有用的事：**带着证据学习内容，再输出别人能照着做的结论**。

## 适合谁？

- 想把小红书视频整理成笔记的人；
- 想研究热门 AI 工具、旅行路线、内容玩法的人；
- 想让 Codex 看完视频后总结可执行流程的人；
- 想保留链接、截图、互动指标，避免凭印象总结的人。

## 快速安装

把仓库 clone 到本地后，将 skill 目录软链接到 Codex skills 目录：

```bash
git clone https://github.com/AuClarke/codex-skill-xiaohongshu-learning.git
cd codex-skill-xiaohongshu-learning
mkdir -p ~/.codex/skills
ln -s "$PWD/xiaohongshu-learning" ~/.codex/skills/xiaohongshu-learning
```

如果你已经在仓库目录内：

```bash
mkdir -p ~/.codex/skills
ln -s "$PWD/xiaohongshu-learning" ~/.codex/skills/xiaohongshu-learning
```

## 卸载

```bash
rm ~/.codex/skills/xiaohongshu-learning
```

## 如何触发

你可以这样对 Codex 说：

```text
Use $xiaohongshu-learning 帮我学习这个小红书视频，总结可执行步骤，并保留链接和检查结果。
```

或者更自然一点：

```text
上小红书看看这个主题的高收藏内容，视频要自己看，最后告诉我哪些方法值得照做。
```

## 工作流

1. 打开或识别用户已登录的小红书页面。
2. 记录页面标题、最终 URL、作者、日期、正文和可见互动数。
3. 读取高价值评论，尤其是补充工具名、流程、质疑和踩坑。
4. 如果有视频，读取 `<video>` 时长并采样多个关键帧。
5. 交叉核对：标题、正文、评论、视频画面是否一致。
6. 输出：
   - 学到了什么；
   - 对 Codex / 工作流有什么用；
   - 哪些内容值得固化成 skill、提示词或检查清单；
   - 哪些只是包装或不适合照搬；
   - 原链接和交互检查记录。

## 视频采样脚本

Skill 内置一个小脚本：

```bash
node xiaohongshu-learning/scripts/sample_xhs_video_frames.mjs <target-id> <output-dir>
```

它会通过 Codex 的 CDP Proxy 控制当前页面里的第一个 `<video>`，在多个时间点截图，用于辅助理解视频画面。

## 安全边界

- 不要短时间批量打开大量小红书页面；
- 不要声称“收藏数”是精确值，除非页面明确标注；
- 不要关闭用户已有标签页；
- 遇到浏览器远程调试授权、登录或验证码，应让用户自己完成；
- 输出时说明哪些内容来自正文，哪些来自评论，哪些来自视频画面。

## 目录结构

```text
xiaohongshu-learning/
  SKILL.md
  agents/openai.yaml
  references/checklist.md
  scripts/sample_xhs_video_frames.mjs
```

## 参考的公开仓库写法

本 README 的结构参考了高星 GitHub 项目的常见展示方式：先讲清楚价值，再给快速开始、使用示例、目录和安全边界。参考对象包括 Prompt Engineering Guide、Awesome Claude Code、Awesome AI Agents 等公开项目的信息组织方式。

## 贡献建议

欢迎补充：

- 新的小红书页面结构经验；
- 更稳定的视频采样策略；
- 评论区价值判断规则；
- 适合内容研究的输出模板。

## License

MIT

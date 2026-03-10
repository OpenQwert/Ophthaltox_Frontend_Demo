# 简单的GitHub Pages部署说明

如果GitHub Actions方式不工作，可以尝试传统方式：

## 方法一：使用gh-deploy工具（最简单）

```bash
# 安装gh-deploy
npm install -g gh-deploy

# 在项目目录执行
cd Ophthaltox_Frontend_Demo
gh-deploy
```

## 方法二：手动创建gh-pages分支

```bash
cd Ophthaltox_Frontend_Demo

# 创建orphan分支
git checkout --orphan gh-pages

# 添加所有文件
git add .

# 提交
git commit -m "Deploy to GitHub Pages"

# 推送
git push origin gh-pages

# 切回main分支
git checkout main
```

然后在GitHub Pages设置中：
- Source: Deploy from a branch
- Branch: gh-pages / root
- 点击Save

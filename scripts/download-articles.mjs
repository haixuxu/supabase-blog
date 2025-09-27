#!/usr/bin/env node

/**
 * 下载 GitHub 仓库中的所有文章
 * 使用方法: node scripts/download-articles.mjs
 */

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// GitHub 仓库配置
const GITHUB_OWNER = 'haixuxu';
const GITHUB_REPO = 'haixuxu.github.io';
const GITHUB_BRANCH = 'main';
const POSTS_PATH = 'source/_posts';
const DOWNLOAD_DIR = path.join(__dirname, '..', 'downloaded-articles');

// 确保下载目录存在
if (!fs.existsSync(DOWNLOAD_DIR)) {
  fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
}

// 获取 GitHub API 数据
function fetchGitHubAPI(url) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    https.get({
      hostname: urlObj.hostname,
      port: 443,
      path: urlObj.pathname + urlObj.search,
      family: 4, // 强制使用 IPv4
      headers: {
        'User-Agent': 'GitHub-Articles-Downloader',
        'Accept': 'application/vnd.github.v3+json'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

// 下载文件内容
async function downloadFile(url, filePath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    const urlObj = new URL(url);
    
    https.get({
      hostname: urlObj.hostname,
      port: 443,
      path: urlObj.pathname + urlObj.search,
      family: 4, // 强制使用 IPv4
      headers: {
        'User-Agent': 'GitHub-Articles-Downloader'
      }
    }, (res) => {
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {}); // 删除部分下载的文件
      reject(err);
    });
  });
}

// 下载单篇文章
async function downloadArticle(article, categoryName) {
  try {
    const fileName = article.name;
    const filePath = path.join(DOWNLOAD_DIR, categoryName, fileName);
    
    // 确保分类目录存在
    const categoryDir = path.dirname(filePath);
    if (!fs.existsSync(categoryDir)) {
      fs.mkdirSync(categoryDir, { recursive: true });
    }
    
    // 下载文件
    await downloadFile(article.download_url, filePath);
    console.log(`✅ 下载完成: ${categoryName}/${fileName}`);
    
    return true;
  } catch (error) {
    console.error(`❌ 下载失败: ${article.name}`, error.message);
    return false;
  }
}

// 主函数
async function main() {
  try {
    console.log('🚀 开始下载所有文章...');
    console.log(`📁 下载目录: ${DOWNLOAD_DIR}`);
    
    // 获取所有分类目录
    const categories = await fetchGitHubAPI(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${POSTS_PATH}`
    );
    
    let totalArticles = 0;
    let downloadedArticles = 0;
    
    for (const category of categories) {
      if (category.type !== 'dir') continue;
      
      const categoryName = category.name;
      console.log(`\n📁 处理分类: ${categoryName}`);
      
      // 获取该分类下的所有文章
      const categoryUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${POSTS_PATH}/${categoryName}`;
      console.log(`   🔗 分类 URL: ${categoryUrl}`);
      const articles = await fetchGitHubAPI(categoryUrl);
      
      for (const article of articles) {
        if (article.type !== 'file' || !article.name.endsWith('.md')) continue;
        
        totalArticles++;
        const success = await downloadArticle(article, categoryName);
        if (success) {
          downloadedArticles++;
        }
        
        // 添加延迟避免 API 限制
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    console.log('\n🎉 文章下载完成！');
    console.log(`📊 统计信息:`);
    console.log(`   📚 总文章数: ${totalArticles}`);
    console.log(`   ✅ 成功下载: ${downloadedArticles}`);
    console.log(`   ❌ 失败数量: ${totalArticles - downloadedArticles}`);
    console.log(`\n📁 文章保存在: ${DOWNLOAD_DIR}`);
    
    // 列出下载的文件结构
    console.log('\n📂 文件结构:');
    const listFiles = (dir, prefix = '') => {
      const files = fs.readdirSync(dir);
      files.forEach((file, index) => {
        const filePath = path.join(dir, file);
        const isLast = index === files.length - 1;
        const currentPrefix = isLast ? '└── ' : '├── ';
        console.log(`${prefix}${currentPrefix}${file}`);
        
        if (fs.statSync(filePath).isDirectory()) {
          listFiles(filePath, prefix + (isLast ? '    ' : '│   '));
        }
      });
    };
    
    listFiles(DOWNLOAD_DIR);
    
  } catch (error) {
    console.error('❌ 下载过程中发生错误:', error);
  }
}

// 运行脚本
main();

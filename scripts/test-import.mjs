#!/usr/bin/env node

/**
 * 测试文章导入脚本（不需要 Supabase 连接）
 * 使用方法: node scripts/test-import.mjs
 */

// 示例文章数据（基于你 GitHub 仓库中的文章）
const samplePosts = [
  {
    title: '基于android混合开发的JsBridge技术学习',
    date: '2015-11-20',
    category: 'frontend',
    content: `## 无JsBridge
- js如果要调用java(native、也说原生)方法:则java必须实现js接口供挂载在window对象上供js来执行。这里简单的可以只调用，调用后java端什么也不做。复杂的调用可以是js调用了java端，然后java用loadUrl("javascript:")继续调用js，这里的调用可以是上一个js调用java的回调，也可以是一个纯js，也可以是下一个js调用java。
- java调用js就简单多了,都是用的loadUrl("javascript:XXX")。这里也可以在js串加入调用java作为回调。

## 基于JsBridge
- java(native)调用js,方法还是loadUrl,但是jsbridge在这个基础上封装了下,封装成了callHandler(String handlerName, String data, CallBackFunction callBack)
- js调用java就不用接口了，而是使用一个隐藏的iframe。通过变更src路径，java端webview上拦截这个变更来实现js调用java.
- src:https://github.com/lzyzsd/JsBridge

JsBridge example:
\`\`\`java
webView.callHandler("functionInJs", "data from Java",
    new CallBackFunction() {

        @Override
        public void onCallBack(String data) {
            // TODO Auto-generated method stub
            Log.i(TAG, "reponse data from js " + data);
        }

    });
\`\`\`

这里三个参数，第三个是作为回调的，成功后会调用这个对象里的onCallBack方法。`
  },
  {
    title: 'angular terminal 指令属性小记',
    date: '2017-06-22',
    category: 'frontend',
    content: `### angular terminal 指令属性小记

terminal

1. 配合指令优先级使用，可以阻止当前元素下的所有低优先级指令执行

2. 阻止该指令模板中的指令或指令下的子元素指令的编译，需要手动编译

> 注意：第二条官方文档没有提及!`
  },
  {
    title: 'HTML5中使用GPU加速',
    date: '2024-08-25',
    category: 'frontend',
    content: `使用 GPU 加速可以显著提高网页的渲染性能，特别是对于动画、3D 变换和复杂的视觉效果。以下是一些常见的使用 GPU 加速的方法和技术：

### 1. 硬件加速的 CSS 属性

某些 CSS 属性可以触发硬件加速，使得浏览器使用 GPU 而不是 CPU 来处理渲染任务。这些属性包括：

- **\`transform\`**：使用 \`transform\` 属性进行 2D 或 3D 变换（如 \`translate3d\`, \`rotate3d\`, \`scale3d\` 等）可以触发 GPU 加速。

  \`\`\`css
  .example {
    transform: translate3d(0, 0, 0);
  }
  \`\`\`

- **\`opacity\`**：改变元素的透明度也可以触发硬件加速。

  \`\`\`css
  .example {
    opacity: 0.5;
  }
  \`\`\`

- **\`filter\`**：使用 \`filter\` 属性（如 \`blur\`, \`brightness\`, \`contrast\` 等）可以触发 GPU 加速。

  \`\`\`css
  .example {
    filter: blur(5px);
  }
  \`\`\`

### 2. 使用 will-change 属性

\`will-change\` 属性可以提前告诉浏览器哪些属性将要发生变化，从而优化渲染性能：

\`\`\`css
.animated-element {
  will-change: transform, opacity;
}
\`\`\`

### 3. 3D 变换技巧

即使不需要 3D 效果，也可以使用 3D 变换来强制启用硬件加速：

\`\`\`css
.gpu-accelerated {
  transform: translateZ(0);
  /* 或者 */
  transform: translate3d(0, 0, 0);
}
\`\`\`

### 4. 注意事项

- 不要过度使用 GPU 加速，因为会消耗更多内存
- 在不需要时及时移除 \`will-change\` 属性
- 测试在不同设备上的性能表现`
  },
  {
    title: 'JavaScript 面向对象编程基础',
    date: '2016-03-15',
    category: 'javascript',
    content: `# JavaScript 面向对象编程基础

## 1. 对象字面量

JavaScript 中最简单的创建对象的方式是使用对象字面量：

\`\`\`javascript
const person = {
  name: '张三',
  age: 25,
  greet: function() {
    console.log('你好，我是 ' + this.name);
  }
};
\`\`\`

## 2. 构造函数

使用构造函数可以创建多个相似的对象：

\`\`\`javascript
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.greet = function() {
    console.log('你好，我是 ' + this.name);
  };
}

const person1 = new Person('张三', 25);
const person2 = new Person('李四', 30);
\`\`\`

## 3. 原型链

JavaScript 使用原型链来实现继承：

\`\`\`javascript
Person.prototype.sayAge = function() {
  console.log('我今年 ' + this.age + ' 岁');
};

person1.sayAge(); // 我今年 25 岁
\`\`\`

## 4. ES6 类语法

ES6 引入了更简洁的类语法：

\`\`\`javascript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  greet() {
    console.log('你好，我是 ' + this.name);
  }
  
  sayAge() {
    console.log('我今年 ' + this.age + ' 岁');
  }
}
\`\`\``
  },
  {
    title: '设计模式之单例模式',
    date: '2018-09-10',
    category: 'pattern',
    content: `# 设计模式之单例模式

## 什么是单例模式

单例模式是一种创建型设计模式，确保一个类只有一个实例，并提供一个全局访问点。

## 实现方式

### 1. 懒汉式（线程不安全）

\`\`\`javascript
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
  }
  
  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}
\`\`\`

### 2. 饿汉式（线程安全）

\`\`\`javascript
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
  }
  
  static getInstance() {
    return Singleton.instance || (Singleton.instance = new Singleton());
  }
}

// 立即创建实例
Singleton.instance = new Singleton();
\`\`\`

## 使用场景

- 数据库连接池
- 日志记录器
- 配置管理器
- 缓存管理器

## 注意事项

- 确保线程安全
- 考虑序列化问题
- 避免过度使用单例模式`
  }
];

// 生成 slug
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// 分类映射
const CATEGORY_MAPPING = {
  'frontend': '前端开发',
  'javascript': 'JavaScript',
  'hexo': 'Hexo',
  'object': '面向对象',
  'pattern': '设计模式'
};

// 模拟导入过程
function simulateImport(postData) {
  console.log(`📖 正在导入: ${postData.title}`);
  
  const slug = generateSlug(postData.title);
  const excerpt = postData.content.substring(0, 200).replace(/\n/g, ' ').trim() + '...';
  const categoryName = CATEGORY_MAPPING[postData.category] || postData.category;
  
  console.log(`   📝 Slug: ${slug}`);
  console.log(`   📅 日期: ${postData.date}`);
  console.log(`   🏷️  分类: ${categoryName}`);
  console.log(`   📄 摘要: ${excerpt.substring(0, 100)}...`);
  console.log(`   ✅ 导入成功\n`);
}

// 主函数
function main() {
  console.log('🚀 开始模拟文章导入...\n');
  
  samplePosts.forEach((postData, index) => {
    console.log(`--- 文章 ${index + 1}/${samplePosts.length} ---`);
    simulateImport(postData);
  });
  
  console.log('🎉 所有文章导入完成！');
  console.log('\n📊 导入统计:');
  console.log(`   📚 总文章数: ${samplePosts.length}`);
  console.log(`   🏷️  分类数: ${new Set(samplePosts.map(p => p.category)).size}`);
  console.log(`   📅 时间范围: ${Math.min(...samplePosts.map(p => new Date(p.date).getFullYear()))} - ${Math.max(...samplePosts.map(p => new Date(p.date).getFullYear()))}`);
  
  console.log('\n💡 要实际导入到 Supabase，请：');
  console.log('   1. 设置环境变量 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY');
  console.log('   2. 运行: npm run import-posts');
}

// 运行脚本
main();

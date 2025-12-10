<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS 顶部底部遮罩过渡示例</title>
  <style>
    body {
      /* 设置一个复杂的背景，用来证明遮罩是真正的透明，而不是覆盖了白色 */
      background: linear-gradient(45deg, #f3ec78, #af4261);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      font-family: sans-serif;
    }

    .scroll-container {
      width: 300px;
      height: 400px;
      background: rgba(255, 255, 255, 0.8); /* 容器本身的半透明背景 */
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      
      /* 确保内容可以滚动 */
      overflow-y: auto;

      /* --- 核心代码开始 --- */
      
      /* * 定义线性渐变遮罩
       * transparent: 顶部完全透明（隐藏）
       * black 15%: 在 15% 的位置变成完全不透明（显示）。这里的 black 可以是任意纯色。
       * black 85%: 一直保持不透明到 85% 的位置。
       * transparent: 底部恢复完全透明（隐藏）。
       */
      --mask: linear-gradient(to bottom, 
          transparent, 
          black 15%, 
          black 85%, 
          transparent
      );

      /* 为了兼容性，Webkit内核浏览器（Chrome, Safari等）需要加前缀 */
      -webkit-mask-image: var(--mask);
      /* 标准属性 */
      mask-image: var(--mask);
      
      /* * 确保遮罩覆盖整个内容区域，并随着内容一起滚动
       * 如果不加这个，有时滚动后遮罩会错位
       */
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;

      /* --- 核心代码结束 --- */
    }
    
    /* 美化滚动条（可选） */
    .scroll-container::-webkit-scrollbar {
        width: 6px;
    }
    .scroll-container::-webkit-scrollbar-thumb {
        background-color: rgba(0,0,0,0.2);
        border-radius: 3px;
    }

    p {
      line-height: 1.6;
      margin-bottom: 1em;
      color: #333;
    }
  </style>
</head>
<body>

  <div class="scroll-container">
    <p>这里是起始内容。向上滚动看看顶部消失的效果。</p>
    <p>为了演示效果，这里需要填充足够多的文本内容，以便容器出现滚动条。</p>
    <p>CSS Mask 是一个非常强大的功能，它允许我们使用图像或渐变作为蒙版来隐藏元素的部分区域。</p>
    <p>与使用伪元素叠加背景色的老方法相比，Mask 的最大优势在于它是真正的透明。无论你的网页背景是图片、视频还是复杂的渐变，Mask 都能完美融合，因为它不是在上面盖了一层颜色，而是让元素本身变透明了。</p>
    <p>你可以通过调整 CSS 中百分比的值（例如 15% 和 85%）来控制顶部和底部模糊过渡区域的大小。百分比越小，过渡区越窄；百分比越大，过渡区越宽，看起来更柔和。</p>
    <p>继续添加一些文本...</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
    <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    <p>这里是结尾内容。向下滚动看看底部消失的效果。</p>
  </div>

</body>
</html>

/**
 * 等待指定元素内的所有图片加载完成
 * @param element 容器元素
 * @param timeout 超时时间（毫秒）
 */
export function waitForAssets(element: Element, timeout = 3000): Promise<void> {
  return new Promise((resolve) => {
    const images = element.querySelectorAll("img");
    const total = images.length;
    
    if (total === 0) {
      resolve();
      return;
    }

    let loadedCount = 0;
    let hasResolved = false;

    const check = () => {
      loadedCount++;
      if (loadedCount === total && !hasResolved) {
        hasResolved = true;
        resolve();
      }
    };

    images.forEach((img) => {
      if (img.complete) {
        check();
      } else {
        img.onload = check;
        img.onerror = check;
      }
    });

    // document.fonts.ready.then(() => { ... }) 

    setTimeout(() => {
      if (!hasResolved) {
        hasResolved = true;
        resolve();
      }
    }, timeout);
  });
}

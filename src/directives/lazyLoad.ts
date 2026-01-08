// directives/lazyLoad.js（纯JS，Vue3直接用，无任何冗余）
const loadingImg = '/src/assets/loading.gif'
const errorImg = '/src/assets/default.png'
const lazyLoad = {
  mounted(el, binding) {
    // 1. 核心：存储真实地址，清空原src（关键，实现懒加载）
    console.log('(el, binding)', el, binding)
    const realSrc = binding.value;
    el.src = ''; // 清空src，避免提前加载

    // 2. 给图片添加相对定位（让内部loading绝对定位）
    // if (getComputedStyle(el).position === 'static') {
    //   el.style.position = 'relative';
    // }
    // 保留原图片所有样式（宽高/object-fit等完全不动）

    // 3. 创建小尺寸loading图（绝对定位，不影响原图片布局）
    const loadingBox = document.createElement('div');
    loadingBox.style.cssText = `
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      background: #fff;
      box-sizeing: border-box;
    `
    const loading = document.createElement('div');
    loading.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 40px;
      height: 40px;
      background: url(${loadingImg}) no-repeat center;
      background-size: 100% 100%;
      pointer-events: none;
      z-index: 1;
    `;
    loadingBox.appendChild(loading)
    el.parentNode.appendChild(loadingBox);

    // 4. 懒加载核心：监听图片进入视口才加载
    const observer = new IntersectionObserver((entries) => {
      console.log('entries', entries)
      if (entries[0].isIntersecting) {
        // 进入视口，加载真实图片
        el.src = realSrc;

        // 图片加载完成
        el.onload = () => {
          loadingBox.remove(); // 移除loading
          observer.unobserve(el); // 停止监听
        };

        // 加载失败
        el.onerror = () => {
          loadingBox.remove(); // 移除loading
          el.src = errorImg
        };
      }
    });

    observer.observe(el);
    el._observer = observer;
  },

  unmounted(el) {
    // 清理资源
    el._observer?.unobserve(el);
    loadingBox?.remove();
  }
};

export default lazyLoad;
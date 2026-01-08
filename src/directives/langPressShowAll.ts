// directives/longpress-ellipsis.js
export default {
  mounted(el, binding) {
    // 1. 基础配置（极简）
    const { lineClamp = 1, delay = 500, gap = 8 } = binding.value || {};

    // 2. 核心样式：省略 + 禁用选中文本（直接写死，无样式保存）
    el.style.cssText += `;
      overflow: hidden;
      width: 100%;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
      cursor: pointer;
      ${lineClamp === 1 
        ? 'white-space: nowrap; text-overflow: ellipsis; display: inline-block;' 
        : 'white-space: normal; text-overflow: clip; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: ' + lineClamp + ';'
      }
    `;

    // 3. 唯一变量（无任何状态标记）
    let timer = null;
    let tooltip = null;
    const fullText = el.textContent.trim();

    // 4. 检查是否超出（极简判断）
    const isOverflow = () => lineClamp === 1 
      ? el.scrollWidth > el.clientWidth 
      : el.scrollHeight > el.clientHeight;

    // 5. 关闭弹框（极简：找到就删）
    const closeTooltip = () => {
      if (tooltip) {
        document.body.removeChild(tooltip);
        tooltip = null;
      }
      clearTimeout(timer);
    };

    // 6. 创建弹框（核心：无任何多余逻辑）
    const createTooltip = () => {
      if (!isOverflow() || !fullText) return;
      
      // 先关旧弹框
      document.querySelectorAll('.lpe-simple-tooltip').forEach(t => t.remove());

      // 创建弹框（fixed定位 + 不拦截点击）
      tooltip = document.createElement('div');
      tooltip.className = 'lpe-simple-tooltip';
      tooltip.style.cssText = `
        position: fixed;
        max-width: 300px;
        padding: 8px 12px;
        background: #333;
        color: #fff;
        font-size: 14px;
        border-radius: 4px;
        z-index: 9999;
        word-wrap: break-word;
        white-space: pre-wrap;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        pointer-events: none;
      `;

      tooltip.textContent = fullText;
      document.body.appendChild(tooltip);

      // 智能定位（极简）
      const rect = el.getBoundingClientRect();
      const tipH = tooltip.offsetHeight;
      const windowH = window.innerHeight;
      tooltip.style.top = `${rect.bottom + tipH + gap > windowH ? rect.top - tipH - gap : rect.bottom + gap}px`;
      tooltip.style.left = `${Math.min(rect.left, window.innerWidth - 320)}px`;
    };

    // 7. 长按触发（极简）
    const start = () => {
      if (!isOverflow()) return;
      timer = setTimeout(createTooltip, delay);
    };

    // 8. 取消长按（极简）
    const end = () => clearTimeout(timer);

    // 9. 绑定事件（仅元素自身，无全局）
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
    el.addEventListener('mousedown', start);
    el.addEventListener('mouseup', end);
    el.addEventListener('mouseleave', end);

    // 10. 全局点击关闭（唯一的全局事件，极简判断）
    const globalClick = () => {
      if (tooltip) closeTooltip();
    };
    document.addEventListener('click', globalClick);

    // 11. 销毁函数
    el._lpe_destroy = () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', end);
      el.removeEventListener('mousedown', start);
      el.removeEventListener('mouseup', end);
      el.removeEventListener('mouseleave', end);
      document.removeEventListener('click', globalClick);
      closeTooltip();
    };
  },

  unmounted(el) {
    if (el._lpe_destroy) el._lpe_destroy();
  }
};
'use strict';
(() => {
    let saved = null;
    window.disableScroll = function () {
        if (saved) return;
        const body = document.body;
        saved = { x: window.scrollX, y: window.scrollY, style: body.style.cssText, overflow: document.documentElement.style.overflow };
        Object.assign(body.style, { position: 'fixed', top: `-${saved.y}px`, left: `-${saved.x}px`, width: '100%', overflow: 'hidden', height: '100vh' });
        document.documentElement.style.overflow = 'hidden';
    };
    window.enableScroll = function () {
        if (!saved) return;
        const previous = saved;
        saved = null;
        document.body.style.cssText = previous.style;
        document.documentElement.style.overflow = previous.overflow;
        window.scrollTo(previous.x, previous.y);
    };
})();

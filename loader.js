// EmulatorJS Custom Loader - jsDelivr Only
(async function() {
    'use strict';

    const EJS_PATH = window.EJS_pathtodata || 'https://cdn.jsdelivr.net/gh/EmulatorJS/EmulatorJS@main/data/';
    
    const scriptPath = EJS_PATH.endsWith('/') ? EJS_PATH : EJS_PATH + '/';

    function loadCSS() {
        return new Promise((resolve) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = scriptPath + 'emulator.min.css';
            link.crossOrigin = 'anonymous';
            link.onload = resolve;
            link.onerror = () => {
                console.warn('CSS failed to load');
                resolve();
            };
            document.head.appendChild(link);
        });
    }

    async function loadScript(src) {
        try {
            const module = await import(src + '?t=' + Date.now());
            return module;
        } catch (e) {
            console.error('Failed to load:', src, e);
            return null;
        }
    }

    async function init() {
        try {
            console.log('Loading EmulatorJS from:', scriptPath);
            await loadCSS();
            const emulatorScript = scriptPath + 'emulator.min.js';
            const emulator = await loadScript(emulatorScript);
            if (emulator) {
                console.log('EmulatorJS loaded successfully');
                window.EJS_LOADED = true;
            } else {
                console.error('Failed to initialize EmulatorJS');
            }
        } catch (error) {
            console.error('Loader error:', error);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

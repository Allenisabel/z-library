document.addEventListener('DOMContentLoaded', () => {
    const urlText = document.getElementById('url-text');
    const targetUrl = document.getElementById('target-url');
    const copyBtn = document.getElementById('copy-btn');
    const toast = document.getElementById('toast');

    // Load config from global variable
    if (typeof ZLIB_CONFIG !== 'undefined' && ZLIB_CONFIG.url) {
        const cleanUrl = ZLIB_CONFIG.url.replace(/\/$/, ''); // Remove trailing slash
        urlText.textContent = cleanUrl;
        targetUrl.href = cleanUrl;
    } else {
        urlText.textContent = '无法获取地址';
        console.error('ZLIB_CONFIG is not defined or missing url');
    }

    // Copy functionality
    copyBtn.addEventListener('click', () => {
        const urlToCopy = targetUrl.href;

        if (!urlToCopy || urlToCopy === '#' || urlToCopy.includes('javascript:void')) {
            return;
        }

        navigator.clipboard.writeText(urlToCopy).then(() => {
            showToast();
        }).catch(err => {
            console.error('Failed to copy:', err);
            // Fallback for older browsers or if permission denied
            const textArea = document.createElement("textarea");
            textArea.value = urlToCopy;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showToast();
            } catch (err) {
                console.error('Fallback copy failed', err);
            }
            document.body.removeChild(textArea);
        });
    });

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }
});

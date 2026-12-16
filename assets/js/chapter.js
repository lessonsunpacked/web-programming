const contentsPanel = document.querySelector('.contents-panel');
const compactReader = window.matchMedia('(max-width: 900px)');
function updateContentsLayout() {
    if (contentsPanel) contentsPanel.open = !compactReader.matches;
}
updateContentsLayout();
compactReader.addEventListener('change', updateContentsLayout);
const copyStatus = document.querySelector('#copy-status');
document.querySelectorAll('.copy-code').forEach(function (button) {
    button.addEventListener('click', async function () {
        const code = button.parentElement.querySelector('code').textContent;
        try {
            await navigator.clipboard.writeText(code);
            button.textContent = 'Copied';
            copyStatus.textContent = 'Code copied to clipboard.';
            window.setTimeout(function () { button.textContent = 'Copy'; }, 1800);
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(button.parentElement.querySelector('code'));
            selection.removeAllRanges();
            selection.addRange(range);
            button.textContent = 'Selected';
            copyStatus.textContent = 'Code selected. Use your browser’s Copy command.';
        }
    });
});
const viewer = document.querySelector('#image-viewer');
const largeImage = viewer.querySelector('img');
const closeImage = viewer.querySelector('.close-image');
document.querySelectorAll('.lesson-content a > img').forEach(function (image) {
    image.parentElement.addEventListener('click', function (event) {
        if (!viewer.showModal) return;
        event.preventDefault();
        largeImage.src = image.parentElement.href;
        largeImage.alt = image.alt;
        viewer.showModal();
    });
});
closeImage.addEventListener('click', function () { viewer.close(); });
viewer.addEventListener('click', function (event) {
    if (event.target === viewer) {
        const bounds = viewer.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
});

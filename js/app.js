// App State
const state = {
    mode: 'markdown', // markdown | html | richtext
    content: '',
    isSyncing: false
};

// DOM Elements
const elements = {
    codeEditor: document.getElementById('codeEditor'),
    richEditor: document.getElementById('richEditor'),
    preview: document.getElementById('preview'),
    editorStatus: document.getElementById('editorStatus'),
    previewStatus: document.getElementById('previewStatus'),
    modeBtns: document.querySelectorAll('.mode-btn'),
    richEditorToolbar: document.getElementById('richEditorToolbar'),
    copyBtn: document.getElementById('copyBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    clearBtn: document.getElementById('clearBtn'),
    linkBtn: document.getElementById('linkBtn'),
    imageBtn: document.getElementById('imageBtn')
};

// Initialize Turndown for HTML to Markdown conversion
const turndownService = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-'
});

// Configure marked for Markdown to HTML conversion
marked.setOptions({
    breaks: true,
    gfm: true
});

// Initialize
function init() {
    bindEvents();
    updatePreview();
    updateStatus();
}

// Event Binding
function bindEvents() {
    // Mode switching
    elements.modeBtns.forEach(btn => {
        btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    // Code editor input
    elements.codeEditor.addEventListener('input', handleCodeEditorInput);

    // Rich editor input
    elements.richEditor.addEventListener('input', handleRichEditorInput);

    // Rich editor toolbar
    elements.richEditorToolbar.addEventListener('click', handleToolbarClick);

    // Action buttons
    elements.copyBtn.addEventListener('click', copyContent);
    elements.downloadBtn.addEventListener('click', downloadContent);
    elements.clearBtn.addEventListener('click', clearContent);

    // Link and image buttons need special handling
    elements.linkBtn.addEventListener('click', insertLink);
    elements.imageBtn.addEventListener('click', insertImage);
}

// Switch Mode
function switchMode(newMode) {
    if (state.isSyncing) return;
    
    state.isSyncing = true;
    
    // Get current content before switching
    const currentContent = getCurrentContent();
    
    // Convert content based on mode transition
    state.content = convertContent(currentContent, state.mode, newMode);
    
    // Update mode
    state.mode = newMode;
    
    // Update UI
    updateModeUI();
    setContent(state.content);
    updatePreview();
    
    state.isSyncing = false;
    updateStatus();
}

// Get current content based on mode
function getCurrentContent() {
    if (state.mode === 'richtext') {
        return elements.richEditor.innerHTML;
    }
    return elements.codeEditor.value;
}

// Convert content between modes
function convertContent(content, fromMode, toMode) {
    if (!content || content.trim() === '') return '';
    
    // If same mode, return as is
    if (fromMode === toMode) return fromMode === 'richtext' ? content : content;
    
    let html, markdown;
    
    // First convert to intermediate HTML format
    if (fromMode === 'markdown') {
        html = marked.parse(content);
    } else if (fromMode === 'html') {
        html = content;
    } else if (fromMode === 'richtext') {
        html = content;
    }
    
    // Then convert from HTML to target format
    if (toMode === 'markdown') {
        markdown = turndownService.turndown(html);
        return markdown;
    } else if (toMode === 'html') {
        return html;
    } else if (toMode === 'richtext') {
        return html;
    }
    
    return content;
}

// Update mode UI
function updateModeUI() {
    // Update button states
    elements.modeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    
    // Show/hide editors and toolbar
    if (state.mode === 'richtext') {
        elements.codeEditor.style.display = 'none';
        elements.richEditor.style.display = 'block';
        elements.richEditorToolbar.style.display = 'flex';
    } else {
        elements.codeEditor.style.display = 'block';
        elements.richEditor.style.display = 'none';
        elements.richEditorToolbar.style.display = 'none';
    }
}

// Set content to appropriate editor
function setContent(content) {
    if (state.mode === 'richtext') {
        elements.richEditor.innerHTML = content;
    } else {
        elements.codeEditor.value = content;
    }
}

// Handle code editor input
function handleCodeEditorInput() {
    if (state.isSyncing) return;
    
    state.content = elements.codeEditor.value;
    updatePreview();
    updateStatus();
}

// Handle rich editor input
function handleRichEditorInput() {
    if (state.isSyncing) return;
    
    state.content = elements.richEditor.innerHTML;
    updatePreview();
    updateStatus();
}

// Update preview
function updatePreview() {
    let html;
    
    if (state.mode === 'markdown') {
        html = marked.parse(state.content || '');
    } else if (state.mode === 'html') {
        html = state.content || '';
    } else if (state.mode === 'richtext') {
        html = state.content || '';
    }
    
    elements.preview.innerHTML = html;
}

// Update status
function updateStatus() {
    const editorText = getCurrentContent();
    const wordCount = editorText.replace(/<[^>]*>/g, '').split(/\s+/).filter(w => w).length;
    const charCount = editorText.replace(/<[^>]*>/g, '').length;
    
    const modeName = {
        markdown: 'Markdown',
        html: 'HTML',
        richtext: '富文本'
    }[state.mode];
    
    elements.editorStatus.textContent = `${modeName} · ${charCount} 字符 · ${wordCount} 词`;
    elements.previewStatus.textContent = `实时预览`;
}

// Handle toolbar click
function handleToolbarClick(e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    
    const command = btn.dataset.command;
    const value = btn.dataset.value || null;
    
    if (command === 'createLink' || command === 'insertImage') {
        // These are handled by separate event listeners
        return;
    }
    
    document.execCommand(command, false, value);
    elements.richEditor.focus();
}

// Insert link
function insertLink() {
    const url = prompt('请输入链接 URL:', 'https://');
    if (url) {
        document.execCommand('createLink', false, url);
    }
    elements.richEditor.focus();
}

// Insert image
function insertImage() {
    const url = prompt('请输入图片 URL:', 'https://');
    if (url) {
        document.execCommand('insertImage', false, url);
    }
    elements.richEditor.focus();
}

// Copy content
function copyContent() {
    let contentToCopy;
    
    if (state.mode === 'richtext') {
        contentToCopy = turndownService.turndown(state.content || '');
    } else {
        contentToCopy = state.content || '';
    }
    
    navigator.clipboard.writeText(contentToCopy).then(() => {
        showToast('已复制到剪贴板', 'success');
    }).catch(err => {
        console.error('复制失败:', err);
        showToast('复制失败', 'error');
    });
}

// Download content
function downloadContent() {
    let content, filename, type;
    
    if (state.mode === 'markdown') {
        content = state.content || '';
        filename = 'document.md';
        type = 'text/markdown';
    } else if (state.mode === 'html') {
        content = state.content || '';
        filename = 'document.html';
        type = 'text/html';
    } else {
        content = turndownService.turndown(state.content || '');
        filename = 'document.md';
        type = 'text/markdown';
    }
    
    if (!content.trim()) {
        showToast('没有内容可下载', 'error');
        return;
    }
    
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('下载已开始', 'success');
}

// Clear content
function clearContent() {
    if (confirm('确定要清空所有内容吗？')) {
        state.content = '';
        setContent('');
        updatePreview();
        updateStatus();
        showToast('内容已清空', 'success');
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

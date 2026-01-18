const supportedExtensions = new Set([
    'aac', 'ai', 'bmp', 'cs', 'css', 'csv', 'doc', 'docx', 'exe', 'gif',
    'heic', 'html', 'java', 'jpg', 'js', 'json', 'jsx', 'key', 'm4p',
    'md', 'mdx', 'mov', 'mp3', 'mp4', 'otf', 'pdf', 'php', 'png', 'ppt',
    'pptx', 'psd', 'py', 'raw', 'rb', 'sass', 'scss', 'sh', 'sql', 'svg',
    'tiff', 'tsx', 'ttf', 'txt', 'wav', 'woff', 'xls', 'xlsx', 'xml', 'yml'
]);

const mimeTypeMap = {
    'text/plain': 'txt',
    'application/pdf': 'pdf',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
    'application/vnd.ms-excel': 'xls',
    'text/javascript': 'js',
    'text/html': 'html',
    'application/json': 'json'
};

export const getFileIconClass = (mimeType, fileName) => {
    let extension = '';

    if (mimeType) {
        if (supportedExtensions.has(mimeType.toLowerCase())) {
            extension = mimeType.toLowerCase();
        } 
        else if (mimeTypeMap[mimeType]) {
            extension = mimeTypeMap[mimeType];
        }
    }

    if (!extension && fileName && fileName.includes('.')) {
        const parts = fileName.split('.');
        const potentialExt = parts[parts.length - 1].toLowerCase();
        if (supportedExtensions.has(potentialExt)) {
            extension = potentialExt;
        }
    }

    if (extension) {
        return `bi-filetype-${extension}`;
    }

    return 'bi-file-earmark-fill';
};
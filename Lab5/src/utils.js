export function generateId() {
    return Date.now();
}

export function formatShortText(text) {
    return text.split(' ').slice(0, 4).join(' ');
}
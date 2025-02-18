export function capitalFirst(str:string) {
    const arr = str.split('');
    const capital = arr[0].toUpperCase();
    arr.shift();
    return capital + arr.join('');
}

export function propertyName(str:string, separator:string) {
    const arr = str.split(separator);
    return arr.map(el => capitalFirst(el)).join(' ');
}
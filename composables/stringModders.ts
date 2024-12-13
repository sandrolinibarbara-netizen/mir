export function capitalFirst(str:string) {
    const arr = str.split('');
    const capital = arr[0].toUpperCase();
    arr.shift();
    return capital + arr.join('');
}

export function propertyName(str:string, separator:string) {
    const arr = str.split(separator);
    const first = capitalFirst(arr[0]);
    if(arr[1]) {
        const second = capitalFirst(arr[1]);
        return first + ' ' + second
    }
    return first;
}
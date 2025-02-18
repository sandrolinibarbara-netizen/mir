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

export function dbColumnFormat(str:string) {
    const arr = str.split('');
    const indexes:number[] = [];
    arr.forEach((el,i) => {
        if(el === el.toUpperCase()) {
            indexes.push(i)
        }
    })

    for(let i= 0; i < indexes.length; i++) {
        let index;
        i === 0 ? index = indexes[i] : index = indexes[i] + 1
        arr.splice(index, 0, ' ');
    }

    const newArr = arr.join('');

    return propertyName(newArr, ' ');
}
export function createCorrectFilename(filename : string) {
    const noPeriodsArr = filename.split('.');
    const regex = /([A-Za-z0-9_-])/g;
    console.log(noPeriodsArr);
    let rightName;
    if(noPeriodsArr.length > 2) {
        const noPeriods = noPeriodsArr.slice(0, noPeriodsArr.length - 1).join('');
        const noWeirdos = noPeriods.match(regex).join('')
        rightName = noWeirdos + '.' + noPeriodsArr[noPeriodsArr.length - 1];
        console.log(rightName);
    } else {
        const noWeirdos = noPeriodsArr[0].match(regex).join('');
        rightName = noWeirdos + '.' + noPeriodsArr[noPeriodsArr.length - 1];
        console.log(rightName);
    }
    return rightName
}
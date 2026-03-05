export default function operationSummary(actions:any) {
    let updatesCount = 0;
    let requestsCount = 0;
    actions.forEach(el => {
        if(el.action.name === 'Edit Request') {
            requestsCount++;
        } else if(el.action.name !== 'Edit Request' && el.action.name !== 'Creation' && el.action.name !== 'Approval') {
            updatesCount++;
        }
    })

    if(updatesCount > 0 && requestsCount > 0) {
        return 'updated some resource and made a request'
    } else if(updatesCount > 0 && requestsCount === 0) {
        return 'updated some resources'
    } else if(updatesCount === 0 && requestsCount > 0) {
        return 'made a request'
    }
}
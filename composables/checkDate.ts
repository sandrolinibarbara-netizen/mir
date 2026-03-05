export default function checkTemp(date: string) {
    if(date) {
        const today = new Date();
        const createdAt = new Date(date);
        if(today.getTime() - createdAt.getTime() >= 172800000) {
            return false;
        }
        return true;
    }
    return true;
}
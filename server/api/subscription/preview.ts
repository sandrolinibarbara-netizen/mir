import { createError, defineEventHandler, readBody } from "h3";
import { previewSubscriptionCheckout } from "../../utils/subscriptionCheckout";

export default defineEventHandler(async(e) => {
    const {productID, customerID, subType, interval, promoCode} = await readBody(e);

    try {
        return await previewSubscriptionCheckout({
            productID,
            customerID,
            subType,
            interval,
            promoCode,
        });
    } catch(error) {
        console.log((error as Error).message);

        if((error as { statusCode?: number }).statusCode)
            throw error;

        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message,
        });
    }
});

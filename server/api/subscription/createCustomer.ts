import Stripe from 'stripe';
import Parse from "~/parseServer";

export default defineEventHandler(async(e) => {
    const body = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo('objectId', body.userId)
    try {
        const user = await query.first({sessionToken: body.sessionToken, useMasterKey:true});
        const email = user.get('email');

    // Create a new customer object
    const customer = await stripe.customers.create({
        email: email,
        name: body.name
    });

    // Save the customer.id in your database alongside your user.
    return { customer: customer };
    } catch(error: any) {
        return error.message
    }
})
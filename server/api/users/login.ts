import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    try {

        const body = await readBody(event);
        Parse.User.enableUnsafeCurrentUser();
        await Parse.User.logIn(body.username, body.password);
        return Parse.User.current();

    } catch(error: any) {

    }

})
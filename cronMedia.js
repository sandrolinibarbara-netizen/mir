import Parse from "parse/node.js";

Parse.Cloud.job("removeOldMedia", async (request) => {
    const date = new Date();
    const timeNow = date.getTime();
    const intervalOfTime = 7*60*60*24*1000;
    const timeThen = timeNow - intervalOfTime;

    // Limit date
    const queryDate = new Date();
    queryDate.setTime(timeThen);

    let query = new Parse.Query(Parse.InstrumentMedia);
    query.equalTo("isActive", false);
    query.lessThanOrEqualTo("updatedAt", queryDate);

    const results = await query.find({useMasterKey:true});

    results.forEach((object) => {
                object.destroy({useMasterKey: true}).then((destroyed) => {
                console.log("Successfully destroyed object" + JSON.stringify(destroyed));
            }).catch((error) => {
               console.log("Error: " + error.code + " - " + error.message);
            })
    });

    return ("Successfully retrieved " + results.length + " invalid logins.");
});
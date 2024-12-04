import Parse from "~/parseServer";

export default defineEventHandler(async () => {
    const Instrument = Parse.Object.extend('Instrument');
    const queryInstrument = new Parse.Query(Instrument)
    queryInstrument.include("owner");
    queryInstrument.include("type");
    queryInstrument.include("status");
    queryInstrument.equalTo("status", {className: "InstrumentStatus", objectId: 'UCCCOZxhe3', __type: "Pointer"})

    try {
        return await queryInstrument.find({json: true});

    } catch(error: any) {
        return error.message
    }

})
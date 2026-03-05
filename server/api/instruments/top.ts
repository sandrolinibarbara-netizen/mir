import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";
export default defineEventHandler(async () => {
    const Instrument = Parse.Object.extend('Instrument');
    const queryInstrument = new Parse.Query(Instrument)
    queryInstrument.include("owner");
    queryInstrument.include("type");
    queryInstrument.include("status");
    queryInstrument.equalTo("status", {className: "InstrumentStatus", objectId: status.instrument.published, __type: "Pointer"});
    queryInstrument.equalTo("topInstrument", true);

    try {
        return await queryInstrument.find({json: true});

    } catch(error: any) {
        return error.message
    }

})
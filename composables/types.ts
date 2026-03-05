import {status} from "@/composables/statusIds";

export type UpdatedData = {
    column: string,
    value: string,
    update: string,
    actionType: status.actions.dataUpdate
}

export type UpdatedLinks = {
    oldObjectId: string,
    oldObjectName: string,
    update: string,
    newLink: string,
    newFile: boolean,
    newDisplay: string,
    actionType: status.actions.linkUpdate
}

export type UpdatedPics = {
    oldObjectId: string,
    oldObjectName: string,
    update: string,
    file: File,
    newFile: boolean,
    actionType: status.actions.picUpdate
}

export type UpdatedAudios = {
    oldObjectId: string,
    oldObjectName: string,
    update: string,
    file: File,
    newFile: boolean,
    actionType: status.actions.audioUpdate
}

export type Request = {
    request: string,
    actionType: status.actions.editRequest
}

export type DeletedMedia = {
    oldObjectId: string,
    type: 'audio' | 'link' | 'image',
    update: string,
    actionType: status.actions.picUpdate
}

export type Violin = {
    name: string,
    'year-of-construction': string,
    'body-length': string,
    'stop-length': string,
    'upper-bouts-length': string,
    'c-bouts': string,
    'lower-bouts-length': string,
    'ff-holes-distance': string,
    'upper-ribs-height': string,
    'lower-ribs-height': string,
    model: string,
    wood: string,
    sound: string,
    varnish: string,
    info: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}

export type ElectricGuitar = {
    name: string,
    year: string,
    maker: string,
    neck: string,
    body: string,
    'tuning-machines': string,
    binding: string,
    pickguard: string,
    bridge: string,
    strings: string,
    'scale-length': string,
    pickup: string,
    fretboard: string,
    varnish: string,
    info: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}

export type AcousticGuitar = {
    name: string,
    year: string,
    maker: string,
    neck: string,
    soundboard: string,
    back: string,
    sides: string,
    bridge: string,
    rosette: string,
    'tuning-machines': string,
    'scale-length': string,
    fretboard: string,
    varnish: string,
    info: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}

export type Bow = {
    'year-of-construction': string,
    stick: string,
    'length-of-stick': string,
    frog: string,
    pins: string,
    'screw-and-eyelet': string,
    'diameter-of-the-ivory-circles': string,
    'diameter-of-the-mother-of-pearl-eyes': string,
    ferrule: string,
    button: string,
    'branding-iron': string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    info: string,
    type: string
}
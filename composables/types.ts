export type UpdatedData = {
    column: string,
    value: string,
    update: string,
    actionType: 'EvFeL9d6iU'
}

export type UpdatedLinks = {
    oldObjectId: string,
    oldObjectName: string,
    update: string,
    newLink: string,
    newFile: boolean,
    newDisplay: string,
    actionType: '0Y8M2n8Y1O'
}

export type UpdatedPics = {
    oldObjectId: string,
    oldObjectName: string,
    update: string,
    file: File,
    newFile: boolean,
    actionType: 'gDh7uY9Edh'
}

export type UpdatedAudios = {
    oldObjectId: string,
    oldObjectName: string,
    update: string,
    file: File,
    newFile: boolean,
    actionType: 'vghMoh8LaC'
}

export type Request = {
    request: string,
    actionType: 'I8AA16xOSF'
}

export type DeletedMedia = {
    oldObjectId: string,
    type: 'audio' | 'link' | 'image',
    update: string,
    actionType: 'gDh7uY9Edh'
}

export type Violin = {
    name: string,
    year: string,
    bottom: string,
    strips: string,
    board: string,
    measurements: string,
    'top-width': string,
    'central-width': string,
    'bottom-width': string,
    tag: string,
    fork: string,
    bridge: string,
    varnish: string,
    bio: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}

export type ElectricGuitar = {
    name: string,
    year: string,
    paletta: string,
    manico: string,
    board: string,
    mechanics: string,
    binding: string,
    battipenna: string,
    cordiera: string,
    corde: string,
    fork: string,
    pickup: string,
    tastiera: string,
    varnish: string,
    bio: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}

export type AcousticGuitar = {
    name: string,
    year: string,
    paletta: string,
    manico: string,
    board: string,
    bottom: string,
    strips: string,
    bridge: string,
    mechanics: string,
    rosone: string,
    fork: string,
    tastiera: string,
    varnish: string,
    bio: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}

export type Bow = {
    wood: string,
    button: string,
    montatura: string,
    model: string,
    other: string,
    bio: string,
    instrumentPics: any[],
    instrumentLinks: any[],
    instrumentAudios: any[],
    type: string
}
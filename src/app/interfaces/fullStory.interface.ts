export interface  UserFsInt{
    uid:string
    properties?: PropertiesUserFsInt
}

export interface PropertiesUserFsInt{
    name?: string
    displayName?: string
    email?: string
}
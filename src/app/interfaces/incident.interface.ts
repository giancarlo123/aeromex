
export interface ExtraInfoInt {
        extra: string;
        debugging_stuff_here: string;
}

export interface IncidentInt {
    code: string;
    actionable: string;
    msg: string;
    extraInfo: ExtraInfoInt;
}

export interface ErrorInt {
    error: IncidentInt
}

export interface ErrorInt {
    error: IncidentInt
}

export interface KioskProfileInt {
    id: string;
    _collection: ValueInt[]
}

export interface ValueInt {
    name: string;
    value: boolean
}

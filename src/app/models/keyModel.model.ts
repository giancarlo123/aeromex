import { KeyintInt } from '../interfaces/'
export class KeyModel implements KeyintInt {
    private _key: string;
    private _description: string;
    private _code: number;
    private _disabled: boolean;


    constructor(key: string, description: string, code: number) {
        this._key = key;
        this._description = description;
        this._code = code;
    }

    get key(): string {
        return this._key;
    }

    set key(value: string) {
        this._key = value;
    }

    get description(): string {
        return this._description;
    }

    set description(value: string) {
        this._description = value;
    }

    get code(): number {
        return this._code;
    }

    set code(value: number) {
        this._code = value;
    }
    get disabled(): boolean {
        return this._disabled
    }

    set disabled(value: boolean) {
        this._disabled = value;
    }
}

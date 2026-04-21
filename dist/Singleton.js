"use strict";
class Singleton {
    constructor() {
        this._someAttribute = ""; // note this can be any other data type
    }
    get someAttribute() {
        return this._someAttribute;
    }
    set someAttribute(value) {
        this._someAttribute = value;
    }
    static getInstance() {
        if (!Singleton.instance) {
            Singleton.instance = new Singleton();
        }
        return Singleton.instance;
    }
}

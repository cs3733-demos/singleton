class Singleton {

  private static instance: Singleton;
  private _someAttribute: string = ""; // note this can be any other data type
  private constructor() {}
  get someAttribute(): string {
    return this._someAttribute;
  }

  set someAttribute(value: string) {
    this._someAttribute = value;
  }

  public static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

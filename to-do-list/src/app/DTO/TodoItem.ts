export class TodoItem {
    private _id: number;
    public get id(): number {
        return this._id;
    }
    public set id(value: number) {
        this._id = value;
    }
    private _description: string;
    public get description(): string {
        return this._description;
    }
    public set description(value: string) {
        this._description = value;
    }
    private _isCompleted: boolean;
    public get isCompleted(): boolean {
        return this._isCompleted;
    }
    public set isCompleted(value: boolean) {
        this._isCompleted = value;
    }

    constructor(id: number, description: string, isCompleted: boolean) {
        this._id = id;
        this._description = description;
        this._isCompleted = isCompleted;
    }


}
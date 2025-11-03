export interface IOperator {
    createdAt: string;
    name: string;
    avatar: string;
    isWorking: boolean;
    id: string;
}

export interface IColumn {
    fieldName: string;
    text: string;
    isChecked: boolean;
    id: string;
}

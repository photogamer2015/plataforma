export interface ModelForms{
    name:string;
    label: string;
    type: 'text' | 'number' | 'date' | 'email' | 'select' | 'radio' | 'checkbox';
    validators?: any[];
    options?: any[];
    minDate?: string;
    maxDate?: string;
}
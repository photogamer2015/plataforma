export interface Table{
    header: string;
    key: string;
    type?: 'text' | 'date' | 'boolean' | 'custom';
    transform?: (value: any) => string;
}
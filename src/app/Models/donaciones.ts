export interface Donacion{
    id?:number,
    campaniaId:number,
    tipoDonacionId:number,
    cantidad:number,
    fechaDonacion:string,
    active:boolean
}
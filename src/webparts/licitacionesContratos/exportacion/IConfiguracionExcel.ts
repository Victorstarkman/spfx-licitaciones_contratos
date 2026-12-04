export type ValorCeldaExcel =
    string |
    number |
    boolean |
    Date |
    undefined;


export interface IColumnaExcel<T> {

    encabezado: string;

    ancho?: number;

    formato?: string;

    obtenerValor: (registro: T) => ValorCeldaExcel;

}


export interface IParametroExcel {

    nombre: string;

    valor: string;

}


export interface IConfiguracionExcel<T> {

    nombreArchivo: string;

    nombreHoja: string;

    titulo: string;

    columnas: IColumnaExcel<T>[];

    datos: T[];

    parametros?: IParametroExcel[];

}
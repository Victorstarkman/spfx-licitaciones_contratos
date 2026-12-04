import type { IConfiguracionExcel }
    from '../../exportacion/IConfiguracionExcel';


export interface IBotonExportarExcelProps<T> {

    configuracion: IConfiguracionExcel<T>;

}
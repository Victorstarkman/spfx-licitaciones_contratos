import type { IAntecedente } from "../../modelos/IAntecedentes";
import type { ICompetidor } from "../../modelos/ICompetidor";
import type { IParametroExcel } from "../../exportacion/IConfiguracionExcel";

export interface ITablaLicitacionesProps {
    licitaciones: IAntecedente[];
    competidores : ICompetidor[];
    parametrosExcel?: IParametroExcel[];
    vistaOrigen?: 'Explorar' | 'Efectividad';
}
import type { IAntecedente } from "../../../modelos/IAntecedentes";
import type {ISerieIPC} from "../../../servicios/ConsultaIPC";
import { IParametroExcel } from "../../../exportacion/IConfiguracionExcel";

export interface IGrillaIndicadoresProps {
    licitaciones:IAntecedente[];
    descripcionFiltros: string;
    serieIPC : ISerieIPC | undefined;
    parametrosExcel?: IParametroExcel[];
}
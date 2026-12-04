
import * as React from 'react';
import type { IGrillaIndicadoresProps } from './IGrillaIndicadoresProps';
import TarjetaIndicador from '../TarjetaIndicador/TarjetaIndicador';
import styles from './GrillaIndicadores.modules.scss';
import {calcularIndicadores} from '../../../utilidades/calculoIndicadores'
import BotonExportarExcel from '../../BotonExportarExcel/BotonExportarExcel';
import type { IConfiguracionExcel } from '../../../exportacion/IConfiguracionExcel';

interface IIndicadorExcel {

    indicador: string;

    valor: number | undefined;

    unidad: string;

    descripcion: string;

}

const GrillaIndicadores = (
    props: IGrillaIndicadoresProps
): React.ReactElement => {
    const resultados = calcularIndicadores(props.licitaciones,props.serieIPC);

    
    const ultimoRegistroIPC = props.serieIPC?.data[
        props.serieIPC.data.length - 1
    ];

    const periodoIPC = ultimoRegistroIPC
        ? new Date(ultimoRegistroIPC[0] + 'T12:00:00')
            .toLocaleDateString('es-AR', {
                month: 'short',
                year: 'numeric'
            })
        : undefined;

    const montoActualizado = resultados.montoActualizadoTotal;

    const montoFormateado = montoActualizado === undefined
        ? '—'
        : `$ ${Math.round(montoActualizado / 1000000)
            .toLocaleString('es-AR')} M`;
    
            const formatoMillones = (valor: number): string =>
    `$ ${(valor / 1000000).toLocaleString('es-AR', {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    })} M`;

    const montoOriginal = resultados.montosActualizados > 0
        ? formatoMillones(resultados.montoOriginalTotal)
        : '—';

    const factorEquivalente = resultados.factorEquivalenteIPC === undefined
        ? '—'
        : `× ${resultados.factorEquivalenteIPC.toLocaleString('es-AR', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        })}`;

    const montoCorregido = resultados.montosActualizados > 0 &&
        resultados.montoActualizadoTotal !== undefined
        ? formatoMillones(resultados.montoActualizadoTotal)
        : '—';

    const indicadores = [
        {
            titulo: 'Procesos originales',
            valor: resultados.procesosOriginales,
            descripcion: 'Excluye prórrogas y ampliaciones'
        },
        {
            titulo: 'Empresas involucradas',
            valor: resultados.empresasInvolucradas,
            descripcion: 'Participantes o adjudicatarias únicas'
        },
        {
            titulo: 'Procesos adjudicado',
            valor: resultados.adjudicacionesConfirmadas,
            descripcion: 'Licitaciones con al menos una empresa ganadora'
        },
        {
            titulo: 'Monto actualizado IPC',
            valor: montoFormateado,
            descripcion:  periodoIPC
                ? `Pesos de ${periodoIPC} · ${resultados.montosActualizados} importes`
                : 'Esperando datos del IPC'
        }
    ];
    const indicadoresExcel: IIndicadorExcel[] = [
        {
            indicador: 'Procesos originales',

            valor: resultados.procesosOriginales,

            unidad: 'Procesos',

            descripcion:
                'Excluye prórrogas y ampliaciones'
        },

        {
            indicador: 'Empresas involucradas',

            valor: resultados.empresasInvolucradas,

            unidad: 'Empresas',

            descripcion:
                'Participantes o adjudicatarias únicas'
        },

        {
            indicador: 'Procesos adjudicados',

            valor: resultados.adjudicacionesConfirmadas,

            unidad: 'Procesos',

            descripcion:
                'Procesos originales con adjudicatarios'
        },

        {
            indicador: 'Monto original',

            valor: resultados.montosActualizados > 0
                ? resultados.montoOriginalTotal
                : undefined,

            unidad: 'ARS',

            descripcion:
                'Suma nominal de los importes que pudieron actualizarse'
        },

        {
            indicador: 'Factor IPC equivalente',

            valor: resultados.factorEquivalenteIPC,

            unidad: 'Factor',

            descripcion:
                'Relación entre monto actualizado y monto original'
        },

        {
            indicador: 'Monto actualizado IPC',

            valor: resultados.montosActualizados > 0
                ? resultados.montoActualizadoTotal
                : undefined,

            unidad: 'ARS',

            descripcion:
                `Pesos de ${periodoIPC || 'referencia pendiente'}`
        },

        {
            indicador: 'Importes actualizados',

            valor: resultados.montosActualizados,

            unidad: 'Registros',

            descripcion:
                'Importes positivos actualizados mediante IPC'
        },

        {
            indicador: 'Importes sin actualizar',

            valor: resultados.montosSinActualizar,

            unidad: 'Registros',

            descripcion:
                'Importes positivos que no pudieron actualizarse'
        }

    ];
    const configuracionExcel:
        IConfiguracionExcel<IIndicadorExcel> = {

        nombreArchivo: 'Licitaciones_Indicadores',

        nombreHoja: 'Indicadores',

        titulo: 'Indicadores del mercado público',

        datos: indicadoresExcel,

        columnas: [

            {
                encabezado: 'Indicador',

                ancho: 35,

                obtenerValor: registro =>
                    registro.indicador
            },

            {
                encabezado: 'Valor',

                ancho: 25,

                formato: '#,##0.##',

                obtenerValor: registro =>
                    registro.valor
            },

            {
                encabezado: 'Unidad',

                ancho: 15,

                obtenerValor: registro =>
                    registro.unidad
            },

            {
                encabezado: 'Descripción',

                ancho: 85,

                obtenerValor: registro =>
                    registro.descripcion
            }

        ],

        parametros: [

            ...(props.parametrosExcel ?? []),

            {
                nombre: 'Vista',

                valor: 'Explorar - Indicadores'
            },

            {
                nombre: 'Período de referencia IPC',

                valor: periodoIPC ||
                    'No disponible'
            },

            {
                nombre: 'Metodología competitiva',

                valor:
                    'Excluye prórrogas y ampliaciones'
            },

            {
                nombre: 'Metodología monetaria',

                valor:
                    'Incluye procesos originales y continuidad contractual'
            },

            {
                nombre: 'Advertencia',

                valor:
                    'Los montos nominales históricos no son directamente comparables entre períodos'
            }

        ]

    };

    return (
        <section className= {styles.grilla}>
            <div className={styles.accionesExportacion}>

                <BotonExportarExcel
                    configuracion={configuracionExcel}
                />

            </div>
            {indicadores.map(indicador => (
                <TarjetaIndicador
                    key={indicador.titulo}
                    titulo={indicador.titulo}
                    valor={indicador.valor}
                    descripcion={indicador.descripcion}
                />
            ))}

        <div className={styles.detalleMonetario}>
            <div className={styles.detalleTitulo}>
                Detalle de actualización monetaria
            </div>

            <div className={styles.detalleValores}>
                <div className={styles.detalleDato}>
                    <span>Monto original</span>
                    <strong>{montoOriginal}</strong>
                </div>

                <div className={styles.detalleDato}>
                    <span>Factor IPC equivalente</span>
                    <strong>{factorEquivalente}</strong>
                </div>

                <div className={styles.detalleDato}>
                    <span>Monto actualizado</span>
                    <strong>{montoCorregido}</strong>
                </div>
            </div>

            <div className={styles.detallePie}>
                {resultados.montosActualizados} importes ·
                {` Pesos de ${periodoIPC || 'referencia pendiente'}`}
                {resultados.montosSinActualizar > 0 &&
                    ` · ${resultados.montosSinActualizar} sin actualizar`}
            </div>
        </div>
        </section>
    );
};

export default GrillaIndicadores;

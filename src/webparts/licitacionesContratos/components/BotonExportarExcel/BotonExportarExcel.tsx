import * as React from 'react';

import styles from './BotonExportarExcel.module.scss';

import type { IBotonExportarExcelProps }
    from './IBotonExportarExcelProps';

import { exportarExcel }
    from '../../exportacion/exportarExcel';


const BotonExportarExcel = <T,>(

    props: IBotonExportarExcelProps<T>

): React.ReactElement => {

    const [exportando, setExportando] =
        React.useState<boolean>(false);

    const [error, setError] =
        React.useState<string>('');


    const hayDatos =
        props.configuracion.datos.length > 0;


    const manejarExportacion = async (): Promise<void> => {

        if (exportando || !hayDatos) {

            return;

        }

        setExportando(true);

        setError('');

        try {

            await exportarExcel(
                props.configuracion
            );

        } catch (error) {

            console.error(
                'Error al exportar a Excel:',
                error
            );

            setError(
                'No se pudo generar el archivo Excel.'
            );

        } finally {

            setExportando(false);

        }

    };


    return (

        <div className={styles.contenedor}>

            <button

                type="button"

                className={styles.boton}

                disabled={exportando || !hayDatos}

                aria-busy={exportando}

                onClick={manejarExportacion}

            >

                <span
                    className={styles.icono}
                    aria-hidden="true"
                >

                    {exportando ? '↻' : '↓'}

                </span>

                {

                    exportando

                        ? 'Exportando...'

                        : 'Exportar a Excel'

                }

            </button>

            {error && (

                <span
                    className={styles.error}
                    role="alert"
                >

                    {error}

                </span>

            )}

        </div>

    );

};

export default BotonExportarExcel;
// Guías de EncuaTaller. Los datos viven en guias.json, dentro del repositorio.
import guias from './guias.json';

export const listarGuias = () => guias;
export const buscarGuia = (id) => guias.find((g) => g.id === id) || null;

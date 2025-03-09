/**
 * Interface que define um contrato para serialização de dados.
 * 
 * @template D O tipo genérico dos dados que serão serializados.
 * 
 * O propósito principal de usar esta interface é permitir a serialização de instâncias de classes para que possam 
 * ser passadas de um processo para outro (como em processos filho). Ao serializar as instâncias de classes, 
 * é possível enviá-las para outro contexto (por exemplo, para um processo filho) e depois recuperar a classe no destino.
 * 
 * Isso permite passar dinamicamente informações e objetos complexos, como instâncias de classes, garantindo que possam
 * ser manipuladas e deserializadas corretamente no contexto do outro processo.
 * 
 * O uso do Symbol como um identificador para `PROVIDER` garante uma injeção de dependência segura e não conflitante, 
 * permitindo que diferentes implementações da interface possam ser usadas conforme necessário.
 */
export interface ISeriableDataContract {
    /**
     * Serializa os dados fornecidos para uma representação de string.
     * 
     * @param {D} data - Os dados a serem serializados.
     * @returns {String} A string representando os dados serializados.
     */
    serialize: <D> (data: D) => string;
}

export namespace ISeriableDataContract {
    /**
     * Um Symbol usado como identificador para injeção de dependência,
     * garantindo que a implementação correta da interface seja fornecida.
     */
    export const PROVIDER = Symbol('ISeriableDataContract')
}

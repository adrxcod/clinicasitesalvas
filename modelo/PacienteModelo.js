const db = require('./bd/Conexion');

class PacienteModelo {
    constructor(documento, nombres, telefono, correo, direccion) {
        this.documento = documento;
        this.nombres = nombres;
        this.telefono = telefono;
        this.correo = correo;
        this.direccion = direccion;
    }

    static async mostrarTodo() {
            try {
                const result = await db.query('SELECT * FROM paciente ORDER BY idpaciente');
                return result.rows;
            } catch (error) {
                console.error('Error en mostrarTodo:', error);
                throw error;
            }
        }

    static async mostrarDoc(id) {
        try {
            const result = await db.query(
                'SELECT * FROM paciente WHERE documento LIKE $1',
                [`%${id}%`] 
            );
            return result.rows;
        } catch (error) {
            console.error('Error en mostrarDoc:', error);
            throw error;
        }
    }
    async guardarPaciente() {
            const query = `
                INSERT INTO paciente (documento, nombres, telefono, correo, direccion)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING idpaciente
            `;
            const values = [this.documento, this.nombres, this.telefono, this.correo, this.direccion];
            try {
                const result = await db.query(query, values);
                this.idpaciente = result.rows[0].idpaciente;
                return this;
            } catch (error) {
                console.error('Error en guardar paciente:', error);
                throw error;
            }
        }
    
}

module.exports = PacienteModelo;
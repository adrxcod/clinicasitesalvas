const Paciente = require('../modelo/PacienteModelo');

const PacienteControlador = {
    async vistaTodo(req, res) {
        try {
            const pacientes = await Paciente.mostrarTodo();
            res.status(200).json(pacientes);
        } catch (error) {
            console.error('Error al mostrar pacientes:', error);
            res.status(500).json({ mensaje: 'Error al obtener los pacientes' });
        }
    },    
    async vistaDoc(req, res) {
        const { t1: id } = req.params;
        try {
            const pacientes = await Paciente.mostrarDoc(id);
            res.status(200).json(pacientes);
        } catch (error) {
            console.error('Error al mostrar pacientes:', error);
            res.status(500).json({ mensaje: 'Error al obtener el pacientes' });
        }
    },

    
    async crearPaciente(req, res) {
        const { t1: documento, t2: nombres, t3: telefono, t4: correo, t5: direccion } = req.body;
        if (!documento || !nombres || !telefono || !correo || !direccion) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }

        try {
            const nuevopaciente = new Paciente(documento, nombres, telefono, correo, direccion);
            const pacienteGuardado = await nuevopaciente.guardarPaciente();
            res.status(201).json(pacienteGuardado);
        } catch (error) {
            console.error('Error al crear paciente:', error);
            res.status(500).json({ mensaje: 'Error al crear el paciente' });
        }
    }    

};

module.exports = PacienteControlador;
const Sensor = require('../models/Sensor');

module.exports = {
  getSensors(req, res) {
    Sensor.getAll((err, sensors) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al obtener los sensores',
          error: err,
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Lista de sensores',
        data: sensors,
      });
    });
  },

  createSensor(req, res) {
    console.log('Body recibido:', req.body);
    Sensor.create(req.body, (err, sensor) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al crear el sensor',
          error: err,
        });
      }
      return res.status(201).json({
        success: true,
        message: 'Sensor creado correctamente',
        data: sensor,
      });
    });
  },

  updateSensor(req, res) {
    Sensor.update(req.params.id, req.body, (err, sensor) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al actualizar el sensor',
          error: err,
        });
      } else if (!sensor) {
        return res.status(404).json({
          success: false,
          message: 'Sensor no encontrado',
        });
      } else {
        return res.status(200).json({
          success: true,
          message: 'Sensor actualizado correctamente',
          data: sensor,
        });
      }
    });
  },

  deleteSensor(req, res) {
    Sensor.delete(req.params.id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al eliminar el sensor',
          error: err,
        });
      } else if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Sensor no encontrado',
        });
      } else {
        return res.status(200).json({
          success: true,
          message: 'Sensor eliminado correctamente',
        });
      }
    });
  },
};

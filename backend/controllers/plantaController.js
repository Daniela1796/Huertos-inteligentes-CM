const Planta = require('../models/planta');

module.exports = {
  getPlants(req, res) {
    Planta.getAll((err, plantas) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al obtener las plantas',
          error: err,
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Lista de plantas',
        data: plantas,
      });
    });
  },

  createPlant(req, res) {
    Planta.create(req.body, (err, planta) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al crear la planta',
          error: err,
        });
      }
      return res.status(201).json({
        success: true,
        message: 'Planta creada correctamente',
        data: planta,
      });
    });
  },

  updatePlant(req, res) {
    Planta.update(req.params.id, req.body, (err, planta) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al actualizar la planta',
          error: err,
        });
      } else if (!planta) {
        return res.status(404).json({
          success: false,
          message: 'Planta no encontrada',
        });
      } else {
        return res.status(200).json({
          success: true,
          message: 'Planta actualizada correctamente',
          data: planta,
        });
      }
    });
  },

  deletePlant(req, res) {
    Planta.delete(req.params.id, (err, planta) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error al eliminar la planta',
          error: err,
        });
      } else if (!planta) {
        return res.status(404).json({
          success: false,
          message: 'Planta no encontrada',
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Planta eliminada correctamente',
        data: planta,
      });
    });
  },
};

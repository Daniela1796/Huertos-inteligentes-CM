const db = require('../config/config'); // ← mismo que user.js

const Planta = {};

Planta.getAll = (result) => {
  const sql = `SELECT * FROM plants`;
  db.query(sql, (err, rows) => {
    if (err) {
      console.log('Error al listar plantas:', err);
      result(err, null);
    } else {
      console.log('Plantas encontradas:', rows.length);
      result(null, rows);
    }
  });
};

Planta.create = (data, result) => {
  const { name, type, humidity, lightLevel, healthStatus, description, image } =
    data;
  const sql = `INSERT INTO plants (name, type, humidity, lightLevel, healthStatus, description, image) 
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(
    sql,
    [name, type, humidity, lightLevel, healthStatus, description, image],
    (err, res) => {
      if (err) {
        console.log('Error al crear planta:', err);
        result(err, null);
      } else {
        console.log('Planta creada con id:', res.insertId);
        result(null, { id: res.insertId, ...data });
      }
    }
  );
};

Planta.update = (id, data, result) => {
  const { name, type, humidity, lightLevel, healthStatus, description, image } =
    data;
  const sql = `UPDATE plants SET name = ?, type = ?, humidity = ?, lightLevel = ?, healthStatus = ?, description = ?, image = ? WHERE id = ?`;
  db.query(
    sql,
    [name, type, humidity, lightLevel, healthStatus, description, image, id],
    (err, res) => {
      if (err) {
        console.log('Error al actualizar planta:', err);
        result(err, null);
      } else {
        console.log('Planta actualizada con id:', id);
        result(null, { id, ...data });
      }
    }
  );
};

Planta.delete = (id, result) => {
  const sql = `DELETE FROM plants WHERE id = ?`;
  db.query(sql, [id], (err, res) => {
    if (err) {
      console.log('Error al eliminar planta:', err);
      result(err, null);
    } else {
      console.log('Planta eliminada con id:', id);
      result(null, res);
    }
  });
};

module.exports = Planta;

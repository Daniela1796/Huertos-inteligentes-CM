const db = require('../config/config');

const Sensor = {};

Sensor.getAll = (result) => {
  const sql = `SELECT * FROM sensors`;
  db.query(sql, (err, rows) => {
    if (err) {
      console.log('Error al listar sensores:', err);
      result(err, null);
    } else {
      console.log('Sensores encontrados:', rows.length);
      result(null, rows);
    }
  });
};

Sensor.create = (data, result) => {
  const { name, type, value, plant_id } = data;
  const sql = `INSERT INTO sensors (name, type, value, plant_id) VALUES (?, ?, ?, ?)`;
  db.query(sql, [name, type, value, plant_id], (err, res) => {
    if (err) {
      result(err, null);
      return;
    }
    result(null, { id: res.insertId, ...data });
  });
};

Sensor.update = (id, data, result) => {
  const { name, type, value, plant_id, status, battery } = data;
  const sql = `UPDATE sensors SET name=?, type=?, value=?, plant_id=?, status=?, battery=?, last_sync=NOW() WHERE id=?`;
  db.query(
    sql,
    [name, type, value, plant_id, status, battery, id],
    (err, res) => {
      if (err) {
        result(err, null);
        return;
      }
      result(null, { id, ...data });
    }
  );
};

Sensor.delete = (id, result) => {
  // ← fuera de update
  const sql = `DELETE FROM sensors WHERE id = ?`;
  db.query(sql, [id], (err, res) => {
    if (err) {
      console.log('Error al eliminar sensor:', err);
      result(err, null);
    } else {
      console.log('Sensor eliminado con id:', id);
      result(null, res);
    }
  });
};

module.exports = Sensor;

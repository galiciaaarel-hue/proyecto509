require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// --- CONEXIÓN A MONGO LOCAL ---
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error Mongo:', err.message));

// --- MODELOS CON TUS NOMBRES REALES ---

// Servicios: usa tu colección 'servicios' que ya tienes
const Servicio = mongoose.model('Servicio', new mongoose.Schema({
  nombre: String,
  descripcion: String,
  precioDesde: Number,
  disponible: { type: Boolean, default: true },
  caracteristicas: [String],
  imagen: String
}, { collection: 'servicios', strict: false }));

// Cotizaciones: usa tu colección 'cotizacions' que sale en Compass
// Si en Compass se llama 'cotizaciones', cambia aquí abajo a 'cotizaciones'
const Cotizacion = mongoose.model('Cotizacion', new mongoose.Schema({
  nombre: String,
  telefono: String,
  email: String,
  servicio: String,
  mensaje: String,
  fecha: { type: Date, default: Date.now }
}, { collection: 'cotizaciones', strict: false }));

// Mensajes: usa tu colección 'mensajes'
const Mensaje = mongoose.model('Mensaje', new mongoose.Schema({
  nombre: String,
  telefono: String,
  email: String,
  mensaje: String,
  fecha: { type: Date, default: Date.now }
}, { collection: 'mensajes', strict: false }));

// --- RUTAS ---

// B) Obtener servicios desde Mongo
app.get('/api/servicios', async (req, res) => {
  try {
    const servicios = await Servicio.find();
    res.json(servicios);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Obtener un solo servicio por id
app.get('/api/servicios/:id', async (req, res) => {
  try {
    const servicio = await Servicio.findById(req.params.id);
    res.json(servicio);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// A) Guardar cotización desde el formulario
app.post('/api/cotizacion', async (req, res) => {
  try {
    const nueva = new Cotizacion(req.body);
    await nueva.save();
    res.json({ ok: true, mensaje: 'Cotización guardada' });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Guardar mensaje de contacto
app.post('/api/mensaje', async (req, res) => {
  try {
    const nuevo = new Mensaje(req.body);
    await nuevo.save();
    res.json({ ok: true, mensaje: 'Mensaje guardado' });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Ver cotizaciones guardadas (para que veas que sí se guardan)
app.get('/api/cotizaciones', async (req, res) => {
  try {
    const cotizaciones = await Cotizacion.find().sort({ fecha: -1 });
    res.json(cotizaciones);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend en http://localhost:${PORT}`));
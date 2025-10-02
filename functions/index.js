const functions = require('firebase-functions');
const axios = require('axios');
const cors = require('cors');

// ⚠️ Middleware CORS
const corsHandler = cors({ origin: true });

/**
 * Función HTTPS de Firebase que recibe datos vía POST y los reenvía a un Google Apps Script (GAS).
 *
 * Esta función está protegida con CORS para permitir solicitudes desde dominios externos,
 * y solo acepta peticiones HTTP con el método `POST`.
 *
 * @name enviarDatosAGoogleSheet
 * @function
 * @param {functions.https.Request} req - Objeto de solicitud HTTP entrante.
 * @param {functions.Response} res - Objeto de respuesta HTTP a retornar al cliente.
 *
 * @returns {void} No retorna valor directo, responde vía `res.send()`.
 */
exports.enviarDatosAGoogleSheet = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).send({ message: 'Solo se permite POST' });
    }

    const scriptUrl = 'https://script.google.com/macros/s/AKfycbwj7HDCq5ymZte0Agm5_pnw-3tgS47sBa66mhMfl-vhUx6f_1T3oAYg9_6ZHnqEhGdN6w/exec';

    try {
      // enviamos como x-www-form-urlencoded simulando "params"
      const response = await axios.post(scriptUrl, req.body);

      return res.status(200).send({ success: true, data: response.data });
    } catch (error) {
      console.error('❌ Error al enviar a GAS:', error.message);
      return res.status(500).send({ success: false, message: error.message });
    }
  });
});

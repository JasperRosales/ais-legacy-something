import { adaptAndSendToLegacy } from '../services/legacyAdapterService.js';

export const registerAdapter = async (req, res) => {
  try {
    const authResponse = req.body;
    console.log('Received from Auth:', authResponse);

    const result = await adaptAndSendToLegacy(authResponse);

    if (result.success) {
      res.status(200).json({
        success: true,
        message: result.message,
        legacyStudent: result.legacyResponse,
        token: result.token
      });
    } else {
      res.status(400).json({
        success: false,
        message: result.message,
        error: result.error
      });
    }
  } catch (error) {
    console.error('Adapter controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};


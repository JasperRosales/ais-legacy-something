import axios from 'axios';

import { LEGACY_URL } from '../config/env.js';

export const adaptAndSendToLegacy = async (authResponse) => {
  try {
    const { user, message, token } = authResponse;
    if (!user || !user.id || !user.firstName || !user.lastName || !user.email) {
      throw new Error('Invalid auth response: missing user fields');
    }

    const legacyStudent = {
      _id: user.id,
      name: `${user.firstName} ${user.lastName}`,
      birthdate: user.dateOfBirth || '2000-01-01T00:00:00.000Z',
      address: user.address || 'Unknown',
      program: (user.course ? `${user.course} ${user.major || ''}`.trim() : 'something'),
      studentStatus: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      __v: 0
    };

    const response = await axios.post(`${LEGACY_URL}`, legacyStudent, {
      headers: { 'Content-Type': 'application/json' }
    });

    return {
      success: true,
      message: 'Adapted and sent to legacy successfully',
      legacyResponse: response.data,
      token
    };
  } catch (error) {
  console.warn('Legacy adapter warning (non-fatal):', error.response?.data || error.message);
    return {
      success: false,
      message: 'Failed to send to legacy',
      error: error.response?.data || error.message
    };
  }
};

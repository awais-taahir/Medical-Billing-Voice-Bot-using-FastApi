// API Base URL - Update this to match your FastAPI backend
const API_BASE_URL = 'http://localhost:8000';

/**
 * Fetch patient information by ID
 * @param {string} id - Patient ID
 * @returns {Promise<Object>} Patient data
 */
export async function getPatient(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/patient?id=${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch patient: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching patient:', error);
    throw error;
  }
}

/**
 * Update claim status for a patient
 * @param {string} id - Patient ID
 * @param {string} status - Claim status (e.g., 'pending', 'approved', 'denied')
 * @returns {Promise<Object>} Updated claim data
 */
export async function updateClaim(id, status) {
  try {
    const response = await fetch(`${API_BASE_URL}/claim?id=${id}&status=${status}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to update claim: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating claim:', error);
    throw error;
  }
}

// In production (Vercel), frontend and backend are on the same domain.
// In dev, we use a relative path so Vite's proxy handles it.
const BASE_URL = '/api';

export async function getDemoAnalysis() {
  try {
    const response = await fetch(`${BASE_URL}/demo-analysis`);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch demo analysis: ${response.status} - ${errorText}`);
    }
    return response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export async function simulateScenario(baseData, adjustments) {
  try {
    const response = await fetch(`${BASE_URL}/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ baseData, adjustments }),
    });
    if (!response.ok) {
      throw new Error(`Failed to simulate scenario: ${response.status}`);
    }
    return response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export function downloadESGReport() {
  window.open(`${BASE_URL}/esg-report/pdf`, '_blank');
}

export function downloadBlockchainCertificate() {
  window.open(`${BASE_URL}/blockchain-certificate/pdf`, '_blank');
}

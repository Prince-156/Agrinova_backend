const axios = require('axios');
const fs = require('fs').promises;

class ImageAnalysisService {
  constructor() {
    this.apiKey = process.env.PLANT_ID_API_KEY;
    this.apiUrl = 'https://api.plant.id/v2/health_assessment';
  }

  async analyzeImage(imagePath) {
    try {
      const imageBase64 = await fs.readFile(imagePath, { encoding: 'base64' });

      const response = await axios.post(
        this.apiUrl,
        {
          images: [`data:image/jpeg;base64,${imageBase64}`],
          modifiers: ['crops_fast', 'similar_images'],
          disease_details: ['cause', 'common_names', 'classification', 'description', 'treatment', 'url']
        },
        {
          headers: {
            'Api-Key': this.apiKey,
            'Content-Type': 'application/json'
          }
        }
      );

      return this.parseResponse(response.data);
    } catch (error) {
      console.error('Image analysis error:', error.response?.data || error.message);
      throw new Error('Failed to analyze image');
    }
  }

  parseResponse(data) {
    const result = {
      isHealthy: data.is_healthy,
      diseaseDetected: null,
      confidence: 0,
      treatment: null,
      severity: 'low',
      details: null
    };

    if (!data.is_healthy && data.diseases && data.diseases.length > 0) {
      const topDisease = data.diseases[0];
      result.diseaseDetected = topDisease.name;
      result.confidence = topDisease.probability;
      result.treatment = topDisease.disease_details?.treatment?.chemical?.join(', ') || 
                        topDisease.disease_details?.treatment?.biological?.join(', ') ||
                        'Consult agricultural expert';
      result.severity = topDisease.probability > 0.7 ? 'high' : topDisease.probability > 0.4 ? 'medium' : 'low';
      result.details = topDisease.disease_details;
    }

    return result;
  }
}

module.exports = new ImageAnalysisService();

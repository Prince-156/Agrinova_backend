const { Scan, Crop } = require('../models');
const imageAnalysisService = require('../services/imageAnalysisService');

exports.createScan = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    const { cropId } = req.body;

    if (cropId) {
      const crop = await Crop.findOne({
        where: { id: cropId, userId: req.user.id }
      });
      if (!crop) {
        return res.status(404).json({ error: 'Crop not found' });
      }
    }

    const analysisResult = await imageAnalysisService.analyzeImage(req.file.path);

    const scan = await Scan.create({
      userId: req.user.id,
      cropId: cropId || null,
      imagePath: req.file.path,
      diseaseDetected: analysisResult.diseaseDetected,
      confidence: analysisResult.confidence,
      treatment: analysisResult.treatment,
      severity: analysisResult.severity,
      analysisResult: analysisResult.details
    });

    res.status(201).json({
      scan,
      analysis: {
        isHealthy: analysisResult.isHealthy,
        diseaseDetected: analysisResult.diseaseDetected,
        confidence: analysisResult.confidence,
        treatment: analysisResult.treatment,
        severity: analysisResult.severity
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getScans = async (req, res) => {
  try {
    const scans = await Scan.findAll({
      where: { userId: req.user.id },
      include: [{ model: Crop, attributes: ['cropName', 'cropType'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(scans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getScanById = async (req, res) => {
  try {
    const scan = await Scan.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [{ model: Crop, attributes: ['cropName', 'cropType'] }]
    });

    if (!scan) {
      return res.status(404).json({ error: 'Scan not found' });
    }

    res.json(scan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteScan = async (req, res) => {
  try {
    const scan = await Scan.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!scan) {
      return res.status(404).json({ error: 'Scan not found' });
    }

    await scan.destroy();
    res.json({ message: 'Scan deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

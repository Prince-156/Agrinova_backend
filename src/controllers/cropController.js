const { Crop } = require('../models');

exports.createCrop = async (req, res) => {
  try {
    const { cropName, cropType, plantingDate, expectedHarvestDate, area, status } = req.body;

    const crop = await Crop.create({
      userId: req.user.id,
      cropName,
      cropType,
      plantingDate,
      expectedHarvestDate,
      area,
      status
    });

    res.status(201).json(crop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCrops = async (req, res) => {
  try {
    const crops = await Crop.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.json(crops);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCropById = async (req, res) => {
  try {
    const crop = await Crop.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!crop) {
      return res.status(404).json({ error: 'Crop not found' });
    }

    res.json(crop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCrop = async (req, res) => {
  try {
    const crop = await Crop.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!crop) {
      return res.status(404).json({ error: 'Crop not found' });
    }

    await crop.update(req.body);
    res.json(crop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteCrop = async (req, res) => {
  try {
    const crop = await Crop.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!crop) {
      return res.status(404).json({ error: 'Crop not found' });
    }

    await crop.destroy();
    res.json({ message: 'Crop deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

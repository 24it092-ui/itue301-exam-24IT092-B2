const validateParcel = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;

  if (!originHubId || typeof originHubId !== 'string' || originHubId.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'originHubId is required',
    });
  }

  if (!destinationCity || typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'destinationCity must be a non-empty string',
    });
  }

  const weight = Number(weightKg);
  if (weightKg === undefined || weightKg === null || typeof weightKg === 'boolean' || Number.isNaN(weight) || weight <= 0) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be a valid positive number',
    });
  }

  const allowedServices = ['standard', 'express'];
  if (serviceType !== undefined && !allowedServices.includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: 'serviceType must be either standard or express',
    });
  }

  next();
};

module.exports = validateParcel;

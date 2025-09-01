const Client = require('../models/Client');
const asyncHandler = require('express-async-handler');

// @desc    Get all clients for a user
// @route   GET /api/clients
// @access  Private
const getClients = asyncHandler(async (req, res) => {
  const clients = await Client.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json(clients);
});

// @desc    Get single client
// @route   GET /api/clients/:id
// @access  Private
const getClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  // Check if client belongs to user
  if (client.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.status(200).json(client);
});

// @desc    Create new client
// @route   POST /api/clients
// @access  Private
const createClient = asyncHandler(async (req, res) => {
  const { nom, prenom, email, telephone, adresse, taille, description, mesures } = req.body;

  if (!nom || !prenom || !email || !telephone || !adresse || !taille) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const client = await Client.create({
    nom,
    prenom,
    email,
    telephone,
    adresse,
    taille,
    description,
    mesures: mesures || [],
    user: req.user._id
  });

  res.status(201).json(client);
});

// @desc    Update client
// @route   PUT /api/clients/:id
// @access  Private
const updateClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  // Check if client belongs to user
  if (client.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedClient = await Client.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json(updatedClient);
});

// @desc    Delete client
// @route   DELETE /api/clients/:id
// @access  Private
const deleteClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  // Check if client belongs to user
  if (client.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await Client.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: 'Client removed' });
});

module.exports = {
  getClients,
  getClient,
  createClient,
  updateClient,
  deleteClient
};

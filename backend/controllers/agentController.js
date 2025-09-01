const Agent = require('../models/Agent');
const asyncHandler = require('express-async-handler');

// @desc    Get all agents for a user
// @route   GET /api/agents
// @access  Private
const getAgents = asyncHandler(async (req, res) => {
  const agents = await Agent.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json(agents);
});

// @desc    Get single agent
// @route   GET /api/agents/:id
// @access  Private
const getAgent = asyncHandler(async (req, res) => {
  const agent = await Agent.findById(req.params.id);

  if (!agent) {
    res.status(404);
    throw new Error('Agent not found');
  }

  // Check if agent belongs to user
  if (agent.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.status(200).json(agent);
});

// @desc    Create new agent
// @route   POST /api/agents
// @access  Private
const createAgent = asyncHandler(async (req, res) => {
  const { nom, prenom, email, telephone, specialite, salaire } = req.body;

  if (!nom || !prenom || !email || !telephone) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const agent = await Agent.create({
    nom,
    prenom,
    email,
    telephone,
    specialite,
    salaire,
    user: req.user._id
  });

  res.status(201).json(agent);
});

// @desc    Update agent
// @route   PUT /api/agents/:id
// @access  Private
const updateAgent = asyncHandler(async (req, res) => {
  const agent = await Agent.findById(req.params.id);

  if (!agent) {
    res.status(404);
    throw new Error('Agent not found');
  }

  // Check if agent belongs to user
  if (agent.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedAgent = await Agent.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json(updatedAgent);
});

// @desc    Delete agent
// @route   DELETE /api/agents/:id
// @access  Private
const deleteAgent = asyncHandler(async (req, res) => {
  const agent = await Agent.findById(req.params.id);

  if (!agent) {
    res.status(404);
    throw new Error('Agent not found');
  }

  // Check if agent belongs to user
  if (agent.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await Agent.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: 'Agent removed' });
});

module.exports = {
  getAgents,
  getAgent,
  createAgent,
  updateAgent,
  deleteAgent
};

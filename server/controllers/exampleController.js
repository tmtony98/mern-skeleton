import Example from "../models/Example.js";

export const getExamples = async (_req, res, next) => {
  try {
    const examples = await Example.find();
    res.json(examples);
  } catch (error) {
    next(error);
  }
};

export const createExample = async (req, res, next) => {
  try {
    const example = await Example.create(req.body);
    res.status(201).json(example);
  } catch (error) {
    next(error);
  }
};

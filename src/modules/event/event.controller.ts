import type { NextFunction, Request, RequestHandler, Response } from "express";
import { eventService } from "./event.service";
import { AppResponse } from "../../utils/appResponse";
import { AppError } from "../../utils/appError";

const createEvent: RequestHandler = async (req, res) => {
  try {
    console.log({token: req.user.id});

    const result = await eventService.createEvent({
      ...req.body,
      organizer_id: req.user.id,
    });

    return res.json(
      new AppResponse(true, "event created successfully", result),
    );
  } catch (error) {
    console.log(error)
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

const getAllEvents: RequestHandler = async (req, res) => {
  try {
    const result = await eventService.getAllEvents();
    console.log({ result });
    return res.json(
      new AppResponse(true, "Events retrieved successfully", result),
    );
  } catch (error) {
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

const getSingleEventById: RequestHandler = async (req, res) => {
  try {
    const eventId = Number(req.params.id);

    if (!eventId) {
      throw new AppError(400, false, "invalid id");
    }

    const result = await eventService.getSingleEventById(eventId);
    return res.json(
      new AppResponse(true, "Events retrieved successfully", result),
    );
  } catch (error) {
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

const updateEvent: RequestHandler = async (req, res) => {
  try {
    const eventId = Number(req.params.id);

    if (!eventId) {
      throw new AppError(400, false, "invalid id");
    }

    const result = await eventService.updateEvent(eventId, req.body);
    return res.json(
      new AppResponse(true, "Event updated successfully", result),
    );
  } catch (error) {
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

export const eventController = {
  createEvent,
  getAllEvents,
  getSingleEventById,
  updateEvent,
};

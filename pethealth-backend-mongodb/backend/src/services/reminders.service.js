import { Reminder } from '../models/index.js';
import { notFound } from '../utils/httpError.js';
import { createResourceService } from './resource.service.js';

export const remindersService = createResourceService({
  Model: Reminder,
  required: ['petId', 'title', 'date'],
  defaults: { type: 'other', note: '', done: false },
});

export async function toggleReminder(userId, id) {
  const reminder = await Reminder.findOne({ _id: id, userId });
  if (!reminder) throw notFound('Reminder not found');
  reminder.done = !reminder.done;
  await reminder.save();
  return reminder.toJSON();
}

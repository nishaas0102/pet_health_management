import { isoDays } from '../utils/dates.js';

export const emptyState = () => ({
  owner: { name: 'Pet Parent', role: 'Pet Owner' },
  pets: [],
  records: [],
  medicines: [],
  reminders: [],
});

export const makeSeed = () => ({
  owner: { name: 'Pet Parent', role: 'Pet Owner' },
  pets: [
    { id: 'pet-1', name: 'Bruno', species: 'Dog', breed: 'Golden Retriever', age: 3, gender: 'Male', weight: 28, nextCheckup: isoDays(14), image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80' },
    { id: 'pet-2', name: 'Luna', species: 'Cat', breed: 'Persian Cat', age: 2, gender: 'Female', weight: 4.5, nextCheckup: isoDays(20), image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80' },
    { id: 'pet-3', name: 'Coco', species: 'Rabbit', breed: 'Mini Lop Rabbit', age: 1, gender: 'Female', weight: 1.8, nextCheckup: isoDays(7), image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80' },
  ],
  records: [
    { id: 'rec-1', petId: 'pet-1', type: 'Vaccination', title: 'Rabies vaccine', date: isoDays(-200), notes: 'No reaction.' },
    { id: 'rec-2', petId: 'pet-1', type: 'Vet Visit', title: 'Skin allergy check', date: isoDays(-90), notes: 'Prescribed a medicated shampoo.' },
    { id: 'rec-3', petId: 'pet-2', type: 'Vaccination', title: 'FVRCP booster', date: isoDays(-150), notes: '' },
    { id: 'rec-4', petId: 'pet-3', type: 'Checkup', title: 'Dental check', date: isoDays(-60), notes: 'Teeth in good shape.' },
  ],
  medicines: [
    { id: 'med-1', petId: 'pet-1', name: 'Flea & tick chew', dosage: '1 tablet', frequency: 'Monthly', startDate: isoDays(-20), endDate: isoDays(100), notes: 'Give with food.' },
    { id: 'med-2', petId: 'pet-3', name: 'Probiotic paste', dosage: '0.5 ml', frequency: 'Twice daily', startDate: isoDays(-5), endDate: isoDays(7), notes: '' },
  ],
  reminders: [
    { id: 'rem-1', petId: 'pet-1', type: 'vaccination', title: "Bruno's Vaccination", note: 'Annual vaccination', date: isoDays(1), done: false },
    { id: 'rem-2', petId: 'pet-2', type: 'checkup', title: "Luna's Vet Checkup", note: 'Regular health check', date: isoDays(4), done: false },
    { id: 'rem-3', petId: 'pet-3', type: 'medicine', title: "Coco's Medicine", note: 'Medicine refill', date: isoDays(7), done: false },
  ],
});

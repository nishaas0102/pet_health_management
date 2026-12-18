import { createContext, useContext, useEffect, useState } from 'react';
import { addDays, DEFAULT_IMAGES } from '../utils/helpers';
import { useAuth } from '../auth/AuthProvider';

const PetContext = createContext(null);
const BASE_STORAGE_KEY = 'pethealth-data-v1';

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* Starter data shown the first time the app opens */
const makeSeed = () => ({
  owner: { name: 'Pet Parent', role: 'Pet Owner' },
  pets: [
    { id: 'pet-1', name: 'Bruno', species: 'Dog', breed: 'Golden Retriever', age: 3, gender: 'Male', weight: 28, nextCheckup: addDays(14), image: DEFAULT_IMAGES.Dog },
    { id: 'pet-2', name: 'Luna', species: 'Cat', breed: 'Persian Cat', age: 2, gender: 'Female', weight: 4.5, nextCheckup: addDays(20), image: DEFAULT_IMAGES.Cat },
    { id: 'pet-3', name: 'Coco', species: 'Rabbit', breed: 'Mini Lop Rabbit', age: 1, gender: 'Female', weight: 1.8, nextCheckup: addDays(7), image: DEFAULT_IMAGES.Rabbit },
  ],
  records: [
    { id: 'rec-1', petId: 'pet-1', type: 'Vaccination', title: 'Rabies vaccine', date: addDays(-200), notes: 'No reaction.' },
    { id: 'rec-2', petId: 'pet-1', type: 'Vet Visit', title: 'Skin allergy check', date: addDays(-90), notes: 'Prescribed a medicated shampoo.' },
    { id: 'rec-3', petId: 'pet-2', type: 'Vaccination', title: 'FVRCP booster', date: addDays(-150), notes: '' },
    { id: 'rec-4', petId: 'pet-3', type: 'Checkup', title: 'Dental check', date: addDays(-60), notes: 'Teeth in good shape.' },
  ],
  medicines: [
    { id: 'med-1', petId: 'pet-1', name: 'Flea & tick chew', dosage: '1 tablet', frequency: 'Monthly', startDate: addDays(-20), endDate: addDays(100), notes: 'Give with food.' },
    { id: 'med-2', petId: 'pet-3', name: 'Probiotic paste', dosage: '0.5 ml', frequency: 'Twice daily', startDate: addDays(-5), endDate: addDays(7), notes: '' },
  ],
  reminders: [
    { id: 'rem-1', petId: 'pet-1', type: 'vaccination', title: "Bruno's Vaccination", note: 'Annual vaccination', date: addDays(1), done: false },
    { id: 'rem-2', petId: 'pet-2', type: 'checkup', title: "Luna's Vet Checkup", note: 'Regular health check', date: addDays(4), done: false },
    { id: 'rem-3', petId: 'pet-3', type: 'medicine', title: "Coco's Medicine", note: 'Medicine refill', date: addDays(7), done: false },
  ],
});

const makeEmpty = (owner = 'Pet Parent') => ({
  owner: { name: owner, role: 'Pet Owner' },
  pets: [],
  records: [],
  medicines: [],
  reminders: [],
});

const load = (storageKey, user) => {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : makeEmpty(user?.name || 'Pet Parent');
  } catch {
    return makeEmpty(user?.name || 'Pet Parent');
  }
};

export function PetProvider({ children }) {
  const { user } = useAuth();
  const storageKey = user ? `${BASE_STORAGE_KEY}:${user.id}` : `${BASE_STORAGE_KEY}:guest`;
  const [data, setData] = useState(() => load(storageKey, user));

  useEffect(() => {
    setData(load(storageKey, user));
  }, [storageKey, user?.id]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      /* storage full or blocked - ignore */
    }
  }, [data, storageKey]);

  const addItem = (key, item) =>
    setData((d) => ({ ...d, [key]: [...d[key], { ...item, id: uid() }] }));

  const deleteItem = (key, id) =>
    setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id) }));

  const addPet = (pet) => {
    const id = uid();
    setData((d) => ({
      ...d,
      pets: [...d.pets, { ...pet, id }],
      // automatically create a checkup reminder
      reminders: pet.nextCheckup
        ? [
            ...d.reminders,
            {
              id: uid(),
              petId: id,
              type: 'checkup',
              title: `${pet.name}'s Vet Checkup`,
              note: 'Regular health check',
              date: pet.nextCheckup,
              done: false,
            },
          ]
        : d.reminders,
    }));
    return id;
  };

  const deletePet = (id) =>
    setData((d) => ({
      ...d,
      pets: d.pets.filter((p) => p.id !== id),
      records: d.records.filter((r) => r.petId !== id),
      medicines: d.medicines.filter((m) => m.petId !== id),
      reminders: d.reminders.filter((r) => r.petId !== id),
    }));

  const toggleReminder = (id) =>
    setData((d) => ({
      ...d,
      reminders: d.reminders.map((r) => (r.id === id ? { ...r, done: !r.done } : r)),
    }));

  const value = {
    ...data,
    addPet,
    deletePet,
    addRecord: (r) => addItem('records', r),
    deleteRecord: (id) => deleteItem('records', id),
    addMedicine: (m) => addItem('medicines', m),
    deleteMedicine: (id) => deleteItem('medicines', id),
    addReminder: (r) => addItem('reminders', { ...r, done: false }),
    deleteReminder: (id) => deleteItem('reminders', id),
    toggleReminder,
    updateOwner: (owner) => setData((d) => ({ ...d, owner })),
    resetData: () => setData(makeSeed()),
    clearData: () =>
      setData((d) => ({ owner: d.owner, pets: [], records: [], medicines: [], reminders: [] })),
  };

  return <PetContext.Provider value={value}>{children}</PetContext.Provider>;
}

export const usePets = () => {
  const ctx = useContext(PetContext);
  if (!ctx) throw new Error('usePets must be used inside <PetProvider>');
  return ctx;
};
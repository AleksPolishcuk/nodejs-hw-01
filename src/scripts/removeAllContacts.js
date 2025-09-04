import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  try {
    const contacts = await readContacts();
    const initialCount = contacts.length;

    if (initialCount === 0) {
      return 0;
    }
    await writeContacts([]);

    return initialCount;
  } catch (error) {
    await console.error(error);
    throw error;
  }
};

await removeAllContacts();

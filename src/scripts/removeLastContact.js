import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const contacts = await readContacts();
    const initialCount = contacts.length;

    if (initialCount === 0) {
      return null;
    }
    const updatedContacts = contacts.slice(0, -1);
    const removeLastContact = contacts[contacts.length - 1];

    await writeContacts(updatedContacts);

    return removeLastContact;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

await removeLastContact();

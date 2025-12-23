import { type ContactSubmission, type InsertContact } from "@shared/schema";

export interface IStorage {
  submitContactForm(contact: InsertContact): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private contacts: Map<number, ContactSubmission>;
  private currentId: number;

  constructor() {
    this.contacts = new Map();
    this.currentId = 1;
  }

  async submitContactForm(insertContact: InsertContact): Promise<ContactSubmission> {
    const id = this.currentId++;
    const contact: ContactSubmission = { ...insertContact, id };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();

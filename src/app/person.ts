import { Injectable } from '@angular/core';
import { Person } from './person.model';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private readonly STORAGE_KEY = 'persons';

  private loadAll(): Person[] {
    const json = localStorage.getItem(this.STORAGE_KEY);
    if (!json) {
      return [];
    }
    try {
      return JSON.parse(json) as Person[];
    } catch {
      return [];
    }
  }

  private saveAll(persons: Person[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(persons));
  }

  getAll(): Person[] {
    return this.loadAll();
  }

  getByIndex(index: number): Person | null {
    const persons = this.loadAll();
    if (index < 0 || index >= persons.length) {
      return null;
    }
    return persons[index];
  }

  add(person: Person): void {
    const persons = this.loadAll();
    persons.push(person);
    this.saveAll(persons);
  }

  delete(index: number): void {
    const persons = this.loadAll();
    if (index < 0 || index >= persons.length) {
      return;
    }
    persons.splice(index, 1);
    this.saveAll(persons);
  }
}

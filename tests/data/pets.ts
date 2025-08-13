import { faker } from "@faker-js/faker";
import { PetStatus } from "./types";

export class Pet {
  readonly id: number;
  readonly name: string;
  readonly photoUrl: string;
  readonly tags: { id: number; name: string }[];
  readonly status: PetStatus;

  constructor(id: number, name: string, photoUrl: string, tags: { id: number; name: string }[], status: PetStatus) {
    this.id = id;
    this.name = name;
    this.photoUrl = photoUrl;
    this.tags = tags;
    this.status = status;
  }

static createFakePet(): Pet {
  const id = Math.floor(Math.random() * 1000000);
  const name = faker.person.firstName() + ' the Dog';
  const photoUrl = faker.image.urlLoremFlickr({ category: 'animals' });
  const tags = [{ id: 0, name: faker.word.noun() }, { id: 1, name: faker.word.noun() } ];
  const status: PetStatus = 'available';
  return new Pet(id, name, photoUrl, tags, status);
}

 static filterPetsWithoutMandatoryFields(PetArray: Pet[] = []) {
    for (const pet of PetArray) {
    if (pet.id && pet.name && pet.status) {
      console.log(`Pet ID: ${pet.id}, Name: ${pet.name}, Status: ${pet.status}`);
    } else {
      PetArray.splice(PetArray.indexOf(pet), 1); 
    }
  }
}

static petCount(PetArray: Pet[] = []){
  const nameCount = {};
  for (const pet of PetArray) {
    if (nameCount[pet.name]) {
      nameCount[pet.name]++;
    } else {
      nameCount[pet.name] = 1; 
    }
    if (nameCount[pet.name] > 1) {
      console.log(`Pet ${pet.name} has been repeated ${nameCount[pet.name]} times`);
    }
  }
}
}
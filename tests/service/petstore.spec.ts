import test, { expect } from "@playwright/test";
import { User } from "../data/user";
import { Pet } from "../data/pets";

test('create user', async ({ request, baseURL }) => {
  const user = User.createFakeUser(); 
  const response = await request.post(`${baseURL}/user`, {
    data: user,
    headers: {
    }
  });
    console.log(`Response status: ${response.status()}`);
    const responseBody = await response.json(); 
    console.log(`Response body: ${JSON.stringify(responseBody)}`); 
    expect(response.ok()).toBeTruthy();
    console.log(JSON.stringify(user));
  });

test('pet by status', async ({ request, baseURL }) => {
  const response = await request.get(`${baseURL}/pet/findByStatus`, { 
    headers: {
      'Content-Type': 'application/json',
    },
    params: {
      status: 'sold'
    },
  });
  const responseBody = await response.json(); 
  const petClass: Pet[] = [];
  petClass.push(...responseBody);
  Pet.filterPetsWithoutMandatoryFields(petClass);
  Pet.petCount(petClass);
});
import { faker } from '@faker-js/faker';

export class User {
  constructor(
    public readonly id: number,
    public readonly username: string,
    public readonly firstname: string,
    public readonly lastname: string,
    public readonly email: string,
    public readonly password: string,
    public readonly phone: string,
    public readonly userStatus: number = 1
  ) {}
  
  static createFakeUser(): User {
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const user = new User(
      Math.floor(Math.random() * 100000),
      firstname.toLowerCase() + '.' + lastname.toLowerCase(),
      firstname,
      lastname,
      firstname.toLowerCase() + '.' + lastname.toLowerCase() + '@yopmail.com',
      faker.internet.password(),
      faker.phone.number(),
    );
    return user;
  }
}
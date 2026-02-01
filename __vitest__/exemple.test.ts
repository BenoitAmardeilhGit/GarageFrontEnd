import { expect, describe, it } from 'vitest';
import { UserEntity, UserModel } from '../src/core/entities/user';

const user: UserEntity = {
  id: 1,
  identifiant: 'bob',
  password: 'string',
  firstname: 'string',
  lastname: 'string',
  car: [],
  created: 'string',
};

const userCreated = UserModel.create(user);

describe('UserModel', () => {
  it('le retour est bien de la même instance', () => {
    expect(userCreated).toBeInstanceOf(UserModel);
  })

  it('exporte les bonne propriétées', () => {
    expect(userCreated.id).toBeTypeOf('number');
    expect(userCreated.identifiant).toBeTypeOf('string');
    expect(userCreated.password).toBeTypeOf('string');
    expect(userCreated.firstname).toBeTypeOf('string');
    expect(userCreated.lastname).toBeTypeOf('string');
    expect(userCreated.car).toBeTypeOf('object');
    expect(userCreated.created).toBeTypeOf('string');
  })
})
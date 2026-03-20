import { graphql } from './gql';

const UPDATE_USER = graphql(`
  mutation UpdateUser($input: UpdateUserType!) {
    updateUser(input: $input) {
      id
      name
      surname
      email
      phone
      street
      city
      state
      zip
      number
    }
  }
`);
const CREATE_USER = graphql(`
  mutation CreateUser($input: CreateUserType!) {
    createUser(input: $input) {
      id
      name
      surname
      email
      phone
      street
      city
      state
      zip
      number
    }
  }
`);

const GET_USER = graphql(`
  query GetSingleUser($id: ID!) {
    user(id: $id) {
      id
      name
      surname
      email
      phone
      street
      city
      state
      zip
      number
    }
  }
`);

const GET_DATA = graphql(`
  query GetUsersTable {
    users {
      id
      name
      surname
      email
      phone
    }
  }
`);

const SEARCH_DATA = graphql(`
  query SearchUsersTable($query: String!) {
    queryUsers(query: $query){
      id
      name
      surname
      email
      phone
    }
  }
`);

const DELETE_USER = graphql(`
  mutation DeleteUser($id: ID!, $email: String!, $phone: String!) {
    deleteUser(email: $email, id: $id, phone: $phone) {
      id 
    }
  }
`);

export { UPDATE_USER, CREATE_USER, GET_USER, GET_DATA, DELETE_USER, SEARCH_DATA };
/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation UpdateUser($input: UpdateUserType!) {\n    updateUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n": typeof types.UpdateUserDocument,
    "\n  mutation CreateUser($input: CreateUserType!) {\n    createUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n": typeof types.CreateUserDocument,
    "\n  query GetSingleUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n": typeof types.GetSingleUserDocument,
    "\n  query GetUsersTable {\n    users {\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n": typeof types.GetUsersTableDocument,
    "\n  query SearchUsersTable($query: String!) {\n    queryUsers(query: $query){\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n": typeof types.SearchUsersTableDocument,
    "\n  mutation DeleteUser($id: ID!, $email: String!, $phone: String!) {\n    deleteUser(email: $email, id: $id, phone: $phone) {\n      id \n    }\n  }\n": typeof types.DeleteUserDocument,
};
const documents: Documents = {
    "\n  mutation UpdateUser($input: UpdateUserType!) {\n    updateUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n": types.UpdateUserDocument,
    "\n  mutation CreateUser($input: CreateUserType!) {\n    createUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n": types.CreateUserDocument,
    "\n  query GetSingleUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n": types.GetSingleUserDocument,
    "\n  query GetUsersTable {\n    users {\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n": types.GetUsersTableDocument,
    "\n  query SearchUsersTable($query: String!) {\n    queryUsers(query: $query){\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n": types.SearchUsersTableDocument,
    "\n  mutation DeleteUser($id: ID!, $email: String!, $phone: String!) {\n    deleteUser(email: $email, id: $id, phone: $phone) {\n      id \n    }\n  }\n": types.DeleteUserDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateUser($input: UpdateUserType!) {\n    updateUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateUser($input: UpdateUserType!) {\n    updateUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateUser($input: CreateUserType!) {\n    createUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n"): (typeof documents)["\n  mutation CreateUser($input: CreateUserType!) {\n    createUser(input: $input) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetSingleUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n"): (typeof documents)["\n  query GetSingleUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      surname\n      email\n      phone\n      street\n      city\n      state\n      zip\n      number\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUsersTable {\n    users {\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n"): (typeof documents)["\n  query GetUsersTable {\n    users {\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchUsersTable($query: String!) {\n    queryUsers(query: $query){\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n"): (typeof documents)["\n  query SearchUsersTable($query: String!) {\n    queryUsers(query: $query){\n      id\n      name\n      surname\n      email\n      phone\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteUser($id: ID!, $email: String!, $phone: String!) {\n    deleteUser(email: $email, id: $id, phone: $phone) {\n      id \n    }\n  }\n"): (typeof documents)["\n  mutation DeleteUser($id: ID!, $email: String!, $phone: String!) {\n    deleteUser(email: $email, id: $id, phone: $phone) {\n      id \n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;
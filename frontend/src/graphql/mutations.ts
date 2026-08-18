import { gql } from "@apollo/client";
import type { CategoryColor } from "@/lib/category-meta";
import type { Category, Transaction, TransactionType, User } from "./types";

// ---------- Auth ----------

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

export interface LoginData {
  login: { token: string; user: User };
}

export interface LoginVariables {
  input: { email: string; password: string };
}

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

export interface RegisterData {
  register: { token: string; user: User };
}

export interface RegisterVariables {
  input: { name: string; email: string; password: string };
}

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
      name
      email
    }
  }
`;

export interface UpdateProfileData {
  updateProfile: User;
}

export interface UpdateProfileVariables {
  input: { name: string };
}

// ---------- Categorias ----------

const CATEGORY_FIELDS = gql`
  fragment CategoryFields on Category {
    id
    title
    description
    icon
    color
    transactionCount
  }
`;

export const CREATE_CATEGORY = gql`
  ${CATEGORY_FIELDS}
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      ...CategoryFields
    }
  }
`;

export interface CreateCategoryData {
  createCategory: Category;
}

export interface CreateCategoryVariables {
  input: {
    title: string;
    description?: string | null;
    icon: string;
    color: CategoryColor;
  };
}

export const UPDATE_CATEGORY = gql`
  ${CATEGORY_FIELDS}
  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
    updateCategory(id: $id, input: $input) {
      ...CategoryFields
    }
  }
`;

export interface UpdateCategoryData {
  updateCategory: Category;
}

export interface UpdateCategoryVariables {
  id: string;
  input: {
    title?: string;
    description?: string | null;
    icon?: string;
    color?: CategoryColor;
  };
}

export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id) {
      id
    }
  }
`;

export interface DeleteCategoryData {
  deleteCategory: { id: string };
}

export interface DeleteCategoryVariables {
  id: string;
}

// ---------- Transações ----------

const TRANSACTION_FIELDS = gql`
  fragment TransactionFields on Transaction {
    id
    description
    date
    amountInCents
    type
    category {
      id
      title
      icon
      color
    }
  }
`;

export const CREATE_TRANSACTION = gql`
  ${TRANSACTION_FIELDS}
  mutation CreateTransaction($input: CreateTransactionInput!) {
    createTransaction(input: $input) {
      ...TransactionFields
    }
  }
`;

export interface CreateTransactionData {
  createTransaction: Transaction;
}

export interface CreateTransactionVariables {
  input: {
    description: string;
    date: string;
    amountInCents: number;
    type: TransactionType;
    categoryId: string;
  };
}

export const UPDATE_TRANSACTION = gql`
  ${TRANSACTION_FIELDS}
  mutation UpdateTransaction($id: ID!, $input: UpdateTransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      ...TransactionFields
    }
  }
`;

export interface UpdateTransactionData {
  updateTransaction: Transaction;
}

export interface UpdateTransactionVariables {
  id: string;
  input: {
    description?: string;
    date?: string;
    amountInCents?: number;
    type?: TransactionType;
    categoryId?: string;
  };
}

export const DELETE_TRANSACTION = gql`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id) {
      id
    }
  }
`;

export interface DeleteTransactionData {
  deleteTransaction: { id: string };
}

export interface DeleteTransactionVariables {
  id: string;
}

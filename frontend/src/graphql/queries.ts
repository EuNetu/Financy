import { gql } from "@apollo/client";
import type {
  Category,
  CategorySummary,
  Transaction,
  TransactionType,
  User,
} from "./types";

export const ME = gql`
  query Me {
    me {
      id
      name
      email
    }
  }
`;

export interface MeData {
  me: User;
}

export const DASHBOARD = gql`
  query Dashboard {
    dashboard {
      balanceInCents
      monthIncomeInCents
      monthExpenseInCents
      recentTransactions {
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
      categorySummaries {
        categoryId
        title
        icon
        color
        transactionCount
        totalInCents
      }
    }
  }
`;

export interface DashboardData {
  dashboard: {
    balanceInCents: number;
    monthIncomeInCents: number;
    monthExpenseInCents: number;
    recentTransactions: Transaction[];
    categorySummaries: CategorySummary[];
  };
}

export const TRANSACTIONS = gql`
  query Transactions(
    $page: Int
    $perPage: Int
    $search: String
    $type: TransactionType
    $categoryId: ID
    $month: Int
    $year: Int
  ) {
    transactions(
      page: $page
      perPage: $perPage
      search: $search
      type: $type
      categoryId: $categoryId
      month: $month
      year: $year
    ) {
      items {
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
      totalCount
      page
      perPage
      totalPages
    }
  }
`;

export interface TransactionsVariables {
  page?: number;
  perPage?: number;
  search?: string | null;
  type?: TransactionType | null;
  categoryId?: string | null;
  month?: number | null;
  year?: number | null;
}

export interface TransactionsData {
  transactions: {
    items: Transaction[];
    totalCount: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

export const CATEGORIES = gql`
  query Categories {
    categories {
      id
      title
      description
      icon
      color
      transactionCount
    }
  }
`;

export interface CategoriesData {
  categories: Category[];
}

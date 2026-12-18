export interface DynamoPrimaryKey {
  PK: string;
  SK: string;
}

export interface Gsi1Key {
  GSI1PK: string;
  GSI1SK: string;
}

export interface Gsi2Key {
  GSI2PK: string;
  GSI2SK: string;
}

export class DynamoKeyBuilder {
  // User Profile (userId = AWS Cognito 'sub')
  static userProfile(userId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: 'PROFILE' };
  }

  // Category
  static category(userId: string, categoryId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `CATEGORY#${categoryId}` };
  }

  static categoryPrefix(): string {
    return 'CATEGORY#';
  }

  // Expense (Option B: direct Get/Update/Delete via expenseId)
  static expense(userId: string, expenseId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `EXPENSE#${expenseId}` };
  }

  static expensePrefix(): string {
    return 'EXPENSE#';
  }

  static expenseDateGsi1(userId: string, dateIso: string, expenseId: string): Gsi1Key {
    return {
      GSI1PK: `USER#${userId}#EXPENSE`,
      GSI1SK: `${dateIso}#${expenseId}`,
    };
  }

  static expenseCategoryGsi2(
    userId: string,
    categoryId: string,
    dateIso: string,
    expenseId: string,
  ): Gsi2Key {
    return {
      GSI2PK: `USER#${userId}#CAT#${categoryId}`,
      GSI2SK: `EXPENSE#${dateIso}#${expenseId}`,
    };
  }

  // Income
  static income(userId: string, incomeId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `INCOME#${incomeId}` };
  }

  static incomePrefix(): string {
    return 'INCOME#';
  }

  static incomeDateGsi1(userId: string, dateIso: string, incomeId: string): Gsi1Key {
    return {
      GSI1PK: `USER#${userId}#INCOME`,
      GSI1SK: `${dateIso}#${incomeId}`,
    };
  }

  static incomeCategoryGsi2(
    userId: string,
    categoryId: string,
    dateIso: string,
    incomeId: string,
  ): Gsi2Key {
    return {
      GSI2PK: `USER#${userId}#CAT#${categoryId}`,
      GSI2SK: `INCOME#${dateIso}#${incomeId}`,
    };
  }

  // Budget
  static budget(userId: string, budgetId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `BUDGET#${budgetId}` };
  }

  static budgetPrefix(): string {
    return 'BUDGET#';
  }

  static budgetPeriodGsi1(userId: string, periodStart: string, budgetId: string): Gsi1Key {
    return {
      GSI1PK: `USER#${userId}#BUDGET`,
      GSI1SK: `${periodStart}#${budgetId}`,
    };
  }

  // Receipt
  static receipt(userId: string, receiptId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `RECEIPT#${receiptId}` };
  }

  static receiptByExpenseGsi1(userId: string, expenseId: string, receiptId: string): Gsi1Key {
    return {
      GSI1PK: `USER#${userId}#EXP#${expenseId}`,
      GSI1SK: `RECEIPT#${receiptId}`,
    };
  }

  // Notification (Sparse GSI1 for unread only)
  static notification(userId: string, notificationId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `NOTIF#${notificationId}` };
  }

  static notificationPrefix(): string {
    return 'NOTIF#';
  }

  static unreadNotificationGsi1(userId: string, createdAtIso: string): Gsi1Key {
    return {
      GSI1PK: `USER#${userId}#UNREAD`,
      GSI1SK: createdAtIso,
    };
  }

  // Pre-aggregated Monthly Summary
  static monthlySummary(userId: string, yearMonth: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `SUMMARY#${yearMonth}` };
  }
}

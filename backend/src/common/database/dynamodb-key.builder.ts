export interface DynamoPrimaryKey{
    PK: string,
    SK: string,
}

export class DynamoKeyBuilder {
  
  static userProfile(userId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `PROFILE` };
  }

  static userEmailLookup(email: string): DynamoPrimaryKey {
    return { PK: `EMAIL#${email.toLowerCase().trim()}`, SK: 'USER' };
  }

  static category(userId: string, categoryId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `CATEGORY#${categoryId}` };
  }

  static categoryPrefix(): string {
    return 'CATEGORY#';
  }

  static expense(
    userId: string,
    dateIso: string,
    expenseId: string,
  ): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `EXPENSE#${dateIso}#${expenseId}` };
  }

  static expensePrefix(yearMonth?: string): string {
    return yearMonth ? `EXPENSE#${yearMonth}` : 'EXPENSE#';
  }

  static income(userId: string, dateIso: string, incomeId: string,): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `INCOME#${dateIso}#${incomeId}` };
  }

  static incomePrefix(yearMonth?: string): string {
    return yearMonth ? `INCOME#${yearMonth}` : 'INCOME#';
  }

  static budget(userId: string, yearMonth: string, categoryId: string,): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `BUDGET#${yearMonth}#${categoryId}` };
  }

  static budgetPrefix(yearMonth?: string): string {
    return yearMonth ? `BUDGET#${yearMonth}#` : 'BUDGET#';
  }

  static receipt(userId: string, receiptId: string): DynamoPrimaryKey {
    return { PK: `USER#${userId}`, SK: `RECEIPT#${receiptId}` };
  }

  static receiptPrefix(): string {
    return 'RECEIPT#';
  }

}
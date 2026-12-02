export function formatData<T>(data: T[]): string {
  return data.map((item) => JSON.stringify(item)).join("\n");
}

export class ReportGenerator<T> {
  private data: T[];

  constructor(data: T[]) {
    this.data = data;
  }
  generate(): string {
    return `
========== REPORT ==========

Total Items: ${this.data.length}

${formatData(this.data)}

============================
`;
  }
}

export abstract class Exporter {
  abstract export(data: object[]): string;
}

export class JsonExporter extends Exporter {
  export(data: object[]): string {
    return JSON.stringify(data);
  }
}

export class CsvExporter extends Exporter {
  export(data: object[]): string {
    const firstItem = data[0];

    if (!firstItem) {
      return "";
    }

    const headers = Object.keys(firstItem);

    const rows = data.map((item) => Object.values(item).join(","));

    return [headers.join(","), ...rows].join("\n");
  }
}

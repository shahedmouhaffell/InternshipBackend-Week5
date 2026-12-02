export function timing(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    const startTime = Date.now();

    try {
      const result = await originalMethod.apply(this, args);
      return result;
    } finally {
      const endTime = Date.now();

      console.log(
        `${propertyKey} executed in ${endTime - startTime}ms`
      );
    }
  };

  return descriptor;
}

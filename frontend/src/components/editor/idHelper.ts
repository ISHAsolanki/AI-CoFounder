let counter = 0;
export const v4 = (): string => {
  counter++;
  return `el-${Date.now()}-${counter}-${Math.random().toString(36).slice(2, 8)}`;
};

import { useState } from "react";

export const useDocSelection = (initial: string[] = []) => {
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>(initial);

  return { selectedDocIds, setSelectedDocIds };
};

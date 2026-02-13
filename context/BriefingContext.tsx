import React, { createContext, useContext, useState } from "react";

export type BriefingData = {
  date: string;
  projet: string;
  lieu: string;
  site: string;
  jourNuit: "Jour" | "Nuit" | "";
  intervenants: string[];
  objectif: string;
  risques: string[];
  mesures: string[];
  valide: boolean;
  heureValidation: string | null;
};

type ContextType = {
  data: BriefingData;
  update: (fields: Partial<BriefingData>) => void;
};

const BriefingContext = createContext<ContextType | null>(null);

export const BriefingProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<BriefingData>({
    date: new Date().toISOString().split("T")[0],
    projet: "",
    lieu: "",
    site: "",
    jourNuit: "",
    intervenants: [],
    objectif: "",
    risques: [],
    mesures: [],
    valide: false,
    heureValidation: null,
  });

  const update = (fields: Partial<BriefingData>) =>
    setData(prev => ({ ...prev, ...fields }));

  return (
    <BriefingContext.Provider value={{ data, update }}>
      {children}
    </BriefingContext.Provider>
  );
};

export const useBriefing = () => {
  const ctx = useContext(BriefingContext);
  if (!ctx) throw new Error("useBriefing must be used inside BriefingProvider");
  return ctx;
};

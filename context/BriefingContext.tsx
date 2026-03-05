import React, { createContext, useContext, useState } from "react";

/* ================= TYPES ================= */

export type EPIStandardState = "oui" | "non" | "mauvais" | "";
export type EPISpecifiqueState = "charge" | "mauvais" | "";

export type EPIData = {
  tenueHV: EPIStandardState;
  casque: EPIStandardState;
  chaussures: EPIStandardState;
  lunettes: EPIStandardState;
  gants: EPIStandardState;
  auditive: EPIStandardState;
  fsTunnel: EPISpecifiqueState;
  lampe: EPISpecifiqueState;
};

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

  epi: EPIData;

  /* NOUVEAU : observation */
  observation: string;

  /* SIGNATURE */
  signature: string | null;

  valide: boolean;
  heureValidation: string | null;
};

type ContextType = {
  data: BriefingData;
  update: (fields: Partial<BriefingData>) => void;
};

/* ================= CONTEXT ================= */

const defaultEPI: EPIData = {
  tenueHV: "",
  casque: "",
  chaussures: "",
  lunettes: "",
  gants: "",
  auditive: "",
  fsTunnel: "",
  lampe: "",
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

    epi: defaultEPI,

    /* OBSERVATION */
    observation: "",

    /* SIGNATURE */
    signature: null,

    valide: false,
    heureValidation: null,
  });

  const update = (fields: Partial<BriefingData>) => {
    setData((prev) => ({
      ...prev,
      ...fields,
      epi: fields.epi ? { ...prev.epi, ...fields.epi } : prev.epi,
    }));
  };

  return (
    <BriefingContext.Provider value={{ data, update }}>
      {children}
    </BriefingContext.Provider>
  );
};

export const useBriefing = () => {
  const ctx = useContext(BriefingContext);
  if (!ctx) {
    throw new Error("useBriefing must be used inside BriefingProvider");
  }
  return ctx;
};
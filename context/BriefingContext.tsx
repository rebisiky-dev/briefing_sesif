import React, { createContext, useContext, useState } from "react";

/* ================= TYPES ================= */

export type Objectif = {
  id: string;
  objectif: string;
};

export type BriefingData = {
  date: string;
  projet: string;
  lieu: string;
  site: string;
  jourNuit: "Jour" | "Nuit" | "";
  intervenants: string[];

  objectifs: Objectif[];

  risques: string[];
  mesures: string[];

  photos: string[];
  observation: string;

  signature: string | null;
  signatureChef: string | null;

  valide: boolean;
  heureValidation: string | null;
};

/* ================= CONTEXT TYPE ================= */

type ContextType = {
  data: BriefingData;

  update: (fields: Partial<BriefingData>) => void;
  reset: () => void;

  setDate: (d: string) => void;

  setObjectifs: (objs: Objectif[]) => void;

  toggleRisque: (r: string) => void;
  toggleMesure: (m: string) => void;

  setRisques: (list: string[]) => void;
  setMesures: (list: string[]) => void;

  addPhoto: (uri: string) => void;
  removePhoto: (uri: string) => void;

  setObservation: (txt: string) => void;

  setSignature: (sig: string) => void;
  setSignatureChef: (sig: string) => void;
};

const BriefingContext = createContext<ContextType | null>(null);

/* ================= PROVIDER ================= */

export const BriefingProvider = ({ children }: { children: React.ReactNode }) => {
  const initialState: BriefingData = {
    date: new Date().toISOString().split("T")[0],
    projet: "",
    lieu: "",
    site: "",
    jourNuit: "",
    intervenants: [],

    objectifs: [],
    risques: [],
    mesures: [],

    photos: [],
    observation: "",

    signature: null,
    signatureChef: null,

    valide: false,
    heureValidation: null,
  };

  const [data, setData] = useState<BriefingData>(initialState);

  /* ================= UPDATE ================= */

  const update = (fields: Partial<BriefingData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  /* ================= RESET ================= */

  const reset = () => {
    setData(initialState);
  };

  /* ================= DATE ================= */

  const setDate = (d: string) => {
    setData(prev => ({ ...prev, date: d }));
  };

  /* ================= OBJECTIFS ================= */

  const setObjectifs = (objs: Objectif[]) => {
    setData(prev => ({ ...prev, objectifs: objs }));
  };

  /* ================= RISQUES ================= */

  const toggleRisque = (r: string) => {
    setData(prev => {
      const exists = prev.risques.includes(r);

      return {
        ...prev,
        risques: exists
          ? prev.risques.filter(x => x !== r)
          : [...prev.risques, r],
      };
    });
  };

  const setRisques = (list: string[]) => {
    setData(prev => ({ ...prev, risques: list }));
  };

  /* ================= MESURES ================= */

  const toggleMesure = (m: string) => {
    setData(prev => {
      const exists = prev.mesures.includes(m);

      return {
        ...prev,
        mesures: exists
          ? prev.mesures.filter(x => x !== m)
          : [...prev.mesures, m],
      };
    });
  };

  const setMesures = (list: string[]) => {
    setData(prev => ({ ...prev, mesures: list }));
  };

  /* ================= PHOTOS ================= */

  const addPhoto = (uri: string) => {
    setData(prev => ({
      ...prev,
      photos: [...prev.photos, uri],
    }));
  };

  const removePhoto = (uri: string) => {
    setData(prev => ({
      ...prev,
      photos: prev.photos.filter(p => p !== uri),
    }));
  };

  /* ================= OBSERVATION ================= */

  const setObservation = (txt: string) => {
    setData(prev => ({ ...prev, observation: txt }));
  };

  /* ================= SIGNATURE ================= */

  const setSignature = (sig: string) => {
    setData(prev => ({ ...prev, signature: sig }));
  };

  const setSignatureChef = (sig: string) => {
    setData(prev => ({ ...prev, signatureChef: sig }));
  };

  return (
    <BriefingContext.Provider
      value={{
        data,
        update,
        reset,
        setDate,

        setObjectifs,

        toggleRisque,
        toggleMesure,

        setRisques,
        setMesures,

        addPhoto,
        removePhoto,

        setObservation,

        setSignature,
        setSignatureChef,
      }}
    >
      {children}
    </BriefingContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useBriefing = () => {
  const ctx = useContext(BriefingContext);

  if (!ctx) {
    throw new Error("useBriefing must be used inside BriefingProvider");
  }

  return ctx;
};
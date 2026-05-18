import { create } from 'zustand';

export interface CLO {
  id: string;
  bloomLevel: string;
  description: string;
}

interface AppState {
  inputText: string;
  setInputText: (text: string) => void;
  uploadedFile: File | null;
  setUploadedFile: (file: File | null) => void;
  isProcessing: boolean;
  setIsProcessing: (status: boolean) => void;
  rawResult: string;
  setRawResult: (result: string) => void;
  clos: CLO[];
  setClos: (clos: CLO[]) => void;
  skills: string[];
  setSkills: (skills: string[]) => void;
  history: Array<{ id: string, date: string, clos: CLO[], skills: string[] }>;
  addToHistory: (entry: { id: string, date: string, clos: CLO[], skills: string[] }) => void;
}

export const useAppStore = create<AppState>((set) => ({
  inputText: '',
  setInputText: (text) => set({ inputText: text }),
  uploadedFile: null,
  setUploadedFile: (file) => set({ uploadedFile: file }),
  isProcessing: false,
  setIsProcessing: (status) => set({ isProcessing: status }),
  rawResult: '',
  setRawResult: (result) => set({ rawResult: result }),
  clos: [],
  setClos: (clos) => set({ clos }),
  skills: [],
  setSkills: (skills) => set({ skills }),
  history: [],
  addToHistory: (entry) => set((state) => ({ history: [entry, ...state.history] })),
}));

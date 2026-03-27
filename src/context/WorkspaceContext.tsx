import React, { createContext, useContext, useState, ReactNode } from 'react';

interface WorkspaceContextType {
  code: string;
  setCode: (code: string) => void;
  output: string[];
  setOutput: (output: string[]) => void;
  isCompiling: boolean;
  setIsCompiling: (isCompiling: boolean) => void;
  runCode: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider = ({ children }: { children: ReactNode }) => {
  const [code, setCode] = useState(`// Paste your problematic code here
function debugMe() {
  const vibe = "off";
  if (vibe === "off") {
    console.log("Need a vibe check...");
  }
  return vibe;
}`);
  const [output, setOutput] = useState<string[]>([
    '$ tsc workspace.ts',
    '$ node workspace.js',
    'Vibe check passed. No critical errors found.',
    'Flow remains steady. Ready for next iteration.'
  ]);
  const [isCompiling, setIsCompiling] = useState(false);

  const runCode = () => {
    setIsCompiling(true);
    setOutput(['$ tsc workspace.ts...', 'Compiling...']);
    
    setTimeout(() => {
      const newOutput = [
        '$ tsc workspace.ts',
        '$ node workspace.js',
        `[${new Date().toLocaleTimeString()}] Execution started...`,
        'Vibe check: 84% positive.',
        'Analysis complete: Logic flow is straightforward.',
        'Ready for next iteration.'
      ];
      setOutput(newOutput);
      setIsCompiling(false);
    }, 1500);
  };

  return (
    <WorkspaceContext.Provider value={{ code, setCode, output, setOutput, isCompiling, setIsCompiling, runCode }}>
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};

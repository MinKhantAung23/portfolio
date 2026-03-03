"use client";

import { useState, createContext, useContext } from "react";
import { AnimatePresence } from "framer-motion";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { ContactModal } from "@/components/ui/ContactModal";

const ModalContext = createContext<any>(null);
export const useModals = () => useContext(ModalContext);

export function HomeClientWrapper({ children }: { children: React.ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <ModalContext.Provider value={{ setSelectedProject, setIsContactOpen }}>
      {children}

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isContactOpen && (
          <ContactModal onClose={() => setIsContactOpen(false)} />
        )}
      </AnimatePresence>
    </ModalContext.Provider>
  );
}
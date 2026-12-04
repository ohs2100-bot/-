import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { cmsRepository } from '../services/cmsRepository';
import type {
  CmsDataState,
  ConsultationRequest,
  ConsultationStatus,
  LegalColumn,
  SeoSettings,
  SiteContentSettings,
  SocialLinksSettings,
  SuccessCase,
  ThemeSettings,
} from '../types/cms';

interface CmsContextValue {
  data: CmsDataState;
  updateContent: (patch: Partial<SiteContentSettings>) => void;
  updateTheme: (patch: Partial<ThemeSettings>) => void;
  updateSeo: (patch: Partial<SeoSettings>) => void;
  updateSocial: (patch: Partial<SocialLinksSettings>) => void;
  updateAdminPassword: (nextPassword: string) => void;
  addCase: (item: Omit<SuccessCase, 'id' | 'createdAt'>) => void;
  updateCase: (id: string, patch: Partial<Omit<SuccessCase, 'id' | 'createdAt'>>) => void;
  deleteCase: (id: string) => void;
  addColumn: (item: Omit<LegalColumn, 'id' | 'createdAt'>) => void;
  updateColumn: (id: string, patch: Partial<Omit<LegalColumn, 'id' | 'createdAt'>>) => void;
  deleteColumn: (id: string) => void;
  submitConsultation: (
    item: Omit<ConsultationRequest, 'id' | 'status' | 'createdAt'>
  ) => ConsultationRequest;
  updateConsultationStatus: (id: string, status: ConsultationStatus) => void;
  deleteConsultation: (id: string) => void;
  resetAllData: () => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => boolean;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CmsDataState>(() => cmsRepository.load());

  useEffect(() => {
    cmsRepository.save(data);
  }, [data]);

  const updateContent = useCallback((patch: Partial<SiteContentSettings>) => {
    setData((prev) => ({
      ...prev,
      content: { ...prev.content, ...patch },
    }));
  }, []);

  const updateTheme = useCallback((patch: Partial<ThemeSettings>) => {
    setData((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...patch },
    }));
  }, []);

  const updateSeo = useCallback((patch: Partial<SeoSettings>) => {
    setData((prev) => ({
      ...prev,
      seo: { ...prev.seo, ...patch },
    }));
  }, []);

  const updateSocial = useCallback((patch: Partial<SocialLinksSettings>) => {
    setData((prev) => ({
      ...prev,
      social: { ...prev.social, ...patch },
    }));
  }, []);

  const updateAdminPassword = useCallback((nextPassword: string) => {
    const trimmed = nextPassword.trim();
    if (!trimmed) return;
    setData((prev) => ({ ...prev, adminPassword: trimmed }));
  }, []);

  const addCase = useCallback((item: Omit<SuccessCase, 'id' | 'createdAt'>) => {
    const newItem: SuccessCase = {
      ...item,
      id: generateId('case'),
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      cases: [newItem, ...prev.cases],
    }));
  }, []);

  const updateCase = useCallback(
    (id: string, patch: Partial<Omit<SuccessCase, 'id' | 'createdAt'>>) => {
      setData((prev) => ({
        ...prev,
        cases: prev.cases.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
    },
    []
  );

  const deleteCase = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      cases: prev.cases.filter((c) => c.id !== id),
    }));
  }, []);

  const addColumn = useCallback((item: Omit<LegalColumn, 'id' | 'createdAt'>) => {
    const newItem: LegalColumn = {
      ...item,
      id: generateId('col'),
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      columns: [newItem, ...prev.columns],
    }));
  }, []);

  const updateColumn = useCallback(
    (id: string, patch: Partial<Omit<LegalColumn, 'id' | 'createdAt'>>) => {
      setData((prev) => ({
        ...prev,
        columns: prev.columns.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
    },
    []
  );

  const deleteColumn = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      columns: prev.columns.filter((c) => c.id !== id),
    }));
  }, []);

  const submitConsultation = useCallback(
    (item: Omit<ConsultationRequest, 'id' | 'status' | 'createdAt'>) => {
      const created: ConsultationRequest = {
        ...item,
        id: generateId('req'),
        status: '상담 대기',
        createdAt: new Date().toISOString(),
      };
      setData((prev) => ({
        ...prev,
        consultations: [created, ...prev.consultations],
      }));
      return created;
    },
    []
  );

  const updateConsultationStatus = useCallback((id: string, status: ConsultationStatus) => {
    setData((prev) => ({
      ...prev,
      consultations: prev.consultations.map((req) =>
        req.id === id ? { ...req, status } : req
      ),
    }));
  }, []);

  const deleteConsultation = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      consultations: prev.consultations.filter((req) => req.id !== id),
    }));
  }, []);

  const resetAllData = useCallback(() => {
    const fresh = cmsRepository.reset();
    setData(fresh);
  }, []);

  const exportBackupJson = useCallback(() => {
    return cmsRepository.exportJson(data);
  }, [data]);

  const importBackupJson = useCallback((raw: string) => {
    try {
      const imported = cmsRepository.importJson(raw);
      setData(imported);
      return true;
    } catch {
      return false;
    }
  }, []);

  return (
    <CmsContext.Provider
      value={{
        data,
        updateContent,
        updateTheme,
        updateSeo,
        updateSocial,
        updateAdminPassword,
        addCase,
        updateCase,
        deleteCase,
        addColumn,
        updateColumn,
        deleteColumn,
        submitConsultation,
        updateConsultationStatus,
        deleteConsultation,
        resetAllData,
        exportBackupJson,
        importBackupJson,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms는 CmsProvider 내부에서만 호출할 수 있습니다.');
  }
  return ctx;
}

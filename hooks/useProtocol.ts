'use client';
import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Protocol, TemplateType, emptyProtocol } from '@/lib/types';
import { getTemplate } from '@/lib/templates';
import { saveProtocol, getProtocol } from '@/lib/storage';

export function useProtocol(id?: string, template?: TemplateType) {
  const [protocol, setProtocol] = useState<Protocol | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    if (id) {
      const existing = getProtocol(id);
      if (existing) {
        setProtocol(existing);
        return;
      }
    }
    if (template) {
      const templateData = getTemplate(template);
      const now = new Date().toISOString();
      setProtocol({
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
        ...templateData,
      });
    } else {
      const now = new Date().toISOString();
      setProtocol({
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
        ...emptyProtocol('custom'),
      });
    }
  }, [id, template]);

  const update = useCallback(<K extends keyof Protocol>(section: K, value: Protocol[K]) => {
    setProtocol((prev) => {
      if (!prev) return prev;
      return { ...prev, [section]: value, updatedAt: new Date().toISOString() };
    });
  }, []);

  const save = useCallback(() => {
    if (!protocol) return;
    setIsSaving(true);
    saveProtocol(protocol);
    setLastSaved(new Date());
    setTimeout(() => setIsSaving(false), 500);
  }, [protocol]);

  const goToStep = useCallback((step: number) => {
    if (protocol) saveProtocol(protocol);
    setCurrentStep(step);
  }, [protocol]);

  const nextStep = useCallback(() => {
    if (protocol) saveProtocol(protocol);
    setCurrentStep((s) => Math.min(s + 1, 12));
  }, [protocol]);

  const prevStep = useCallback(() => {
    setCurrentStep((s) => Math.max(s - 1, 1));
  }, []);

  return { protocol, update, save, isSaving, lastSaved, currentStep, goToStep, nextStep, prevStep };
}

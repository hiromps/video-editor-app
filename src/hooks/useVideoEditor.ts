import { useState } from 'react';
import { VideoAsset, EditState, Template, TabName } from '../types';

export const useVideoEditor = () => {
  const [currentTab, setCurrentTab] = useState<TabName>('Import');
  const [selectedVideo, setSelectedVideo] = useState<VideoAsset | null>(null);
  const [editState, setEditState] = useState<EditState>({
    startTime: 0,
    endTime: 0,
    texts: [],
  });

  const updateEditState = (updates: Partial<EditState>) => {
    setEditState(prev => ({ ...prev, ...updates }));
  };

  const addText = (content: string, orientation: 'horizontal' | 'vertical' = 'horizontal') => {
    const newText = {
      id: Date.now().toString(),
      content,
      orientation,
      position: { x: 50, y: 50 },
      style: {
        fontSize: 24,
        color: '#ffffff',
      },
    };
    
    setEditState(prev => ({
      ...prev,
      texts: [...prev.texts, newText],
    }));
  };

  const updateText = (textId: string, updates: any) => {
    setEditState(prev => ({
      ...prev,
      texts: prev.texts.map(text => 
        text.id === textId ? { ...text, ...updates } : text
      ),
    }));
  };

  const removeText = (textId: string) => {
    setEditState(prev => ({
      ...prev,
      texts: prev.texts.filter(text => text.id !== textId),
    }));
  };

  const applyTemplate = (template: Template) => {
    setEditState(prev => ({
      ...prev,
      selectedTemplateId: template.id,
    }));
  };

  const resetEditor = () => {
    setSelectedVideo(null);
    setEditState({
      startTime: 0,
      endTime: 0,
      texts: [],
    });
    setCurrentTab('Import');
  };

  return {
    currentTab,
    setCurrentTab,
    selectedVideo,
    setSelectedVideo,
    editState,
    updateEditState,
    addText,
    updateText,
    removeText,
    applyTemplate,
    resetEditor,
  };
};
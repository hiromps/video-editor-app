export interface VideoAsset {
  id: string;
  uri: string;
  duration: number;
  width: number;
  height: number;
  filename: string;
}

export interface TextElement {
  id: string;
  content: string;
  orientation: 'horizontal' | 'vertical';
  position: {
    x: number;
    y: number;
  };
  style: {
    fontSize: number;
    color: string;
    fontWeight?: 'normal' | 'bold';
  };
}

export interface EditState {
  startTime: number; // seconds
  endTime: number; // seconds
  texts: TextElement[];
  selectedTemplateId?: string;
}

export interface Template {
  id: string;
  name: string;
  preview: string;
  textStyles: {
    fontSize: number;
    color: string;
    position: {
      x: number;
      y: number;
    };
    orientation: 'horizontal' | 'vertical';
  }[];
}

export interface ExportSettings {
  resolution: '720p' | '1080p';
  quality: 'low' | 'medium' | 'high';
  format: 'mp4';
}

export type TabName = 'Import' | 'Edit' | 'Templates' | 'Export';
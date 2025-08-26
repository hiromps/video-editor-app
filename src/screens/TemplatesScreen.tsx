import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { Template } from '../types';

interface TemplatesScreenProps {
  onTemplateSelect: (template: Template) => void;
  selectedTemplateId?: string;
}

const mockTemplates: Template[] = [
  {
    id: 'template1',
    name: '縦書きクラシック',
    preview: 'https://via.placeholder.com/150x200?text=縦書き',
    textStyles: [{
      fontSize: 28,
      color: '#2c3e50',
      position: { x: 80, y: 50 },
      orientation: 'vertical',
    }],
  },
  {
    id: 'template2',
    name: '横書きモダン',
    preview: 'https://via.placeholder.com/200x150?text=横書き',
    textStyles: [{
      fontSize: 32,
      color: '#e74c3c',
      position: { x: 20, y: 80 },
      orientation: 'horizontal',
    }],
  },
  {
    id: 'template3',
    name: '縦書き和風',
    preview: 'https://via.placeholder.com/150x200?text=和風',
    textStyles: [{
      fontSize: 24,
      color: '#8b4513',
      position: { x: 70, y: 40 },
      orientation: 'vertical',
    }],
  },
  {
    id: 'template4',
    name: '横書きポップ',
    preview: 'https://via.placeholder.com/200x150?text=ポップ',
    textStyles: [{
      fontSize: 36,
      color: '#ff6b6b',
      position: { x: 30, y: 60 },
      orientation: 'horizontal',
    }],
  },
  {
    id: 'template5',
    name: '縦書き書道',
    preview: 'https://via.placeholder.com/150x200?text=書道',
    textStyles: [{
      fontSize: 30,
      color: '#000000',
      position: { x: 75, y: 30 },
      orientation: 'vertical',
    }],
  },
  {
    id: 'template6',
    name: '横書きビジネス',
    preview: 'https://via.placeholder.com/200x150?text=ビジネス',
    textStyles: [{
      fontSize: 26,
      color: '#34495e',
      position: { x: 25, y: 70 },
      orientation: 'horizontal',
    }],
  },
];

export const TemplatesScreen: React.FC<TemplatesScreenProps> = ({
  onTemplateSelect,
  selectedTemplateId,
}) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>テンプレートを選択してください</Text>
        <Text style={styles.subHeaderText}>
          動画にテキストを追加する際のスタイルが適用されます
        </Text>
      </View>

      <View style={styles.templatesGrid}>
        {mockTemplates.map((template) => (
          <TouchableOpacity
            key={template.id}
            style={[
              styles.templateItem,
              selectedTemplateId === template.id && styles.selectedTemplate,
            ]}
            onPress={() => onTemplateSelect(template)}
          >
            <View style={styles.templatePreview}>
              <View style={[
                styles.previewBox,
                template.textStyles[0].orientation === 'vertical' 
                  ? styles.verticalPreview 
                  : styles.horizontalPreview
              ]}>
                <Text style={[
                  styles.previewText,
                  {
                    color: template.textStyles[0].color,
                    fontSize: template.textStyles[0].fontSize / 2,
                    writingDirection: template.textStyles[0].orientation === 'vertical' 
                      ? 'ltr' as any : 'auto' as any,
                  }
                ]}>
                  {template.textStyles[0].orientation === 'vertical' 
                    ? 'サンプル\nテキスト' 
                    : 'サンプルテキスト'
                  }
                </Text>
              </View>
            </View>
            
            <Text style={styles.templateName}>{template.name}</Text>
            
            <View style={styles.templateInfo}>
              <Text style={styles.templateDetail}>
                {template.textStyles[0].orientation === 'vertical' ? '縦書き' : '横書き'}
              </Text>
              <Text style={styles.templateDetail}>
                サイズ: {template.textStyles[0].fontSize}px
              </Text>
            </View>
            
            {selectedTemplateId === template.id && (
              <View style={styles.selectedIndicator}>
                <Text style={styles.selectedText}>選択中</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.resetSection}>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => onTemplateSelect({ 
            id: '', 
            name: '', 
            preview: '', 
            textStyles: [] 
          })}
        >
          <Text style={styles.resetButtonText}>テンプレートをリセット</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subHeaderText: {
    fontSize: 14,
    color: '#666',
  },
  templatesGrid: {
    padding: 16,
  },
  templateItem: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedTemplate: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f7ff',
  },
  templatePreview: {
    alignItems: 'center',
    marginBottom: 12,
  },
  previewBox: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  verticalPreview: {
    width: 100,
    height: 140,
  },
  horizontalPreview: {
    width: 140,
    height: 100,
  },
  previewText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  templateName: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  templateInfo: {
    alignItems: 'center',
  },
  templateDetail: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  selectedText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  resetSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  resetButton: {
    backgroundColor: '#f0f0f0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 16,
    color: '#666',
  },
});
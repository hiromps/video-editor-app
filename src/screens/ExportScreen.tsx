import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { VideoAsset, EditState, ExportSettings } from '../types';
import { VideoProcessor } from '../utils/videoProcessor';

interface ExportScreenProps {
  selectedVideo: VideoAsset | null;
  editState: EditState;
}

export const ExportScreen: React.FC<ExportScreenProps> = ({
  selectedVideo,
  editState,
}) => {
  const [exportSettings, setExportSettings] = useState<ExportSettings>({
    resolution: '1080p',
    quality: 'high',
    format: 'mp4',
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const handleExport = async () => {
    if (!selectedVideo) {
      Alert.alert('エラー', '動画が選択されていません');
      return;
    }

    if (editState.texts.length === 0) {
      Alert.alert(
        '確認',
        'テキストが追加されていませんが、このまま書き出しますか？',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: '書き出し', onPress: startExport },
        ]
      );
    } else {
      startExport();
    }
  };

  const startExport = async () => {
    if (!selectedVideo) return;

    setIsExporting(true);
    setExportProgress(0);

    try {
      const savedUri = await VideoProcessor.processAndSave({
        video: selectedVideo,
        editState: editState,
        exportSettings: exportSettings,
        onProgress: setExportProgress,
      });

      Alert.alert(
        '完了',
        '動画の書き出しが完了し、フォトライブラリに保存されました！',
        [
          { text: 'OK' },
          { 
            text: '共有', 
            onPress: () => handleShare(savedUri) 
          }
        ]
      );
    } catch (error) {
      console.error('書き出しエラー:', error);
      Alert.alert(
        'エラー', 
        error instanceof Error ? error.message : '書き出しに失敗しました'
      );
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const handleShare = async (videoUri: string) => {
    try {
      await VideoProcessor.shareVideo(videoUri);
    } catch (error) {
      Alert.alert('エラー', '動画の共有に失敗しました');
    }
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getVideoSizeInfo = () => {
    if (!selectedVideo) return '';
    
    const aspectRatio = selectedVideo.width / selectedVideo.height;
    const isLandscape = aspectRatio > 1;
    
    if (exportSettings.resolution === '1080p') {
      return isLandscape ? '1920x1080' : '1080x1920';
    } else {
      return isLandscape ? '1280x720' : '720x1280';
    }
  };

  if (!selectedVideo) {
    return (
      <View style={styles.noVideoContainer}>
        <Text style={styles.noVideoText}>
          まず「Import」タブから動画を選択してください
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Video Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>動画情報</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>ファイル名:</Text>
          <Text style={styles.value}>{selectedVideo.filename}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>元の長さ:</Text>
          <Text style={styles.value}>{formatTime(selectedVideo.duration)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>切り取り後:</Text>
          <Text style={styles.value}>
            {formatTime(editState.endTime - editState.startTime)}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>元の解像度:</Text>
          <Text style={styles.value}>
            {selectedVideo.width}x{selectedVideo.height}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>追加テキスト:</Text>
          <Text style={styles.value}>{editState.texts.length}個</Text>
        </View>
      </View>

      {/* Export Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>書き出し設定</Text>
        
        {/* Resolution */}
        <Text style={styles.settingLabel}>解像度</Text>
        <View style={styles.optionRow}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              exportSettings.resolution === '720p' && styles.selectedOption,
            ]}
            onPress={() => setExportSettings(prev => ({ ...prev, resolution: '720p' }))}
          >
            <Text style={[
              styles.optionText,
              exportSettings.resolution === '720p' && styles.selectedOptionText,
            ]}>
              720p
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.optionButton,
              exportSettings.resolution === '1080p' && styles.selectedOption,
            ]}
            onPress={() => setExportSettings(prev => ({ ...prev, resolution: '1080p' }))}
          >
            <Text style={[
              styles.optionText,
              exportSettings.resolution === '1080p' && styles.selectedOptionText,
            ]}>
              1080p
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.resolutionInfo}>
          書き出しサイズ: {getVideoSizeInfo()}
        </Text>

        {/* Quality */}
        <Text style={styles.settingLabel}>品質</Text>
        <View style={styles.optionRow}>
          {(['low', 'medium', 'high'] as const).map((quality) => (
            <TouchableOpacity
              key={quality}
              style={[
                styles.optionButton,
                exportSettings.quality === quality && styles.selectedOption,
              ]}
              onPress={() => setExportSettings(prev => ({ ...prev, quality }))}
            >
              <Text style={[
                styles.optionText,
                exportSettings.quality === quality && styles.selectedOptionText,
              ]}>
                {quality === 'low' ? '低' : quality === 'medium' ? '中' : '高'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Text Summary */}
      {editState.texts.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>追加されるテキスト</Text>
          {editState.texts.map((text, index) => (
            <View key={text.id} style={styles.textSummary}>
              <Text style={styles.textIndex}>{index + 1}.</Text>
              <View style={styles.textDetails}>
                <Text style={styles.textContent}>"{text.content}"</Text>
                <Text style={styles.textMeta}>
                  {text.orientation === 'vertical' ? '縦書き' : '横書き'} • 
                  {text.style.fontSize}px • {text.style.color}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Export Button */}
      <View style={styles.exportSection}>
        {isExporting ? (
          <View style={styles.exportingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.exportingText}>書き出し中...</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${exportProgress}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>{exportProgress}%</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.exportButton}
            onPress={handleExport}
          >
            <Text style={styles.exportButtonText}>動画を書き出す</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Note */}
      <View style={styles.noteSection}>
        <Text style={styles.noteText}>
          💡 書き出された動画はデバイスのフォトライブラリに保存されます
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  noVideoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noVideoText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#666',
    width: 100,
  },
  value: {
    fontSize: 14,
    flex: 1,
    fontWeight: '500',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    marginTop: 8,
  },
  optionRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  optionButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: '#007AFF',
  },
  optionText: {
    fontSize: 14,
    color: '#666',
  },
  selectedOptionText: {
    color: '#fff',
  },
  resolutionInfo: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  textSummary: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  textIndex: {
    fontSize: 14,
    color: '#666',
    width: 20,
  },
  textDetails: {
    flex: 1,
  },
  textContent: {
    fontSize: 14,
    marginBottom: 2,
  },
  textMeta: {
    fontSize: 12,
    color: '#666',
  },
  exportSection: {
    padding: 20,
  },
  exportButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  exportButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  exportingContainer: {
    alignItems: 'center',
  },
  exportingText: {
    fontSize: 16,
    marginVertical: 12,
    color: '#666',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginVertical: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },
  noteSection: {
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  noteText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});
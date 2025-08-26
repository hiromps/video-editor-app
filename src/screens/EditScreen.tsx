import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Video } from 'expo-av';
import { VideoAsset, EditState, TextElement } from '../types';

interface EditScreenProps {
  selectedVideo: VideoAsset | null;
  editState: EditState;
  onEditStateChange: (updates: Partial<EditState>) => void;
  onAddText: (content: string, orientation: 'horizontal' | 'vertical') => void;
  onUpdateText: (textId: string, updates: any) => void;
  onRemoveText: (textId: string) => void;
}

export const EditScreen: React.FC<EditScreenProps> = ({
  selectedVideo,
  editState,
  onEditStateChange,
  onAddText,
  onUpdateText,
  onRemoveText,
}) => {
  const [newTextContent, setNewTextContent] = useState('');
  const [textOrientation, setTextOrientation] = useState<'horizontal' | 'vertical'>('horizontal');

  React.useEffect(() => {
    if (selectedVideo && editState.endTime === 0) {
      onEditStateChange({
        startTime: 0,
        endTime: selectedVideo.duration,
      });
    }
  }, [selectedVideo]);

  const handleAddText = () => {
    if (newTextContent.trim()) {
      onAddText(newTextContent.trim(), textOrientation);
      setNewTextContent('');
    } else {
      Alert.alert('エラー', 'テキストを入力してください');
    }
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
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
      {/* Video Preview */}
      <View style={styles.videoContainer}>
        <Video
          source={{ uri: selectedVideo.uri }}
          style={styles.video}
          useNativeControls
          resizeMode="contain"
          shouldPlay={false}
        />
      </View>

      {/* Trim Controls */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>トリミング設定</Text>
        <View style={styles.trimContainer}>
          <View style={styles.timeInput}>
            <Text style={styles.label}>開始時間</Text>
            <Text style={styles.timeDisplay}>
              {formatTime(editState.startTime)}
            </Text>
            <TouchableOpacity
              style={styles.adjustButton}
              onPress={() => {
                const newStart = Math.max(0, editState.startTime - 1);
                onEditStateChange({ startTime: newStart });
              }}
            >
              <Text>-1秒</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.adjustButton}
              onPress={() => {
                const newStart = Math.min(editState.endTime - 1, editState.startTime + 1);
                onEditStateChange({ startTime: newStart });
              }}
            >
              <Text>+1秒</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.timeInput}>
            <Text style={styles.label}>終了時間</Text>
            <Text style={styles.timeDisplay}>
              {formatTime(editState.endTime)}
            </Text>
            <TouchableOpacity
              style={styles.adjustButton}
              onPress={() => {
                const newEnd = Math.max(editState.startTime + 1, editState.endTime - 1);
                onEditStateChange({ endTime: newEnd });
              }}
            >
              <Text>-1秒</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.adjustButton}
              onPress={() => {
                const newEnd = Math.min(selectedVideo.duration, editState.endTime + 1);
                onEditStateChange({ endTime: newEnd });
              }}
            >
              <Text>+1秒</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.durationText}>
          切り取り時間: {formatTime(editState.endTime - editState.startTime)}
        </Text>
      </View>

      {/* Text Addition */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>テキスト追加</Text>
        <View style={styles.orientationSelector}>
          <TouchableOpacity
            style={[
              styles.orientationButton,
              textOrientation === 'horizontal' && styles.activeOrientationButton,
            ]}
            onPress={() => setTextOrientation('horizontal')}
          >
            <Text style={[
              styles.orientationButtonText,
              textOrientation === 'horizontal' && styles.activeOrientationButtonText,
            ]}>
              横書き
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.orientationButton,
              textOrientation === 'vertical' && styles.activeOrientationButton,
            ]}
            onPress={() => setTextOrientation('vertical')}
          >
            <Text style={[
              styles.orientationButtonText,
              textOrientation === 'vertical' && styles.activeOrientationButtonText,
            ]}>
              縦書き
            </Text>
          </TouchableOpacity>
        </View>
        
        <TextInput
          style={styles.textInput}
          value={newTextContent}
          onChangeText={setNewTextContent}
          placeholder="追加したいテキストを入力"
          multiline
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddText}>
          <Text style={styles.addButtonText}>テキストを追加</Text>
        </TouchableOpacity>
      </View>

      {/* Text List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>追加されたテキスト</Text>
        {editState.texts.length === 0 ? (
          <Text style={styles.noTextsText}>テキストが追加されていません</Text>
        ) : (
          editState.texts.map((text) => (
            <View key={text.id} style={styles.textItem}>
              <View style={styles.textInfo}>
                <Text style={styles.textContent}>{text.content}</Text>
                <Text style={styles.textOrientation}>
                  {text.orientation === 'horizontal' ? '横書き' : '縦書き'}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => onRemoveText(text.id)}
              >
                <Text style={styles.removeButtonText}>削除</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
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
  videoContainer: {
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
    margin: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  video: {
    flex: 1,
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
  trimContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeInput: {
    flex: 1,
    marginHorizontal: 8,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  timeDisplay: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  adjustButton: {
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 4,
    marginBottom: 4,
    alignItems: 'center',
  },
  durationText: {
    fontSize: 16,
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 12,
    fontWeight: '500',
  },
  orientationSelector: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  orientationButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeOrientationButton: {
    backgroundColor: '#007AFF',
  },
  orientationButtonText: {
    fontSize: 14,
    color: '#666',
  },
  activeOrientationButtonText: {
    color: '#fff',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    minHeight: 60,
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  noTextsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  textItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  textInfo: {
    flex: 1,
  },
  textContent: {
    fontSize: 16,
    marginBottom: 2,
  },
  textOrientation: {
    fontSize: 12,
    color: '#666',
  },
  removeButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
  },
});
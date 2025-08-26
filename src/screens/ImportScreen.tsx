import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  ScrollView,
} from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { VideoAsset } from '../types';

interface ImportScreenProps {
  onVideoSelect: (video: VideoAsset) => void;
  selectedVideo: VideoAsset | null;
}

export const ImportScreen: React.FC<ImportScreenProps> = ({
  onVideoSelect,
  selectedVideo,
}) => {
  const [videos, setVideos] = React.useState<MediaLibrary.Asset[]>([]);
  const [hasPermission, setHasPermission] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    requestPermissionAndLoadVideos();
  }, []);

  const requestPermissionAndLoadVideos = async () => {
    try {
      // メディアライブラリの読み取り権限を要求
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setHasPermission(status === 'granted');
      
      if (status === 'granted') {
        await loadVideos();
      } else if (status === 'denied') {
        Alert.alert(
          '権限が必要です',
          '動画を選択するには、フォトライブラリへのアクセス権限を許可してください。設定から権限を変更できます。'
        );
      }
    } catch (error) {
      console.error('権限エラー:', error);
      Alert.alert('エラー', 'メディアライブラリへのアクセスに失敗しました');
    }
  };

  const loadVideos = async () => {
    try {
      const media = await MediaLibrary.getAssetsAsync({
        mediaType: MediaLibrary.MediaType.video,
        first: 20,
        sortBy: MediaLibrary.SortBy.creationTime,
      });
      setVideos(media.assets);
    } catch (error) {
      Alert.alert('エラー', '動画の読み込みに失敗しました');
    }
  };

  const handleVideoSelect = async (asset: MediaLibrary.Asset) => {
    try {
      const assetInfo = await MediaLibrary.getAssetInfoAsync(asset);
      
      const videoAsset: VideoAsset = {
        id: asset.id,
        uri: assetInfo.localUri || asset.uri,
        duration: asset.duration,
        width: asset.width,
        height: asset.height,
        filename: asset.filename,
      };
      
      onVideoSelect(videoAsset);
    } catch (error) {
      Alert.alert('エラー', '動画情報の取得に失敗しました');
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.centerContainer}>
        <Text>権限を確認しています...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionText}>
          動画にアクセスするには、メディアライブラリの権限が必要です
        </Text>
        <TouchableOpacity 
          style={styles.permissionButton}
          onPress={requestPermissionAndLoadVideos}
        >
          <Text style={styles.buttonText}>権限を許可する</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>動画を選択してください</Text>
        {selectedVideo && (
          <Text style={styles.selectedText}>
            選択中: {selectedVideo.filename}
          </Text>
        )}
      </View>
      
      <View style={styles.videoList}>
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={[
              styles.videoItem,
              selectedVideo?.id === video.id && styles.selectedVideoItem,
            ]}
            onPress={() => handleVideoSelect(video)}
          >
            <Text style={styles.videoFileName}>{video.filename}</Text>
            <Text style={styles.videoInfo}>
              {Math.round(video.duration)}秒 • {video.width}x{video.height}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {videos.length === 0 && (
        <View style={styles.noVideosContainer}>
          <Text style={styles.noVideosText}>動画が見つかりません</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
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
  selectedText: {
    fontSize: 14,
    color: '#007AFF',
  },
  permissionText: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  videoList: {
    padding: 16,
  },
  videoItem: {
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedVideoItem: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f7ff',
  },
  videoFileName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  videoInfo: {
    fontSize: 14,
    color: '#666',
  },
  noVideosContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  noVideosText: {
    fontSize: 16,
    color: '#666',
  },
});
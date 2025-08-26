import * as MediaLibrary from 'expo-media-library';
import { Alert } from 'react-native';

export class PermissionManager {
  static async requestMediaLibraryPermissions(): Promise<boolean> {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      
      if (status === 'granted') {
        return true;
      } else if (status === 'denied') {
        Alert.alert(
          '権限が拒否されました',
          'フォトライブラリへのアクセスが必要です。設定アプリから権限を許可してください。',
          [{ text: 'OK' }]
        );
        return false;
      } else {
        Alert.alert(
          '権限が必要です',
          'アプリが正常に動作するには、フォトライブラリへのアクセス権限が必要です。',
          [{ text: 'OK' }]
        );
        return false;
      }
    } catch (error) {
      console.error('権限リクエストエラー:', error);
      Alert.alert('エラー', '権限の確認に失敗しました');
      return false;
    }
  }

  static async checkMediaLibraryPermissions(): Promise<boolean> {
    try {
      const { status } = await MediaLibrary.getPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('権限確認エラー:', error);
      return false;
    }
  }

  static showPermissionDeniedAlert(): void {
    Alert.alert(
      '権限が必要です',
      '動画の保存には、フォトライブラリへの書き込み権限が必要です。設定アプリから権限を許可してください。',
      [
        { text: 'キャンセル', style: 'cancel' },
        { 
          text: '設定を開く', 
          onPress: () => {
            // 設定アプリを開く処理（実装は環境により異なる）
            console.log('設定アプリを開く');
          }
        }
      ]
    );
  }
}
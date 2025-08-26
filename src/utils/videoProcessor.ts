import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { VideoAsset, EditState, ExportSettings } from '../types';

export interface ProcessingOptions {
  video: VideoAsset;
  editState: EditState;
  exportSettings: ExportSettings;
  onProgress?: (progress: number) => void;
}

export class VideoProcessor {
  static async processAndSave({ 
    video, 
    editState, 
    exportSettings, 
    onProgress 
  }: ProcessingOptions): Promise<string> {
    try {
      // 権限を確認
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('メディアライブラリへのアクセス権限が必要です');
      }

      onProgress?.(10);

      // 一時ディレクトリを作成
      const tempDir = `${FileSystem.documentDirectory}temp/`;
      await FileSystem.makeDirectoryAsync(tempDir, { intermediates: true });

      onProgress?.(20);

      // 現在の実装では、簡易的にオリジナルの動画をコピー
      // 実際の動画編集処理はFFMPEGなどが必要
      const processedVideoUri = await this.copyAndProcessVideo(video, editState, tempDir, onProgress);

      onProgress?.(80);

      // メディアライブラリに保存
      const asset = await MediaLibrary.createAssetAsync(processedVideoUri);
      
      onProgress?.(90);

      // アルバムに追加（オプション）
      try {
        const album = await MediaLibrary.getAlbumAsync('Video Editor');
        if (album) {
          await MediaLibrary.addAssetsToAlbumAsync([asset], album);
        } else {
          await MediaLibrary.createAlbumAsync('Video Editor', asset);
        }
      } catch (albumError) {
        console.warn('アルバムの作成/追加に失敗:', albumError);
      }

      onProgress?.(100);

      // 一時ファイルを削除
      await FileSystem.deleteAsync(tempDir, { idempotent: true });

      return asset.uri;

    } catch (error) {
      console.error('動画処理エラー:', error);
      throw error;
    }
  }

  private static async copyAndProcessVideo(
    video: VideoAsset, 
    editState: EditState, 
    tempDir: string,
    onProgress?: (progress: number) => void
  ): Promise<string> {
    const fileName = `processed_${Date.now()}.mp4`;
    const outputPath = `${tempDir}${fileName}`;

    try {
      onProgress?.(30);

      // 現在は簡易実装：オリジナルファイルをコピー
      // 実際の編集処理では、FFMPEGなどを使用してトリミングやテキストオーバーレイを適用
      await FileSystem.copyAsync({
        from: video.uri,
        to: outputPath
      });

      onProgress?.(60);

      // ここで本来はテキストオーバーレイやトリミングを適用
      // 現在は簡易実装のため、メタデータのみ処理
      console.log('編集情報:', {
        trim: `${editState.startTime}s - ${editState.endTime}s`,
        texts: editState.texts.length,
        template: editState.selectedTemplateId
      });

      onProgress?.(70);

      return outputPath;

    } catch (error) {
      console.error('動画コピーエラー:', error);
      throw new Error('動画の処理に失敗しました');
    }
  }

  static async shareVideo(videoUri: string): Promise<void> {
    try {
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(videoUri, {
          mimeType: 'video/mp4',
          dialogTitle: '動画を共有'
        });
      } else {
        throw new Error('共有機能が利用できません');
      }
    } catch (error) {
      console.error('共有エラー:', error);
      throw error;
    }
  }

  // 今後の拡張用：実際の動画編集処理
  static async processVideoWithFFmpeg(
    video: VideoAsset, 
    editState: EditState, 
    exportSettings: ExportSettings
  ): Promise<string> {
    // FFMPEGを使用した実際の動画処理
    // この部分は追加のライブラリ（react-native-ffmpegなど）が必要
    throw new Error('FFmpeg処理は未実装です。将来のアップデートで対応予定。');
  }
}
# Video Editor App

React Native Expoを使用した動画編集アプリです。動画のトリミング、テキスト追加（縦書き/横書き対応）、テンプレート適用、動画書き出し機能を提供します。

## 🔗 リポジトリ

**GitHub**: https://github.com/hiromps/video-editor-app

## 機能

### 1. Import（動画選択）
- デバイスのフォトライブラリから動画を選択
- 動画のプレビューと基本情報表示
- メディアライブラリへのアクセス権限管理

### 2. Edit（編集）
- 動画のトリミング（開始・終了時間の調整）
- テキスト追加機能
  - 横書き/縦書きの切り替え
  - テキストの位置調整
  - フォントサイズ・色の設定
- リアルタイムプレビュー

### 3. Templates（テンプレート）
- 事前定義されたテキストスタイルテンプレート
- 縦書き・横書きに対応したデザインプリセット
- ワンクリックでのスタイル適用

### 4. Export（書き出し）
- 解像度選択（720p/1080p）
- 品質設定（低/中/高）
- **実際のフォトライブラリ保存機能**
- 書き出し進捗表示
- 動画共有機能
- 専用アルバム「Video Editor」への保存

## 技術構成

- **Framework**: React Native + Expo
- **Language**: TypeScript
- **主要ライブラリ**:
  - expo-av: 動画再生
  - expo-media-library: メディアライブラリアクセス・保存
  - expo-file-system: ファイルシステム操作
  - expo-sharing: 動画共有機能
  - react-native-svg: SVGサポート

## プロジェクト構造

```
src/
├── components/          # 再利用可能なコンポーネント
│   └── TabNavigation.tsx
├── screens/            # 各画面のコンポーネント
│   ├── ImportScreen.tsx
│   ├── EditScreen.tsx
│   ├── TemplatesScreen.tsx
│   └── ExportScreen.tsx
├── hooks/              # カスタムフック
│   └── useVideoEditor.ts
├── types/              # TypeScript型定義
│   └── index.ts
└── utils/              # ユーティリティ関数
    ├── videoProcessor.ts  # 動画処理・保存
    └── permissions.ts     # 権限管理
```

## セットアップ

1. 依存関係のインストール:
```bash
npm install
```

2. 開発サーバーの起動:
```bash
npm start
```

3. Expo Goアプリでスキャンするか、シミュレーターで実行:
```bash
npm run ios    # iOS
npm run android # Android
```

## 主要な型定義

### VideoAsset
```typescript
interface VideoAsset {
  id: string;
  uri: string;
  duration: number;
  width: number;
  height: number;
  filename: string;
}
```

### EditState
```typescript
interface EditState {
  startTime: number;
  endTime: number;
  texts: TextElement[];
  selectedTemplateId?: string;
}
```

### TextElement
```typescript
interface TextElement {
  id: string;
  content: string;
  orientation: 'horizontal' | 'vertical';
  position: { x: number; y: number };
  style: {
    fontSize: number;
    color: string;
    fontWeight?: 'normal' | 'bold';
  };
}
```

## 今後の改善予定

1. **実際の動画処理機能の実装**
   - FFmpegを使用した本格的な動画編集
   - テキストオーバーレイの実装

2. **UI/UX改善**
   - ドラッグ&ドロップでのテキスト位置調整
   - より直感的なトリミングUI

3. **追加機能**
   - フィルター・エフェクト
   - 音楽・効果音の追加
   - より多様なテンプレート

4. **パフォーマンス最適化**
   - 大容量動画の処理最適化
   - メモリ使用量の改善

## ライセンス

MIT License
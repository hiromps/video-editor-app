import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { TabNavigation } from './src/components/TabNavigation';
import { ImportScreen } from './src/screens/ImportScreen';
import { EditScreen } from './src/screens/EditScreen';
import { TemplatesScreen } from './src/screens/TemplatesScreen';
import { ExportScreen } from './src/screens/ExportScreen';
import { useVideoEditor } from './src/hooks/useVideoEditor';

export default function App() {
  const {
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
  } = useVideoEditor();

  const renderCurrentScreen = () => {
    switch (currentTab) {
      case 'Import':
        return (
          <ImportScreen
            onVideoSelect={setSelectedVideo}
            selectedVideo={selectedVideo}
          />
        );
      case 'Edit':
        return (
          <EditScreen
            selectedVideo={selectedVideo}
            editState={editState}
            onEditStateChange={updateEditState}
            onAddText={addText}
            onUpdateText={updateText}
            onRemoveText={removeText}
          />
        );
      case 'Templates':
        return (
          <TemplatesScreen
            onTemplateSelect={applyTemplate}
            selectedTemplateId={editState.selectedTemplateId}
          />
        );
      case 'Export':
        return (
          <ExportScreen
            selectedVideo={selectedVideo}
            editState={editState}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <TabNavigation
        currentTab={currentTab}
        onTabPress={setCurrentTab}
      />
      <View style={styles.content}>
        {renderCurrentScreen()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
});

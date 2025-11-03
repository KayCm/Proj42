/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import {SafeAreaProvider,} from 'react-native-safe-area-context';
import AppNavigator from "./src/Navigator/AppNavigator";
import {QueryClient} from '@tanstack/react-query';
import {PersistQueryClientProvider} from "@tanstack/react-query-persist-client/src/PersistQueryClientProvider";
import {asyncStoragePersister} from "./src/Components/Storage";


const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            gcTime: 1000 * 60 * 60 * 24, // 24 hours
        },
    },
})



function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
        <PersistQueryClientProvider client={queryClient} persistOptions={{ persister: asyncStoragePersister }}
                                    onSuccess={() => {
                                        console.log('缓存恢复成功')
                                    }}
                                    onError={(error) => {
                                        console.log('缓存恢复失败:', error);
                                        // 可以在这里实现错误恢复逻辑
                                    }}>
          <StatusBar barStyle={'light-content'} />
          <AppNavigator />
        </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

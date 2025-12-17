import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ToastProvider} from 'react-native-toast-notifications';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {Loading} from './components';
import store from './redux/store';
import Routes from './routes/routes';

const App = () => {
  return (
    <SafeAreaProvider>
      <ToastProvider>
        <Provider store={store.store}>
          <PersistGate loading={<Loading />} persistor={store.persistor}>
            <Routes />
          </PersistGate>
        </Provider>
      </ToastProvider>
    </SafeAreaProvider>
  );
};

export default App;

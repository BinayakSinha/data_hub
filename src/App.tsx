import { ThemeProvider, CssBaseline } from '@mui/material';
import { appTheme } from './theme/theme';
import { AppRouter } from './router/AppRouter';
import { DatasetProvider } from './context/DatasetContext';

function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline /> 
      {/* We wrap the Router with our Provider. Now every page shares the data! */}
      <DatasetProvider>
        <AppRouter />
      </DatasetProvider>
    </ThemeProvider>
  );
}

export default App;
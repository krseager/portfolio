import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import { AppRegistry } from 'react-native';
import App from './App';

AppRegistry.registerComponent('Portfolio', () => App);
AppRegistry.runApplication('Portfolio', { rootTag: document.getElementById('root') });

import {View, Button, Text} from 'react-native';

import ImagemEvento from '../components/imagem';
import OngLogo from '../components/logo';
import TextoModal from '../components/texto';

export default function Start({ navigation }) {
  return (
    <View>
        <OngLogo />
        <ImagemEvento />
        <TextoModal x= 'Adoção de animais'/>
      <Button 
        title="Vermais"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
}
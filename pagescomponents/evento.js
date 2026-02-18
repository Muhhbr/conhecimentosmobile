import React from 'react';
import { View, Button } from 'react-native';

import ImagemEvento from '../components/imagem';
import OngLogo from '../components/logo';
import TextoModal from '../components/texto';
import Textoobs from '../components/obs';

export default function Home({ navigation }) {
  return (
    <View>
      <OngLogo />
      <ImagemEvento />
      <TextoModal x= 'Adoção de animais'/>
      <Textoobs x= 'Evento de adoção de cachorros sem tutores que precisam de amor e carinho'/>
      <Button 
        title="Voltar"
        onPress={() => navigation.goBack()}
      />
      <Button title="Deletar" color="red"/>
      <Button title="Editar" color="green" />
    </View>
  );
}

import { Text, View, StyleSheet, Image } from 'react-native';

export default function ImagemEvento() {
  return (
    <View style={styles.container}>

      <Image style={styles.imagem} source={require('../assets/foto.png')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'left',
    justifyContent: 'center',
    padding: 24,
  },

  imagem: {
    height: 186,
    width: 370,
  }
});

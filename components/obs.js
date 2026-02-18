import React from 'react-native';
import { Text, View, StyleSheet} from 'react-native';

const Textoobs = ({x}) => {
  return (
      <Text style={styles.formatted}>
        {x}
      </Text>
  );
}

const styles = StyleSheet.create({
  
});

export default Textoobs;
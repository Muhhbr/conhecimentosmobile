import React from 'react-native';
import { Text, View, StyleSheet} from 'react-native';

const TextoModal = ({x}) => {
  return (
      <Text style={styles.formatted}>
        {x.toUpperCase()}
      </Text>
  );
}

const styles = StyleSheet.create({
  
});

export default TextoModal;
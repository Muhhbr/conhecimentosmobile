import React from 'react';
import { Button, Alert, View } from 'react-native';

export default function BtnVermais() {
  return (
    <View style={{ marginTop: 50 }}>
      <Button
        title="Ver mais"
        onPress={() => navigation.navigate('Home')}
      />
    </View>

  );
}

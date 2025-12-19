import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';

export default function NouvelleDemandeScreen() {
  const navigation = useNavigation();

  React.useEffect(() => {
    // Rediriger vers l'étape 1
    navigation.navigate('Etape1' as never);
  }, []);

  return (
    <View style={styles.container}>
      <Text>Redirection...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


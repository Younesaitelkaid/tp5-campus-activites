import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Faculté des Sciences Appliquées – Ouarzazate</Text>
      <Text>Module : Développement mobile avec React Native – IAIL S5</Text>
      <Text>Les données de cette application sont locales.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  titre: { fontSize: 20, fontWeight: 'bold', color: '#003399' },
});

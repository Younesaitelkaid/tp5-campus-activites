import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const restantes = activites.map((a) => a.capacite - a.inscrits);
  const completes = restantes.filter((r) => r === 0).length;
  const total = restantes.reduce((s, r) => s + r, 0);

  const ouvrir = (categorie: string, disponibles: string) =>
    router.navigate({ pathname: '/activites', params: { categorie, disponibles } });

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.stat}>{activites.length} activités</Text>
      <Text style={styles.stat}>{completes} complète(s)</Text>
      <Text style={styles.stat}>{activites.length - completes} avec des places</Text>
      <Text style={styles.stat}>{total} places restantes</Text>
      <Pressable style={styles.bouton} onPress={() => ouvrir('', '')}>
        <Text style={styles.texte}>Toutes les activités</Text>
      </Pressable>
      <Pressable style={styles.bouton} onPress={() => ouvrir('atelier', '1')}>
        <Text style={styles.texte}>Ateliers disponibles</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  titre: { fontSize: 28, fontWeight: 'bold', color: '#003399' },
  stat: { fontSize: 18, backgroundColor: '#fff', padding: 14, borderRadius: 10 },
  bouton: { backgroundColor: '#003399', padding: 14, borderRadius: 10, alignItems: 'center' },
  texte: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

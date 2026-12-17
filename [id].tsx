import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { activites } from '../../data/activites';

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activite = activites.find((a) => a.id === id);
  const restantes = activite ? activite.capacite - activite.inscrits : 0;

  const retour = () => (router.canGoBack() ? router.back() : router.replace('/activites'));

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {activite ? (
        <>
          <Text style={styles.titre}>{activite.titre}</Text>
          <Text>Catégorie : {activite.categorie}</Text>
          <Text>Lieu : {activite.lieu}</Text>
          <Text>{activite.description}</Text>
          <Text>Capacité : {activite.capacite}</Text>
          <Text>Inscrits : {activite.inscrits}</Text>
          <Text>Places restantes : {restantes}</Text>
          <Text style={styles.statut}>{restantes === 0 ? 'Complet' : 'Disponible'}</Text>
        </>
      ) : (
        <Text style={styles.titre}>Activité introuvable</Text>
      )}
      <Pressable style={styles.bouton} onPress={retour}>
        <Text style={styles.texte}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 10 },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235c' },
  statut: { fontWeight: 'bold', fontSize: 16 },
  bouton: { backgroundColor: '#003399', padding: 14, borderRadius: 10, alignItems: 'center' },
  texte: { color: '#fff', fontWeight: '600' },
});

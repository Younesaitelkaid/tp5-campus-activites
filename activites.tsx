import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ListeActivites() {
  const { categorie, disponibles } = useLocalSearchParams<{ categorie?: string; disponibles?: string }>();

  const liste = activites.filter(
    (a) =>
      (!categorie || a.categorie.toLowerCase() === categorie.toLowerCase()) &&
      (disponibles !== '1' || a.capacite - a.inscrits > 0)
  );
  const filtre = Boolean(categorie) || disponibles === '1';

  return (
    <FlatList
      data={liste}
      keyExtractor={(a) => a.id}
      contentContainerStyle={styles.page}
      ListHeaderComponent={
        filtre ? (
          <Pressable onPress={() => router.setParams({ categorie: '', disponibles: '' })}>
            <Text style={styles.lien}>Effacer les filtres</Text>
          </Pressable>
        ) : null
      }
      ListEmptyComponent={<Text>Aucune activité ne correspond à ce filtre.</Text>}
      renderItem={({ item }) => (
        <CarteActivite
          activite={item}
          onPress={() => router.push({ pathname: '/activites/[id]', params: { id: item.id } })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  lien: { color: '#003399', fontWeight: '600' },
});

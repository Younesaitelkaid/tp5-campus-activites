import { Pressable, StyleSheet, Text } from 'react-native';
import type { Activite } from '../data/activites';

type Props = { activite: Activite; onPress: () => void };

export default function CarteActivite({ activite, onPress }: Props) {
  const restantes = activite.capacite - activite.inscrits;
  return (
    <Pressable style={styles.carte} onPress={onPress}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text>{activite.categorie}</Text>
      <Text>{restantes} place(s) restante(s)</Text>
      <Text style={[styles.statut, restantes === 0 && styles.complet]}>
        {restantes === 0 ? 'Complet' : 'Disponible'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: { backgroundColor: '#fff', padding: 16, borderRadius: 12, gap: 4 },
  titre: { fontSize: 18, fontWeight: 'bold', color: '#00235c' },
  statut: { fontWeight: '600', color: '#0a7a3b' },
  complet: { color: '#b00020' },
});

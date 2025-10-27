import { StyleSheet, Text, View } from 'react-native';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      <Text>Email: karim.kaafar@student.laurea.fi</Text>
      <Text>Phone: +358 451459871</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 32 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
});

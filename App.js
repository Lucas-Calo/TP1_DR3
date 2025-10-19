import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    // Container principal:
    <View style={styles.container}>

      {/* Placeholder para a Foto de Perfil*/}
      <View style={styles.photoPlaceholder}></View>

      <Text style={styles.name}>Lucas Caló 👨🏼‍💻⚡️</Text>

      <Text style={styles.title}>Estudante de Análise de Sistemas</Text>

      <Text style={styles.bio}>
        Estudante do 2º semestre de Análise e Desenvolvimento de Sistemas no Instituto INFNET, com grande interesse em iniciar minha carreira na área de desenvolvimento de software. 
      </Text>

      <View style={styles.contactContainer}>
        <Text style={styles.contactText}>E-mail: lucaspc.calo@gmail.com</Text>
        <Text style={styles.contactText}>LinkedIn: /in/lucascalo1996</Text>
        <Text style={styles.contactText}>GitHub: /Lucas-Calo </Text>
      </View>

    </View>
  );
}

// StyleSheet para definir a aparência:
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617', //Slate-950
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  photoPlaceholder: {
    width: 150,
    height: 150,
    backgroundColor: '#1e293b', //Slate-800
    borderRadius: 75, 
    marginBottom: 30, 
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e2e8f0', //Slate 200
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    color: '#94a3b8', //Slate-400
    marginBottom: 20,
  },
  bio: {
    fontSize: 16,
    color: '#94a3b8', //Slate-400
    textAlign: 'center',
    marginHorizontal: 20, 
    marginBottom: 20,
  },
  contactContainer: {
    marginTop: 10,
    alignItems: 'center', 
  },
  contactText: {
    fontSize: 16,
    color: '#94a3b8', //Slate-400
    marginBottom: 5,
  },
});
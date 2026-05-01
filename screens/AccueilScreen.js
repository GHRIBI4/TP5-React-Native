import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function AccueilScreen() {
  return (
    <ScrollView style={styles.container}>
      
      {/* En-tête personnalisé AI */}
      <Text style={styles.headerLogo}>AI</Text>

      <Text style={styles.mainTitle}>Les dernières tendances en IA</Text>
      <Text style={styles.subtitle}>
        Découvrez les avancées technologiques fascinantes dans le domaine de l'Intelligence Artificielle.
      </Text>

      <Text style={styles.sectionTitle}>L'Intelligence Artificielle</Text>
      <Text style={styles.paragraph}>
        L'intelligence artificielle (IA) façonne un avenir où les machines ne se contentent plus d'exécuter des tâches prédéfinies, mais sont capables d'apprendre, de s'adapter et d'évoluer en fonction de leur environnement. Grâce aux avancées en apprentissage automatique, en réseaux neuronaux et en traitement du langage naturel, l'IA est désormais capable de reconnaître des schémas complexes, d'anticiper des tendances et même de prendre des décisions autonomes...
      </Text>

      <Text style={styles.sectionTitle}>Les dernières tendances en IA</Text>

      {/* Carte 1 : Deep Learning */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>1. Deep Learning</Text>
        <Text style={styles.cardText}>
          Le Deep Learning transforme la vision par ordinateur et la reconnaissance vocale.
        </Text>
        <TouchableOpacity>
          <Text style={styles.linkText}>En savoir plus</Text>
        </TouchableOpacity>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=400&auto=format&fit=crop' }} 
          style={styles.cardImage} 
        />
      </View>

      {/* Carte 2 : IA Éthique */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>2. IA Éthique</Text>
        <Text style={styles.cardText}>
          La transparence et l'équité sont essentielles pour des systèmes d'IA responsables.
        </Text>
        <TouchableOpacity>
          <Text style={styles.linkText}>En savoir plus</Text>
        </TouchableOpacity>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400&auto=format&fit=crop' }} 
          style={styles.cardImage} 
        />
      </View>

      {/* Carte 3 : Robotique */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>3. Robotique</Text>
        <Text style={styles.cardText}>
          Les robots autonomes sont utilisés dans des domaines comme la logistique et la médecine.
        </Text>
        <TouchableOpacity>
          <Text style={styles.linkText}>En savoir plus</Text>
        </TouchableOpacity>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=400&auto=format&fit=crop' }} 
          style={styles.cardImage} 
        />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerLogo: {
    color: '#00b4d8', // Couleur bleue/verte claire
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 20,
    textDecorationLine: 'underline',
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 25,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    marginBottom: 25,
    textAlign: 'justify',
  },
  card: {
    backgroundColor: '#f5f6f8', // Gris très clair comme sur l'image
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
    lineHeight: 20,
  },
  linkText: {
    color: '#4361ee', // Bleu typique des liens
    fontSize: 14,
    textDecorationLine: 'underline',
    marginBottom: 15,
  },
  cardImage: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    resizeMode: 'cover',
  }
});
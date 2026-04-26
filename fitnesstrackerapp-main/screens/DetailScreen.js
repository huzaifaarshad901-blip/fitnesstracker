import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetailScreen({ route, navigation }) {

  const { exercise, markCompleted } = route.params;

  const imageSource =
    typeof exercise.image === 'string'
      ? { uri: exercise.image }
      : exercise.image;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* 🔥 HERO IMAGE */}
      <Image source={imageSource} style={styles.heroImage} />

      {/* 📦 CONTENT CARD */}
      <View style={styles.card}>

        {/* TITLE */}
        <Text style={styles.title}>{exercise.name}</Text>

        {/* STATUS BADGE */}
        <View style={[
          styles.statusBadge,
          { backgroundColor: exercise.completed ? '#16a34a' : '#f59e0b' }
        ]}>
          <Text style={styles.statusText}>
            {exercise.completed ? "Completed" : "Not Completed"}
          </Text>
        </View>

        {/* DESCRIPTION */}
        <Text style={styles.desc}>{exercise.description}</Text>

      </View>

      {/* ✅ ACTION BUTTON */}
      {!exercise.completed && (
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => {
            markCompleted(exercise.id);
            navigation.goBack();
          }}
        >
          <Text style={styles.buttonText}>Mark as Completed</Text>
        </TouchableOpacity>
      )}

      {/* 🎉 COMPLETED BOX */}
      {exercise.completed && (
        <View style={styles.doneBox}>
          <Text style={styles.doneText}>
            🔥 Workout Completed! Keep pushing your limits.
          </Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#020617'
  },

  heroImage: {
    width: '100%',
    height: 260,
  },

  card: {
    backgroundColor: '#0f172a',
    marginTop: -30,
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1e293b'
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 10
  },

  desc: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 10,
    lineHeight: 20
  },

  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 8
  },

  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600'
  },

  button: {
    backgroundColor: '#22c55e',
    margin: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#22c55e',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5
  },

  buttonText: {
    color: '#022c22',
    fontSize: 16,
    fontWeight: 'bold'
  },

  doneBox: {
    backgroundColor: '#052e16',
    margin: 20,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#14532d'
  },

  doneText: {
    color: '#bbf7d0',
    textAlign: 'center',
    fontWeight: '600'
  }

});
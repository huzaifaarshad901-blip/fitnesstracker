import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

export default function HomeScreen({ navigation }) {

  const [exercises, setExercises] = useState([
    {
      id: '1',
      name: 'BENCH PRESS',
      description: 'Upper body exercise',
      completed: false,
      image: require('../assets/images/e-images/bench.jpg')
    },
    {
      id: '2',
      name: 'TRICEP',
      description: 'Upper body exercise',
      completed: false,
      image: require('../assets/images/e-images/tricep.jpg')
    },
    {
      id: '3',
      name: 'BICEP',
      description: 'Upper body exercise',
      completed: false,
      image: require('../assets/images/e-images/bicep.jpg')
    },
    {
      id: '4',
      name: 'SHOULDER',
      description: 'Upper body exercise',
      completed: false,
      image: require('../assets/images/e-images/shoulder.jpg')
    }
  ]);

  const [quote, setQuote] = useState('');

  useEffect(() => {
    const getDailyQuote = async () => {
      try {
        const today = new Date().toDateString();

        const savedDate = await AsyncStorage.getItem('quoteDate');
        const savedQuote = await AsyncStorage.getItem('quote');

        if (savedDate === today && savedQuote) {
          setQuote(savedQuote);
          return;
        }

        const res = await fetch('https://api.quotable.io/random');
        const data = await res.json();

        setQuote(data.content);

        await AsyncStorage.setItem('quoteDate', today);
        await AsyncStorage.setItem('quote', data.content);

      } catch (error) {
        setQuote("Stay strong 💪 Keep going!");
      }
    };

    getDailyQuote();
  }, []);

  const deleteExercise = (id) => {
    setExercises(prev => prev.filter(item => item.id !== id));
  };

  const renderItem = ({ item }) => {

    const renderRightActions = () => (
      <TouchableOpacity
        onPress={() => deleteExercise(item.id)}
        style={styles.deleteBox}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    );

    return (
      <Swipeable renderRightActions={renderRightActions}>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("Details", {
              exercise: item,
              markCompleted: (id) => {
                setExercises(prev =>
                  prev.map(ex =>
                    ex.id === id ? { ...ex, completed: true } : ex
                  )
                );
              }
            })
          }
        >

          <View style={styles.card}>

            <Image
              source={
                typeof item.image === 'string'
                  ? { uri: item.image }
                  : item.image
              }
              style={styles.image}
            />

            <View style={styles.cardContent}>

              <Text style={styles.title}>
                {item.name} {item.completed ? "✅" : ""}
              </Text>

              <Text style={styles.desc}>{item.description}</Text>

            </View>

          </View>

        </TouchableOpacity>

      </Swipeable>
    );
  };

  return (
    <View style={styles.container}>

      {/* 🔝 HEADER */}
      <View style={styles.headerBox}>
        <Text style={styles.header}>💪 Fitness Tracker</Text>
        <Text style={styles.subHeader}>Train smart. Stay strong.</Text>
      </View>

      {/* 💬 QUOTE CARD */}
      <View style={styles.quoteBox}>
        <Text style={styles.quoteText}>"{quote}"</Text>
      </View>

      {/* LIST */}
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* ➕ FLOATING BUTTON */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          navigation.navigate('Add Exercise', {
            addExercise: (newExercise) => {
              setExercises(prev => [...prev, newExercise]);
            }
          })
        }
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 18
  },

  headerBox: {
    marginBottom: 12
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f8fafc'
  },

  subHeader: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 4
  },

  quoteBox: {
    backgroundColor: '#0f172a',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 15
  },

  quoteText: {
    color: '#cbd5e1',
    fontStyle: 'italic',
    textAlign: 'center'
  },

  card: {
    backgroundColor: '#0f172a',
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1e293b',
    overflow: 'hidden'
  },

  image: {
    width: '100%',
    height: 170
  },

  cardContent: {
    padding: 12
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f8fafc'
  },

  desc: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 4
  },

  deleteBox: {
    backgroundColor: '#dc2626',
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    marginBottom: 14,
    borderRadius: 14
  },

  deleteText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  fab: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: '#22c55e',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#22c55e',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6
  },

  fabText: {
    fontSize: 30,
    color: '#052e16',
    fontWeight: 'bold'
  }

});
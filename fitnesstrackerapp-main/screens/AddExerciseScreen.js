import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function AddExercise({ route, navigation }) {

  const { addExercise } = route.params;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);

  // 📷 Pick image
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // 💾 Save
  const handleSubmit = () => {
    if (!name || !description) {
      alert("Please fill all fields");
      return;
    }

    const newExercise = {
      id: Date.now().toString(),
      name,
      description,
      image: image || 'https://picsum.photos/300',
      completed: false
    };

    addExercise(newExercise);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <Text style={styles.header}>Add New Exercise</Text>

      {/* INPUT CARD */}
      <View style={styles.card}>

        {/* NAME */}
        <Text style={styles.label}>Exercise Name</Text>
        <TextInput
          placeholder="e.g. Push Ups"
          placeholderTextColor="#6b7280"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          placeholder="Describe the exercise..."
          placeholderTextColor="#6b7280"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, { height: 80 }]}
          multiline
        />

        {/* IMAGE PICKER */}
        <Text style={styles.label}>Exercise Image</Text>

        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.previewImage} />
          ) : (
            <Text style={styles.imageText}>Tap to select image</Text>
          )}
        </TouchableOpacity>

      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Save Exercise</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 20
  },

  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 15
  },

  card: {
    backgroundColor: '#0f172a',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1e293b'
  },

  label: {
    color: '#cbd5f5',
    marginBottom: 6,
    marginTop: 10,
    fontSize: 13
  },

  input: {
    backgroundColor: '#020617',
    borderRadius: 12,
    padding: 12,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#1e293b'
  },

  imagePicker: {
    marginTop: 10,
    height: 150,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: '#020617'
  },

  imageText: {
    color: '#64748b'
  },

  previewImage: {
    width: '100%',
    height: '100%'
  },

  button: {
    backgroundColor: '#22c55e',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#22c55e',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5
  },

  buttonText: {
    color: '#022c22',
    fontSize: 16,
    fontWeight: 'bold'
  }

});
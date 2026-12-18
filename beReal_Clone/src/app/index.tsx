import { Text, View, StyleSheet, TextInput } from "react-native";
import { Image } from 'expo-image'
// import image1 from '../../assets/images/icon.png'

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.textRed}>WELCOME TO BEREAL</Text>
      <Image
        source={{ uri: "https://images.pexels.com/photos/34328600/pexels-photo-34328600.jpeg?auto=compress&fp-y=0.699999988079071&h=500&dpr=1" }}
        style={styles.image}
      />
      <TextInput placeholder="Email" style={styles.input} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  textRed: {
    color: "red",
  },
  image: {
    width: 200,
    height: 200
  },
  input: {
    width: 300,
    height: 50,
    borderBlockColor: "black",
    borderWidth: 1,
    borderRadius: 10,
    margin: 20,
    paddingLeft: 5,
  }
});

import react from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.textstyle}>Hello World!</Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  textstyle: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 40
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
})

export default App;
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
//importando o arquivo com os dados a serem usados
import { agents } from "./data";
import FullScreenWrapper from "./Components/screen-wrappers/FullScreenWrapper";
import ScrollableWrapper from "./Components/screen-wrappers/ScrollableWrapper";

export default function App() {
  //definindo uma variável usuário e dando a ela um valor genérico
  const userName = "João";

  return (
    <FullScreenWrapper center={true}>
      <View style={styles.container}>
        <StatusBar style="auto" />
        {/*Fazendo uma saudação com um estilo próprio e com interpolação do usuário*/}
        <Text style={styles.title}>
          Olá {userName} aqui estão alguns Agentes
        </Text>
        {/*Percorrendo um array de objetos com map e gerando uma view em forma de card para cada item*/}
        {agents.map((agent, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.itemName}>Nome: {agent.name}</Text>
            <Text>Preço: {agent.price}</Text>
            <Text style={styles.itemCategory}>Categoria: {agent.category}</Text>
            {agent.onSale && <Text style={styles.sale}>On Sale</Text>}
          </View>
        ))}
      </View>
    </FullScreenWrapper>
  );
}

//estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
  },
  card: {
    width: "100%",
    backgroundColor: "#f9f9f9",
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  itemCategory: {
    fontSize: 14,
    color: "#666",
  },
  sale: {
    marginTop: 10,
    backgroundColor: "#3cff00",
    color: "black",
    alignSelf: "flex-start",
    paddingVertical: 1,
    paddingHorizontal: 8,
    borderRadius: 4,
    fontWeight: "bold",
  },
});

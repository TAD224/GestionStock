import React from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from "react-native";

const ProductCard = ({
  item,
  onDelete
}) => {

  const totalValue =
    item.price * item.quantity;

  return (

    <View style={styles.card}>

      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.info}>

        <Text style={styles.title}>
          {item.name}
        </Text>

        <Text>
          Catégorie : {item.category}
        </Text>

        <Text>
          Quantité : {item.quantity}
        </Text>

        <Text>
          Prix : {item.price} GNF
        </Text>

        <Text style={styles.total}>
          Valeur :
          {" "}
          {totalValue} GNF
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.buttonText}>
            Supprimer
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 15,
    elevation: 4
  },

  image: {
    width: 120,
    height: 120,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15
  },

  info: {
    flex: 1,
    padding: 10
  },

  title: {
    fontSize: 20,
    fontWeight: "bold"
  },

  total: {
    color: "green",
    fontWeight: "bold",
    marginTop: 5
  },

  button: {
    marginTop: 10,
    backgroundColor: "#D32F2F",
    padding: 8,
    borderRadius: 8
  },

  buttonText: {
    color: "#fff",
    textAlign: "center"
  }
});
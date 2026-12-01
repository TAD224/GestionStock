import React, {
  useState
} from "react";

import {
  View,
  TextInput,
  FlatList,
  StyleSheet
} from "react-native";

import ProductCard from "../components/ProductCard";

const HomeScreen = () => {

  const [search, setSearch] = useState("");

  const [products, setProducts] = useState([
    {
      id: "1",
      name: "iPhone 15",
      category: "Téléphone",
      quantity: 5,
      price: 12000000,
      image:
        "https://picsum.photos/200"
    }
  ]);

  const filteredProducts =
    products.filter(item =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const deleteProduct = (id) => {

    setProducts(prev =>
      prev.filter(
        item => item.id !== id
      )
    );
  };

  return (

    <View style={styles.container}>

      <TextInput
        placeholder="Rechercher un produit..."
        style={styles.input}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredProducts}

        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <ProductCard
            item={item}
            onDelete={deleteProduct}
          />

        )}

        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={10}
      />

    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3F5F7"
  },

  input: {
    backgroundColor: "#fff",
    margin: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd"
  }
});
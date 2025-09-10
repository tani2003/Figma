import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const DishCard = ({ dish, isSelected, onToggleSelect, onViewIngredients }) => {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>
          {dish.name}
          {dish.type === 'VEG' && <Text style={styles.vegSymbol}>■</Text>}
          {dish.type === 'NON-VEG' && <Text style={styles.nonVegSymbol}>■</Text>}
        </Text>
        <Text style={styles.description}>{dish.description}</Text>
        <View style={styles.ingredientContainer}>
          <Text style={styles.ingredientEmoji}>■</Text>
          <TouchableOpacity onPress={onViewIngredients}>
            <Text style={styles.ingredientButton}>Ingredient</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.rightColumn}>
        <Image
          source={{ uri: dish.image }}
          style={styles.dishImage}
          onError={(e) => console.log('Image load error', dish.image, e.nativeEvent.error)}
        />
        <TouchableOpacity onPress={() => onToggleSelect(dish.id)} style={styles.button}>
          <Text style={isSelected ? styles.removeText : styles.addText}>
            {isSelected ? 'Remove' : 'Add +'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  info: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  vegSymbol: {
    color: 'green',
    fontSize: 14,
  },
  nonVegSymbol: {
    color: 'red',
    fontSize: 14,
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginVertical: 5,
  },
  ingredientContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ingredientEmoji: {
    color: 'orange',
    fontSize: 12,
    marginRight: 5,
  },
  ingredientButton: {
    color: 'orange',
    fontSize: 12,
  },
  rightColumn: {
    alignItems: 'center',
  },
  dishImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 5,
    width: 70,
    alignItems: 'center',
  },
  addText: {
    color: 'green',
    fontWeight: 'bold',
  },
  removeText: {
    color: 'orange',
    fontWeight: 'bold',
  },
});

export default DishCard;


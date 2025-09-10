import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

import DishCard from '../components/DishCard';
import dishesData from '../data/dishes';

const MenuScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Main Course');
  const categories = ['Starter', 'Main Course', 'Dessert', 'Sides'];
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [vegFilter, setVegFilter] = useState(true); // true = show VEG, false = hide VEG
  const [nonVegFilter, setNonVegFilter] = useState(true); // true = show NON-VEG, false = hide NON-VEG

  const filteredDishes = dishesData.filter((dish) => {
    const matchesCategory = dish.mealType === selectedCategory;
    const matchesSearch = !search || dish.name.toLowerCase().includes(search.toLowerCase());
    const matchesVeg = vegFilter || dish.type !== 'VEG'; // Show if VEG is allowed or dish is not VEG
    const matchesNonVeg = nonVegFilter || dish.type !== 'NON-VEG'; // Show if NON-VEG is allowed or dish is not NON-VEG
    return matchesCategory && matchesSearch && matchesVeg && matchesNonVeg;
  });

  const toggleSelect = (id) => {
    setSelectedDishes((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const getCount = (cat) =>
    dishesData.filter((d) => d.mealType === cat && selectedDishes.includes(d.id)).length;

  const totalSelected = selectedDishes.length;

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.search}
          placeholder="Search dish for your party..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#888"
        />
      </View>
      <View style={styles.tabs}>
        {categories.map((cat) => {
          const count = getCount(cat);
          const isActive = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={isActive ? styles.activeTab : styles.tab}
            >
              <Text style={isActive ? styles.activeTabText : styles.tabText}>{cat}</Text>
              <Text style={count > 0 ? styles.countPositive : styles.countZero}>{count}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.filterRow}>
        <Text style={styles.categorySelected}>Main courses selected ({getCount(selectedCategory)})</Text>
        <View style={styles.filters}>
          <TouchableOpacity onPress={() => setVegFilter(!vegFilter)}>
            <View style={[styles.toggleTrack, vegFilter && styles.vegTrack]}>
              <View style={vegFilter ? styles.thumbActive : styles.thumbInactive} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setNonVegFilter(!nonVegFilter)}>
            <View style={[styles.toggleTrack, nonVegFilter && styles.nonVegTrack]}>
              <View style={nonVegFilter ? styles.thumbActive : styles.thumbInactive} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.cuisine}>North Indian ({getCount(selectedCategory)})</Text>
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isSelected={selectedDishes.includes(item.id)}
            onToggleSelect={toggleSelect}
            onViewIngredients={() => navigation.navigate('Ingredients', { dish: item })}
          />
        )}
      />
      <View style={styles.totalRow}>
        <Text style={styles.total}>Total Dish Selected {totalSelected}</Text>
        <Text style={styles.arrow}>➜</Text>
      </View>
      <TouchableOpacity style={styles.continueButton}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    marginBottom: 10,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
    fontSize: 18,
  },
  search: {
    flex: 1,
    padding: 0,
    fontSize: 16,
    color: '#000',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  tab: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  activeTab: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: 'orange',
    borderRadius: 10,
  },
  tabText: {
    fontSize: 14,
    color: '#333',
  },
  activeTabText: {
    fontSize: 14,
    color: 'white',
  },
  countZero: {
    fontSize: 12,
    color: 'gray',
  },
  countPositive: {
    fontSize: 12,
    color: '#333', // Matches tab text, no border or extra color
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categorySelected: {
    fontSize: 14,
    color: '#333',
  },
  filters: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleTrack: {
    width: 30,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    padding: 2,
    marginLeft: 5,
  },
  vegTrack: {
    backgroundColor: 'green', // Green when VEG switch is on
  },
  nonVegTrack: {
    backgroundColor: 'red', // Red when NON-VEG switch is on
  },
  thumbActive: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
    marginLeft: 16,
  },
  thumbInactive: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
    marginLeft: 2,
  },
  cuisine: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  total: {
    fontSize: 14,
    color: '#333',
  },
  arrow: {
    fontSize: 14,
    color: '#333',
  },
  continueButton: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  continueText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default MenuScreen;
/**
 * CHRISTOFFEL'S MENU MANAGEMENT APP – FINAL POE (Part 3)
 * MAST5112
 * Features:
 *  - Home screen: shows menu + average price per course
 *  - Add Menu screen: add / remove dishes
 *  - Guest Filter screen: filter by course (with Show All)
 *  - Global menu state stored in context
 */

import React, { useState, useContext, createContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// ---------------------------------------------------------------------------
// TYPE AND CONTEXT
// ---------------------------------------------------------------------------
type CourseType = 'Starters' | 'Mains' | 'Desserts';
interface MenuItem {
  id: string;
  dishName: string;
  description: string;
  course: CourseType;
  price: number;
}

interface MenuContextType {
  menuItems: MenuItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
}
const MenuContext = createContext<MenuContextType>({
  menuItems: [],
  addItem: () => {},
  removeItem: () => {},
});

// ---------------------------------------------------------------------------
// HOME SCREEN
// ---------------------------------------------------------------------------
function HomeScreen({ navigation }: any) {
  const { menuItems } = useContext(MenuContext);
  const courses: CourseType[] = ['Starters', 'Mains', 'Desserts'];
  const averages: Record<string, number> = {};

  // Calculate average price per course using a for...of loop
  for (const course of courses) {
    const items = menuItems.filter(i => i.course === course);
    let total = 0;
    for (const i of items) total += i.price;
    averages[course] = items.length ? total / items.length : 0;
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Christoffel's Menu</Text>

      <Text style={styles.subheader}>Average Price per Course</Text>
      {courses.map(c => (
        <Text key={c} style={styles.avgText}>
          {c}: R{averages[c].toFixed(2)}
        </Text>
      ))}

      <FlatList
        data={menuItems}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No dishes yet – add some!
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.dish}>{item.dishName}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.course}>{item.course}</Text>
            <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
          </View>
        )}
      />

      <View style={styles.navRow}>
        <TouchableOpacity
          style={styles.btnSmallGold}
          onPress={() => navigation.navigate('Add')}>
          <Text style={styles.btnTextDark}>+ Add Dish</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnSmallDark}
          onPress={() => navigation.navigate('Filter')}>
          <Text style={styles.btnTextGold}>Filter Menu</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// ADD MENU SCREEN
// ---------------------------------------------------------------------------
function AddMenuScreen({ navigation }: any) {
  const { menuItems, addItem, removeItem } = useContext(MenuContext);
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<CourseType>('Starters');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    if (!dishName || !description || !price) {
      Alert.alert('Incomplete', 'Please fill in all fields.');
      return;
    }
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      Alert.alert('Invalid', 'Enter a valid numeric price.');
      return;
    }

    addItem({
      id: Date.now().toString(),
      dishName,
      description,
      course,
      price: priceNum,
    });

    setDishName('');
    setDescription('');
    setPrice('');
    Alert.alert('Success', `${dishName} added to menu.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Add / Remove Dishes</Text>

      <TextInput
        style={styles.input}
        placeholder="Dish name"
        value={dishName}
        onChangeText={setDishName}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <Picker selectedValue={course} onValueChange={setCourse}>
        <Picker.Item label="Starters" value="Starters" />
        <Picker.Item label="Mains" value="Mains" />
        <Picker.Item label="Desserts" value="Desserts" />
      </Picker>
      <TextInput
        style={styles.input}
        placeholder="Price (R)"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      {/* Compact gold Add Dish button */}
      <TouchableOpacity style={styles.btnSmallGold} onPress={handleAdd}>
        <Text style={styles.btnTextDark}>+ Add Dish</Text>
      </TouchableOpacity>

      <Text style={[styles.subheader, { marginTop: 20 }]}>Current Menu</Text>
      <FlatList
        data={menuItems}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text>{item.dishName}</Text>
            <TouchableOpacity onPress={() => removeItem(item.id)}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back to Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// FILTER SCREEN (Updated for Part 3)
// ---------------------------------------------------------------------------
function FilterScreen({ navigation }: any) {
  const { menuItems } = useContext(MenuContext);
  const [selected, setSelected] = useState<'All' | CourseType>('All');

  // Filter menu items based on selection
  const filtered =
    selected === 'All'
      ? menuItems
      : menuItems.filter(item => item.course === selected);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Guest Menu Filter</Text>
      <Text style={styles.subheader}>
        Select a course to view specific dishes:
      </Text>

      {/* Course selection dropdown */}
      <View style={styles.pickerBox}>
        <Picker selectedValue={selected} onValueChange={setSelected}>
          <Picker.Item label="Show All Courses" value="All" />
          <Picker.Item label="Starters" value="Starters" />
          <Picker.Item label="Mains" value="Mains" />
          <Picker.Item label="Desserts" value="Desserts" />
        </Picker>
      </View>

      {/* Display filtered dishes */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20, color: '#999' }}>
            No {selected.toLowerCase()} available.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.dish}>{item.dishName}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.course}>{item.course}</Text>
            <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
          </View>
        )}
      />

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back to Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// APP WRAPPER WITH NAVIGATION + CONTEXT
// ---------------------------------------------------------------------------
const Stack = createStackNavigator();

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const addItem = (item: MenuItem) => setMenuItems([...menuItems, item]);
  const removeItem = (id: string) =>
    setMenuItems(menuItems.filter(i => i.id !== id));

  return (
    <MenuContext.Provider value={{ menuItems, addItem, removeItem }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Add" component={AddMenuScreen} />
          <Stack.Screen name="Filter" component={FilterScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </MenuContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// STYLES
// ---------------------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2C1810',
    marginBottom: 10,
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: '#8B6914',
    marginBottom: 10,
    textAlign: 'center',
  },
  avgText: {
    color: '#8B6914',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 5,
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginVertical: 5,
    borderLeftColor: '#D4AF37',
    borderLeftWidth: 4,
  },
  dish: { fontWeight: 'bold', color: '#2C1810', fontSize: 16 },
  desc: { color: '#555' },
  course: { color: '#8B6914', marginTop: 2 },
  price: { color: '#D4AF37', fontWeight: 'bold' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 8,
    padding: 10,
  },
  pickerBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 10,
  },
  // Compact buttons for a professional look
  btnSmallGold: {
    backgroundColor: '#D4AF37',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    minWidth: 130,
    marginTop: 10,
  },
  btnSmallDark: {
    backgroundColor: '#2C1810',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    minWidth: 130,
    marginTop: 10,
  },
  btnTextDark: { color: '#2C1810', fontWeight: 'bold', fontSize: 14 },
  btnTextGold: { color: '#D4AF37', fontWeight: 'bold', fontSize: 14 },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 4,
    borderRadius: 8,
  },
  remove: { color: 'red', fontWeight: 'bold' },
  backText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#8B6914',
    fontWeight: '600',
  },
});

// قايمة المنيو — بيستخدمها المنيو (index.html) وصفحة التقييم (rate/). أي تعديل أسعار هنا بس.
var MENU = [
  { id: "hot", name: "Hot Coffee", items: [
    ["Espresso", 60], ["Americano", 80], ["Macchiato", 65], ["Caramel Macchiato", 110],
    ["Cappuccino", 110], ["Latte", 110], ["Spanish Latte", 125], ["Salted Caramel Latte", 125],
    ["Toffee Nut Latte", 125], ["Popcorn Latte", 125], ["Flat White", 90], ["Cortado", 80],
    ["Dark Mocha", 125], ["White Mocha", 125], ["Turkish Coffee", 50], ["French Coffee", 80] ] },
  { id: "hot-drinks", name: "Hot Drinks", items: [
    ["Hot Chocolate Classic", 100], ["Hot Chocolate Hazelnut", 110], ["Hot Chocolate Salted Caramel", 110],
    ["Hot Chocolate Oreo", 110], ["Hot Chocolate Tiramisu", 120] ] },
  { id: "tea", name: "Tea", items: [
    ["Classic Tea", 40], ["Flavored Tea", 50], ["Green Tea", 50] ] },
  { id: "iced", name: "Iced Coffee", items: [
    ["Iced Latte", 110], ["Iced Spanish Latte", 125], ["Iced Americano", 80], ["Iced Salted Caramel Latte", 125],
    ["Iced Toffee Nut Latte", 125], ["Iced Popcorn Latte", 125], ["Iced Caramel Macchiato", 110], ["Iced Dark Mocha", 125],
    ["Iced White Mocha", 125], ["Iced Tea", 110] ] },
  { id: "frappe", name: "Frappe", items: [
    ["Espresso Frappe", 100], ["Frappe Caramel", 120], ["Frappe Salted Caramel", 120], ["Frappe Toffee Nut", 120],
    ["Frappe Dark Mocha", 120], ["Frappe White Mocha", 120], ["Frappe Coconut", 120] ] },
  { id: "boba", name: "Boba", items: [
    ["Boba Milk Tea", 120], ["Boba Brown Sugar", 120], ["Boba Coffee", 120], ["Boba Spanish Latte", 150],
    ["Boba Matcha", 130], ["Boba Taro", 150], ["Boba Salted Caramel Peanut Butter", 135], ["Boba White Mocha", 125],
    ["Boba Nutella", 135], ["Boba Oreo", 115], ["Boba Lotus", 135], ["Boba Raspberry", 135],
    ["Boba Blueberry", 135], ["Boba Strawberry", 135], ["Boba Coconut", 135], ["Boba Colada", 135],
    ["Boba Mango Coconut", 135], ["Boba Mango Peach", 130], ["Boba Strawberry Coconut", 130], ["Boba Coconut Cacao", 130],
    ["Boba Caramel", 130], ["Boba Salted Caramel", 130], ["Boba Vanilla", 120] ] },
  { id: "mojito-boba", name: "Mojito Boba", items: [
    ["Strawberry", 110], ["Blueberry", 110], ["Passion", 110], ["Mixed Berry", 120] ] },
  { id: "matcha", name: "Matcha", items: [
    ["Hot Matcha Latte", 110], ["Iced Matcha Salted Caramel", 125], ["Iced Matcha Strawberry", 125], ["Iced Matcha Raspberry", 125],
    ["Iced Matcha Coconut", 125], ["Iced Matcha Mango", 125], ["Iced Matcha Lavender", 125] ] },
  { id: "milkshake", name: "Milkshake", items: [
    ["Vanilla", 100], ["Chocolate", 110], ["Caramel", 110], ["Taro", 120], ["Matcha", 130], ["Strawberry", 120],
    ["Blueberry", 110], ["Oreo", 110], ["Nutella", 110], ["Lotus", 110], ["Pistachio", 140], ["Kinder", 120] ] },
  { id: "smoothies", name: "Smoothies", items: [
    ["Blueberry Coconut", 110], ["Strawberry Peach", 110], ["Mango Passion", 120], ["Kiwi Lemon Mint", 110],
    ["Coconut Pineapple", 110], ["Coconut Strawberry", 110] ] },
  { id: "mojito", name: "Mojito", items: [
    ["Mojito Lemon Mint", 80], ["Mojito Strawberry", 90], ["Mojito Blueberry", 90], ["Mojito Mixed Berry", 90],
    ["Mojito Raspberry", 90], ["Mojito Watermelon", 90], ["Mojito Peach", 90], ["Mojito Passion", 90],
    ["Mojito Sour Kiwi", 90], ["Mojito Red Bull", 130] ] },
  { id: "breakfast", name: "Breakfast", items: [
    ["Smoked Turkey", 110], ["Mixed Cheese", 110], ["Shish Sandwich", 120] ] },
  { id: "desserts", name: "Desserts", items: [
    ["Waffle Nutella", 90], ["Waffle Kinder", 110], ["Waffle Pistachio", 120], ["Waffle Lotus", 110],
    ["Waffle Mix", 130], ["Tiramisu", 100], ["Cheesecake", 100], ["Brownies", 70],
    ["Molten Cake", 100], ["Swiss Roll", 100], ["Cookies", 60], ["Pancakes", 100] ] },
  { id: "soft", name: "Soft Drinks", items: [
    ["Red Bull", 110], ["Water", 10] ] },
  { id: "extra", name: "Extras", items: [
    ["Espresso Shot", 30], ["Boba", 40], ["Flavor", 30], ["Sauce", 30], ["Ice Cream", 30], ["Milk", 30] ] }
];

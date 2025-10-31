import {ActivityIndicator, FlatList, Image, Keyboard, StyleSheet, Text, TextInput, View, Pressable} from "react-native";
import {useState} from "react";
import {generateRecipes, Recipe} from "@/app/api";
import {Ionicons} from "@expo/vector-icons";
import {router} from "expo-router";
import {useRecipe} from "@/app/RecipeContext";

export default function Index() {
    const [query, setQuery] = useState("");
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [favorites, setFavorites] = useState<Recipe[]>([]);
    const [showingResults, setShowingResults] = useState(false);
    const {setSelectedRecipe} = useRecipe();

    const handleSearch = async () => {
        if (!query.trim()) return;
        setLoading(true);
        setShowingResults(true);
        try {
            const recipes: Recipe[] = await generateRecipes(query);
            setRecipes(recipes);
            console.log("Generated recipes:", recipes);
        } catch (err) {
            console.error("Error generating recipes:", err);
            alert("Something went wrong. Please try again later.");
            setShowingResults(false);
        }
        finally {
            setLoading(false);
        }
    };

    const handleClear =  () => {
        setQuery("");
        setRecipes([]);
        setShowingResults(false);
    };

    const displayedList = showingResults ? recipes : favorites;

    const toggleFavorite = (recipe: Recipe) => {
        const isFavorite = favorites.some(fav => fav.title === recipe.title);
        if (isFavorite) {
            setFavorites(favorites.filter(fav => fav.title !== recipe.title));
        } else {
            setFavorites([...favorites, recipe]);
        }
    };

    const isFavorite = (recipe: Recipe) =>
        favorites.some(fav => fav.title === recipe.title);

    return (
    <View className="flex-1 items-center pt-[64px] pr-[24px] pl-[24px] pb-[64px] bg-[#E0E0E0]">
        <View className="w-full relative">
            <TextInput
                placeholder="What do you feel like eating?"
                placeholderTextColor="#9CA3AF"
                className="text-[15px] w-full h-[40px] p-3 border border-[#D9D9D9] color-black rounded-full font-Outfit_Regular"
                style={styles.shadow}
                value={query}
                onChangeText={setQuery}
                onSubmitEditing={() => {
                    Keyboard.dismiss();
                    handleSearch();
                }}
                blurOnSubmit={true}
                returnKeyType="search"
            />

            <View className="absolute right-3 top-[7px]">
                {query ? (
                    <Ionicons
                        name="close-circle"
                        size={22}
                        color="#9CA3AF"
                        onPress={() => {
                            handleClear();
                            Keyboard.dismiss();
                        }}
                    />
                ) : (
                    <Ionicons
                        name="search-outline"
                        size={22}
                        color="#9CA3AF"
                        onPress={() => {
                            Keyboard.dismiss();
                            handleSearch();
                        }}
                    />
                )}
            </View>
        </View>


        {loading ? (
            <View className="flex-1 justify-center">
                <ActivityIndicator size="large" />
                <Text className="mt-1 font-Outfit_Regular">Generating Recipes...</Text>
            </View>
        ) : displayedList.length > 0 ? (
            <View className="flex-1 justify-center w-full mt-[64px] items-center ">
                <Text className="text-4xl self-start mb-[16px] font-Outfit_Bold ">
                    {query ? "Suggested Recipes" : "Favorites"}
                </Text>
                <FlatList
                    className="w-full "
                    data={displayedList}
                    keyExtractor={(item, index) => item.title + index}
                    renderItem={({ item, index }) => (
                        <Pressable
                            onPress={() => {
                                setSelectedRecipe(item);
                                router.push(`/recipe/${index}`);
                                }}>
                            <View className="flex-1 flex-row border-2 border-gray-500 rounded-2xl mb-4">
                                <View>
                                    <Image
                                        source={require("@/assets/images/empty.png")}
                                        className="w-[88px] h-[88px]"
                                    ></Image>
                                </View>
                                <View className="pt-[8px] w-3/5"><Text className="text-xl font-Outfit_SemiBold">{item.title}</Text>
                                    {item.total_cooking_time && <Text>{item.total_cooking_time}</Text>}</View>
                                <View className="flex-1 justify-center items-center">
                                    <Ionicons
                                        name={isFavorite(item) ? "heart" : "heart-outline"}
                                        size={24}
                                        color={isFavorite(item) ? "purple" : "gray"}
                                        onPress={() => toggleFavorite(item)}
                                    />
                                </View>
                            </View>
                        </Pressable>
                    )}
                />
            </View>
        ) : (
            !showingResults && (
                <View className="flex-1 justify-center w-full mt-[64px] items-center">
                    <Text className="text-4xl self-start mb-[16px] font-Outfit_Bold ">
                        Favorites
                    </Text>
                    <Text className="flex-1 font-Outfit_Regular mt-[64px]">No favorite recipes yet.</Text>
                </View>
            )
        )}
    </View>
  );
}

const styles = StyleSheet.create({
    shadow: {
        shadowColor: "#BCBCBC",
        shadowOffset: {
            width: 4,
            height: 4
        },
        shadowOpacity: 0.9,
        shadowRadius: 10,
    }
})

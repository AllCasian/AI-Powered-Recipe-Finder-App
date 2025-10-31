import {Text, View, StyleSheet, Image, ScrollView, TouchableOpacity} from "react-native";
import React, {useEffect, useState} from 'react'
import {useLocalSearchParams} from "expo-router";
import {useRecipe} from "@/app/RecipeContext";
import {Ionicons} from "@expo/vector-icons";

const RecipeDetails = ()=> {
    const {selectedRecipe, favorites, addFavorite, removeFavorite} = useRecipe();
    const [liked, setLiked] = useState(false);

    useEffect(() => {
        if (!selectedRecipe) return;
        setLiked(favorites.some((r) => r.title === selectedRecipe.title));
    }, [favorites, selectedRecipe]);

    if (!selectedRecipe) return <Text>No recipe selected</Text>;

    const toggleFavorite = () => {
        if (!selectedRecipe) return;
        if (liked) {
            removeFavorite(selectedRecipe);
        } else {
            addFavorite(selectedRecipe);
        }
        setLiked(!liked);
    };

    return (
        <ScrollView className="flex-1 bg-[#E0E0E0]">
            <View className="flex-1 items-center">
                <Image
                    source={require("@/assets/images/empty.png")}
                    className="w-[400px] h-[400px]">
                </Image>
                <View className="flex-1 flex-row w-full pl-[24px] pr-[24px] mt-16">
                    <View className="w-4/5">
                        <Text className="text-2xl w-full font-Outfit_SemiBold">{selectedRecipe.title}</Text>
                        <Text className="text-xl w-full font-Outfit_Regular">{selectedRecipe.total_cooking_time}</Text>
                    </View>
                    <View className="flex-1 justify-center items-center">
                        <TouchableOpacity onPress={toggleFavorite}>
                            <Ionicons name={liked ? "heart" : "heart-outline"} size={24} color={liked ? "purple" : "black"} />
                        </TouchableOpacity>
                    </View>
                </View>
                <View className="flex-1 w-full pl-[24px] pr-[24px]">
                    <Text className="text-xl font-Outfit_Regular mt-16">
                        Ingredients:
                    </Text>
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                        <Text key={index} style={{ marginLeft: 8 }} className="text-xl font-Outfit_Regular">
                            • {ingredient}
                        </Text>
                    ))}
                </View>
                <View className="flex-1 w-full pl-[24px] pr-[24px]">
                    <Text className="text-xl font-Outfit_Regular mt-16">
                        Instructions:
                    </Text>
                    {selectedRecipe.steps.map((step, i) => (
                        <Text key={i} style={{ marginLeft: 8 }} className="text-xl font-Outfit_Regular">
                            {i + 1}. {step}
                        </Text>
                    ))}
                </View>
            </View>
        </ScrollView>
    )
}

export default RecipeDetails;
const styles = StyleSheet.create({})
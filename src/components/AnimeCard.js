import React from 'react';
import { Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function AnimeCard({ item, onPress }) {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
        >
            <Image
                source={{ uri: item.images?.jpg?.image_url }}
                style={styles.image}
                resizeMode="cover"
            />
            <Text style={styles.title} numberOfLines={2}>
                {item.title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: 5,
        backgroundColor: '#fff',
        borderRadius: 8,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 250,
    },
    title: {
        padding: 8,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
});

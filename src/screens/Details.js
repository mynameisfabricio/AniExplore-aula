import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator, Alert } from 'react-native';
import api from '../services/api';

export default function Details({ route }) {
    const { id } = route.params;
    const [anime, setAnime] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await api.get(`/anime/${id}`);
                setAnime(response.data.data);
            } catch (error) {
                Alert.alert('Erro', 'Não foi possível carregar os detalhes.');
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#e74c3c" />
            </View>
        );
    }

    if (!anime) return null;

    return (
        <ScrollView style={styles.container}>
            <Image
                source={{ uri: anime.images?.jpg?.large_image_url }}
                style={styles.image}
                resizeMode="cover"
            />

            <View style={styles.content}>
                <Text style={styles.title}>{anime.title}</Text>

                <View style={styles.scoreContainer}>
                    <Text style={styles.scoreLabel}>Nota:</Text>
                    <Text style={styles.scoreValue}>{anime.score || 'N/A'}</Text>
                </View>

                <Text style={styles.sectionTitle}>Sinopse</Text>
                <Text style={styles.synopsis}>
                    {anime.synopsis || 'Sem sinopse disponível.'}
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 400,
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    scoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#f1c40f',
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    scoreLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginRight: 5,
    },
    scoreValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    synopsis: {
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
        textAlign: 'justify',
    },
});

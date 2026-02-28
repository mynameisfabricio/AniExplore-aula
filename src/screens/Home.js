import React from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, Alert, TextInput } from 'react-native';
import api from '../services/api';
import AnimeCard from '../components/AnimeCard';

export default function Home({ navigation }) {
    const [animeList, setAnimeList] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [loadingMore, setLoadingMore] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [hasNextPage, setHasNextPage] = React.useState(true);
    const [search, setSearch] = React.useState('');

    const fetchAnimes = async (pageNumber = 1, isSearch = false) => {
        try {
            if (pageNumber === 1) setLoading(true);
            else setLoadingMore(true);

            const endpoint = search.trim() !== ''
                ? `/anime?q=${search}&page=${pageNumber}`
                : `/top/anime?page=${pageNumber}`;

            const response = await api.get(endpoint);
            const { data, pagination } = response.data;

            if (isSearch || pageNumber === 1) {
                setAnimeList(data);
            } else {
                setAnimeList(prev => [...prev, ...data]);
            }

            setHasNextPage(pagination.has_next_page);
            setPage(pageNumber);
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível carregar os animes. Verifique sua conexão.');
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    React.useEffect(() => {
        fetchAnimes(1);
    }, []);

    const handleSearch = () => {
        fetchAnimes(1, true);
    };

    const loadMore = () => {
        if (hasNextPage && !loadingMore) {
            fetchAnimes(page + 1);
        }
    };

    const renderItem = ({ item }) => (
        <AnimeCard
            item={item}
            onPress={() => navigation.navigate('Details', { id: item.mal_id })}
        />
    );

    if (loading && page === 1) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#e74c3c" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar anime..."
                    value={search}
                    onChangeText={setSearch}
                    onSubmitEditing={handleSearch}
                />
            </View>

            <FlatList
                data={animeList}
                keyExtractor={(item) => String(item.mal_id)}
                renderItem={renderItem}
                numColumns={2}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={loadingMore && <ActivityIndicator style={{ margin: 10 }} color="#e74c3c" />}
                contentContainerStyle={styles.list}
            />
        </View>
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
    searchContainer: {
        padding: 10,
        backgroundColor: '#f8f8f8',
    },
    searchInput: {
        height: 45,
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    list: {
        padding: 5,
    },
});

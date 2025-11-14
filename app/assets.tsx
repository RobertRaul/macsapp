import {useState, useEffect} from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {FAB, Searchbar, Portal, Modal, Text, useTheme, SegmentedButtons} from 'react-native-paper';
import ScreenContainer from '../src/components/ScreenContainer';
import SmartphoneItem from '../src/components/SmartphoneItem';
import LaptopItem from '../src/components/LaptopItem';
import AccessoryItem from '../src/components/AccessoryItem';
import SmartphoneForm from '../src/components/SmartphoneForm';
import LaptopForm from '../src/components/LaptopForm';
import AccessoryForm from '../src/components/AccessoryForm';
import {assetService} from '@/database/assetService';
import {Smartphone, Laptop, Accessory} from '@/types';

type AssetType = 'smartphones' | 'laptops' | 'accessories';

export default function AssetsScreen() {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState<AssetType>('smartphones');
    const [smartphones, setSmartphones] = useState<Smartphone[]>([]);
    const [laptops, setLaptops] = useState<Laptop[]>([]);
    const [accessories, setAccessories] = useState<Accessory[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingSmartphone, setEditingSmartphone] = useState<Smartphone | undefined>();
    const [editingLaptop, setEditingLaptop] = useState<Laptop | undefined>();
    const [editingAccessory, setEditingAccessory] = useState<Accessory | undefined>();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        try {
            setLoading(true);
            if (activeTab === 'smartphones') {
                const data = await assetService.getAllSmartphones();
                setSmartphones(data);
            } else if (activeTab === 'laptops') {
                const data = await assetService.getAllLaptops();
                setLaptops(data);
            } else {
                const data = await assetService.getAllAccessories();
                setAccessories(data);
            }
        } catch (error) {
            console.error('Error loading assets:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        if (query.trim() === '') {
            loadData();
        } else {
            try {
                if (activeTab === 'smartphones') {
                    const results = await assetService.searchSmartphones(query);
                    setSmartphones(results);
                } else if (activeTab === 'laptops') {
                    const results = await assetService.searchLaptops(query);
                    setLaptops(results);
                } else {
                    const results = await assetService.searchAccessories(query);
                    setAccessories(results);
                }
            } catch (error) {
                console.error('Error searching:', error);
            }
        }
    };

    const handleAdd = () => {
        setEditingSmartphone(undefined);
        setEditingLaptop(undefined);
        setEditingAccessory(undefined);
        setShowModal(true);
    };

    const handleEditSmartphone = (smartphone: Smartphone) => {
        setEditingSmartphone(smartphone);
        setShowModal(true);
    };

    const handleEditLaptop = (laptop: Laptop) => {
        setEditingLaptop(laptop);
        setShowModal(true);
    };

    const handleEditAccessory = (accessory: Accessory) => {
        setEditingAccessory(accessory);
        setShowModal(true);
    };

    const handleDeleteSmartphone = async (id: number) => {
        try {
            await assetService.deleteSmartphone(id);
            loadData();
        } catch (error) {
            console.error('Error deleting smartphone:', error);
        }
    };

    const handleDeleteLaptop = async (id: number) => {
        try {
            await assetService.deleteLaptop(id);
            loadData();
        } catch (error) {
            console.error('Error deleting laptop:', error);
        }
    };

    const handleDeleteAccessory = async (id: number) => {
        try {
            await assetService.deleteAccessory(id);
            loadData();
        } catch (error) {
            console.error('Error deleting accessory:', error);
        }
    };

    const handleSubmitSmartphone = async (smartphone: Omit<Smartphone, 'id'>) => {
        try {
            if (editingSmartphone) {
                await assetService.updateSmartphone(editingSmartphone.id!, smartphone);
            } else {
                await assetService.createSmartphone(smartphone);
            }
            setShowModal(false);
            setEditingSmartphone(undefined);
            loadData();
        } catch (error) {
            console.error('Error saving smartphone:', error);
        }
    };

    const handleSubmitLaptop = async (laptop: Omit<Laptop, 'id'>) => {
        try {
            if (editingLaptop) {
                await assetService.updateLaptop(editingLaptop.id!, laptop);
            } else {
                await assetService.createLaptop(laptop);
            }
            setShowModal(false);
            setEditingLaptop(undefined);
            loadData();
        } catch (error) {
            console.error('Error saving laptop:', error);
        }
    };

    const handleSubmitAccessory = async (accessory: Omit<Accessory, 'id'>) => {
        try {
            if (editingAccessory) {
                await assetService.updateAccessory(editingAccessory.id!, accessory);
            } else {
                await assetService.createAccessory(accessory);
            }
            setShowModal(false);
            setEditingAccessory(undefined);
            loadData();
        } catch (error) {
            console.error('Error saving accessory:', error);
        }
    };

    const handleCancel = () => {
        setShowModal(false);
        setEditingSmartphone(undefined);
        setEditingLaptop(undefined);
        setEditingAccessory(undefined);
    };

    const getCurrentData = () => {
        if (activeTab === 'smartphones') return smartphones;
        if (activeTab === 'laptops') return laptops;
        return accessories;
    };

    const getModalTitle = () => {
        const action = editingSmartphone || editingLaptop || editingAccessory ? 'Editar' : 'Nuevo';
        if (activeTab === 'smartphones') return `${action} Smartphone`;
        if (activeTab === 'laptops') return `${action} Laptop`;
        return `${action} Accesorio`;
    };

    const currentData = getCurrentData();

    return (
        <>
            <ScreenContainer>
                <SegmentedButtons
                    value={activeTab}
                    onValueChange={(value) => setActiveTab(value as AssetType)}
                    buttons={[
                        {value: 'smartphones', label: 'Smartphones', icon: 'cellphone'},
                        {value: 'laptops', label: 'Laptops', icon: 'laptop'},
                        {value: 'accessories', label: 'Accesorios', icon: 'cable-data'},
                    ]}
                    style={styles.tabs}
                />

                <Searchbar
                    placeholder={`Buscar ${activeTab === 'smartphones' ? 'smartphones' : activeTab === 'laptops' ? 'laptops' : 'accesorios'}...`}
                    onChangeText={handleSearch}
                    value={searchQuery}
                    style={styles.searchbar}
                />

                {/*{currentData.length === 0 ? (*/}
                {/*    <View style={styles.emptyContainer}>*/}
                {/*        <Text variant="bodyLarge" style={styles.emptyText}>*/}
                {/*            No hay {activeTab === 'smartphones' ? 'smartphones' : activeTab === 'laptops' ? 'laptops' : 'accesorios'} registrados*/}
                {/*        </Text>*/}
                {/*    </View>*/}
                {/*) : (*/}

                {/*    <FlatList*/}
                {/*        data={currentData}*/}
                {/*        keyExtractor={(item) => item.id!.toString()}*/}
                {/*        renderItem={({ item }) => {*/}
                {/*            if (activeTab === 'smartphones') {*/}
                {/*                return (*/}
                {/*                    <SmartphoneItem*/}
                {/*                        smartphone={item as Smartphone}*/}
                {/*                        onEdit={handleEditSmartphone}*/}
                {/*                        onDelete={handleDeleteSmartphone}*/}
                {/*                    />*/}
                {/*                );*/}
                {/*            } else if (activeTab === 'laptops') {*/}
                {/*                return (*/}
                {/*                    <LaptopItem*/}
                {/*                        laptop={item as Laptop}*/}
                {/*                        onEdit={handleEditLaptop}*/}
                {/*                        onDelete={handleDeleteLaptop}*/}
                {/*                    />*/}
                {/*                );*/}
                {/*            } else {*/}
                {/*                return (*/}
                {/*                    <AccessoryItem*/}
                {/*                        accessory={item as Accessory}*/}
                {/*                        onEdit={handleEditAccessory}*/}
                {/*                        onDelete={handleDeleteAccessory}*/}
                {/*                    />*/}
                {/*                );*/}
                {/*            }*/}
                {/*        }}*/}
                {/*        refreshing={loading}*/}
                {/*        onRefresh={loadData}*/}
                {/*    />*/}
                {/*)}*/}


                {activeTab === 'smartphones' && (
                    smartphones.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text variant="bodyLarge" style={styles.emptyText}>
                                No hay smartphones registrados
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={smartphones}
                            keyExtractor={(item) => item.id!.toString()}
                            renderItem={({item}) => (
                                <SmartphoneItem
                                    smartphone={item}
                                    onEdit={handleEditSmartphone}
                                    onDelete={handleDeleteSmartphone}
                                />
                            )}
                            refreshing={loading}
                            onRefresh={loadData}
                        />
                    )
                )}

                {activeTab === 'laptops' && (
                    laptops.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text variant="bodyLarge" style={styles.emptyText}>
                                No hay laptops registradas
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={laptops}
                            keyExtractor={(item) => item.id!.toString()}
                            renderItem={({item}) => (
                                <LaptopItem
                                    laptop={item}
                                    onEdit={handleEditLaptop}
                                    onDelete={handleDeleteLaptop}
                                />
                            )}
                            refreshing={loading}
                            onRefresh={loadData}
                        />
                    )
                )}

                {activeTab === 'accessories' && (
                    accessories.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text variant="bodyLarge" style={styles.emptyText}>
                                No hay accesorios registrados
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={accessories}
                            keyExtractor={(item) => item.id!.toString()}
                            renderItem={({item}) => (
                                <AccessoryItem
                                    accessory={item}
                                    onEdit={handleEditAccessory}
                                    onDelete={handleDeleteAccessory}
                                />
                            )}
                            refreshing={loading}
                            onRefresh={loadData}
                        />
                    )
                )}

                <FAB
                    icon="plus"
                    style={[styles.fab, {backgroundColor: theme.colors.primary}]}
                    onPress={handleAdd}
                />
            </ScreenContainer>

            <Portal>
                <Modal
                    visible={showModal}
                    onDismiss={handleCancel}
                    contentContainerStyle={styles.modalContainer}
                >
                    <View style={[styles.modalContent, {backgroundColor: theme.colors.surface}]}>
                        <View style={styles.modalHeader}>
                            <Text variant="headlineSmall" style={styles.modalTitle}>
                                {getModalTitle()}
                            </Text>
                        </View>
                        <View style={styles.formContainer}>
                            {activeTab === 'smartphones' && (
                                <SmartphoneForm
                                    smartphone={editingSmartphone}
                                    onSubmit={handleSubmitSmartphone}
                                    onCancel={handleCancel}
                                />
                            )}
                            {activeTab === 'laptops' && (
                                <LaptopForm
                                    laptop={editingLaptop}
                                    onSubmit={handleSubmitLaptop}
                                    onCancel={handleCancel}
                                />
                            )}
                            {activeTab === 'accessories' && (
                                <AccessoryForm
                                    accessory={editingAccessory}
                                    onSubmit={handleSubmitAccessory}
                                    onCancel={handleCancel}
                                />
                            )}
                        </View>
                    </View>
                </Modal>
            </Portal>
        </>
    );
}

const styles = StyleSheet.create({
    tabs: {
        marginBottom: 16,
    },
    searchbar: {
        marginBottom: 16,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        color: '#999',
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    modalContent: {
        borderRadius: 16,
        width: '100%',
        maxHeight: 600,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    modalHeader: {
        padding: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    modalTitle: {
        fontWeight: 'bold',
    },
    formContainer: {
        padding: 20,
        maxHeight: 500,
    },
});
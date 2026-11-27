import React, { useState } from 'react';
import { StatusBar, View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { datasource } from './Data.js';

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
    },
    buttonRow: {
        flexDirection: 'row',
    },
    buttonBox: {
        flex: 1,
        margin: 10,
    },
});

const Edit = ({navigation, route}) => {
    const [letter, setLetter] = useState(route.params.key);

    return (
        <SafeAreaView style={{flex: 1}}>
            <StatusBar/>
            <Text>Letter:</Text>
            <TextInput
                value = {letter}
                style={styles.input}
                maxLength={1}
                onChangeText={(text) => setLetter(text)}
            />

            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button title='Save'
                        onPress = {() => {
                            let indexnum = 1
                            if (route.params.type === "Vowels") {
                                indexnum = 0;
                            }
                            datasource[indexnum].data[route.params.index].key = letter;
                            navigation.navigate('Home')
                        }
                    }
                    />
                </View>
                <View style={styles.buttonBox}>
                    <Button title='Delete'
                    onPress = {() => {
                        let indexnum = 1
                        if (route.params.type == "Vowels") {
                            indexnum = 0;
                        }
                        Alert.alert("Are you sure you want to delete?", '',
                            [{
                                text: 'Yes', onPress: () => {
                                    datasource[indexnum].data.splice(route.params.index, 1);
                                    navigation.navigate('Home')
                                }
                            },
                                {text: 'No'}])
                        }
                    }
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

export default Edit;
import React, { useState } from 'react';
import { StatusBar, View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RNPickerSelect from 'react-native-picker-select';
import { datasource } from './Data.js';

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
    },
});

const Add = ({navigation}) => {
    const [letter, setLetter] = useState('');
    const [type, setType] = useState('Vowels');

    return (
        <SafeAreaView style={{flex: 1}}>
            <StatusBar/>
            <Text>Letter:</Text>
            <TextInput
                style={styles.input}
                maxLength={1}
                onChangeText={(text) => setLetter(text)}
            />

            <RNPickerSelect
                value={type}
                onValueChange={(value) => setType(value)}
                items={[
                    { label: 'Vowels', value: 'Vowels' },
                    { label: 'Consonants', value: 'Consonants' },
                ]}
            />

            <Button title='Submit'
                    onPress={()=>{
                        let item = {key:letter};
                        let indexnum = 1;
                        if(type=="Vowels") {
                            indexnum = 0;
                        }
                        datasource[indexnum].data.push(item);
                        navigation.navigate("Home")
                    }}
            />
        </SafeAreaView>
    );
};

export default Add;
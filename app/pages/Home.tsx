import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Buttom } from "../components/Button";
import { SkillCard } from "../components/SkillCard";

interface SkillFormat {
    id: string
    name: string
}

export default function Home() {

    const [newSkill, setNewSkill] = useState('')    
    const [mySkills, setMySkills] = useState<SkillFormat[]>([])
    const [greetings, setGreetings] = useState('')
    
    // useEffect(() => {
    //     console.log("useEffect execute")
    // }, [mySkills])

    useEffect(() => {
        const currentHour = new Date(). getHours(
        //console.log (currentHour)
        )
        if (currentHour <12){
            setGreetings('Good Morning!')
        }
        else if(currentHour >= 12 && currentHour < 18) {
            setGreetings('Good Afternoon!')
        }
        else {
            setGreetings('Good Night!')
        }
    }, [])

    function handleAddNewSkill() {
     const data = {
        id: String(new Date().getTime()),
        name: newSkill
     }   
     //['programa', 'react native', 'proximo item']
     //setMySkills(oldState => [...oldStatess, data])
     setMySkills([...mySkills, data])
    }
    
    function handleRemoveSkill(id: string) {
        setMySkills(oldState => oldState.filter(
            skill => skill.id !== id
        ))
    }

    return(
 <SafeAreaView style={styles.container}> 

      <Text style={styles.title}>
        Welcome, Vinicius
      </Text>
      <Text style={styles.greetings}>

      </Text>

      <TextInput style={styles.input}
                 placeholder="Write new Skill"
                 placeholderTextColor = '#555'
                 //onChangeText={setNewSkill}
                //  onChangeText={handleInputChange} //onChangeText = { text => handleInputChange (text)}
                 />

      
      <Buttom title="Adicionar" onPress={handleAddNewSkill} activeOpacity={0.5}/>
      
     {
       /*{ mySkills.map(skill => (
           <SkillCard key={skill.id} skill={skill.name} activeOpacity={1} />
        ))
     */} 

     {/*<ScrollView>
     {
        mySkills.map(skill => (
           <SkillCard key={skill.id} skill={skill.name} activeOpacity={1} />
        ))
     }

      </ScrollView>*/}
    <FlatList
        data={mySkills}
        keyExtractor={item =>item.id}
        renderItem={({ item }) => (
            <SkillCard key={item.id} skill={item.name} 
            onPress={() => handleRemoveSkill}activeOpacity={1} />
        )}
    />
    
      {/*<Text style={styles.textFooter}>{newSkill}</Text>*/}
</SafeAreaView>
    )
}

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#121015',
      paddingHorizontal: 20,
      paddingVertical: 50,
    },
    title:{
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold'
    }, 
    greetings: {
        color: '#fff',
    },
    input: {
        backgroundColor: '#1f1e25',
        color: '#fff',
        fontSize: 18,
        padding: 15,
        marginTop: 30,
        borderRadius: 7
    },
    textFooter: 
        {
        justifyContent: "flex-end",
        color: '#fff'
        }
    
}) 
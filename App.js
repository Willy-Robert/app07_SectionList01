import React, { useState } from 'react';
import {
  View, Text, SectionList, TouchableOpacity,
  Alert, Platform, Image, TextInput
} from 'react-native';
import dados_Alunos from './src/dados/alunos.json';
import { estilos1 } from './src/styleSheets/estilos';

function App() {
  const [tarefa, setTarefa] = useState('');
  const [data, setData] = useState('');

  function mostrarDetalhes(aluno) {
    const mensagem =
      `CPF: ${aluno.cpf}\n` +
      `Nascimento: ${aluno.nascimento}\n` +
      `Ano: ${aluno.ano}`;

    if (Platform.OS === 'web') {
      alert(aluno.nome + '\n\n' + mensagem);
    } else {
      Alert.alert(aluno.nome, mensagem);
    }
  }

  function mostraItem({ item }) {
    return (
      <TouchableOpacity
        style={estilos1.item}
        onPress={() => mostrarDetalhes(item)}
        activeOpacity={0.6}
      >
        <Text style={estilos1.nome}>{item.nome}</Text>
      </TouchableOpacity>
    );
  }

  function mostraCabecalhoLista({ section }) {
    return (
      <View style={estilos1.cabecalhoContainer}>
        <Text style={estilos1.cabecalhoTexto}>{section.title}</Text>
      </View>
    );
  }

  function extrairId(item) {
    return item.id;
  }

  return (
    <View style={estilos1.fundo}>
      <Text style={estilos1.header}>SECTIONLIST</Text>
      <Image source={require('./src/img/images.png')} style={estilos1.headerIcon} />
      <Text style={estilos1.subtitulo}>Lista de Tarefas</Text>

      <View style={estilos1.form}>
        <TextInput
          placeholder="Digite a tarefa"
          value={tarefa}
          onChangeText={setTarefa}
          style={estilos1.input}
        />
        <TextInput
          placeholder="Data (ex: 10/05/2026)"
          value={data}
          onChangeText={setData}
          style={estilos1.input}
        />
        <TouchableOpacity style={estilos1.botao} activeOpacity={0.8}>
          <Text style={estilos1.botaoTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={dados_Alunos}
        keyExtractor={extrairId}
        renderItem={mostraItem}
        renderSectionHeader={mostraCabecalhoLista}
        style={estilos1.lista}
      />

      <View style={estilos1.rodapeBox}>
        <Image source={require('./src/img/images.png')} style={estilos1.rodapeLogo} />
        <Text style={estilos1.rodapeNome}>Willy Robert Viana</Text>
        <Text style={estilos1.rodapeData}>15/05/2026</Text>
      </View>
    </View>
  );
}

export default App;
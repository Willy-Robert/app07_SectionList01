import { StyleSheet } from 'react-native';

export const estilos1 = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: '#6b8c63', padding: 16 },
  header: { fontSize: 28, color: 'white', textAlign: 'center', fontWeight: '700', marginTop: 10 },
  headerIcon: { width: 80, height: 80, alignSelf: 'center', marginVertical: 8 },
  subtitulo: { fontSize: 20, color: '#ff8c00', textAlign: 'center', fontWeight: '700', marginBottom: 12 },

  form: { alignItems: 'center', marginBottom: 12 },
  input: {
    width: '80%',
    backgroundColor: '#ffeaa7',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 10
  },
  botao: {
    backgroundColor: '#6b1b1b',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 6
  },
  botaoTexto: { color: '#ffd8a6', fontWeight: '700' },

  lista: { marginTop: 6, marginBottom: 12 },
  cabecalhoContainer: { backgroundColor: '#d9d9d9', padding: 10, marginVertical: 6, borderRadius: 6 },
  cabecalhoTexto: { fontWeight: '700', color: '#222' },

  item: { backgroundColor: '#ffffff', padding: 12, marginVertical: 6, marginHorizontal: 6, borderRadius: 8, elevation: 2 },
  nome: { fontSize: 16, color: '#222' },

  rodapeBox: { backgroundColor: '#fff', marginTop: 14, padding: 10, borderRadius: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rodapeLogo: { width: 52, height: 52, borderRadius: 26, marginRight: 10 },
  rodapeNome: { fontWeight: '600', textAlign: 'center', flex: 1 },
  rodapeData: { fontWeight: '600', textAlign: 'right' }
});
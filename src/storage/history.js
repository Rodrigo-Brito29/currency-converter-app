import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@currency_history";

/*
Salvar todo o histórico
*/
export async function saveHistory(history) {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(history)
    );
  } catch (error) {
    console.log(error);
  }
}

/*
Ler todo o histórico
*/
export async function getHistory() {
  try {
    const history = await AsyncStorage.getItem(STORAGE_KEY);

    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.log(error);

    return [];
  }
}

/*
Excluir todo o histórico
*/
export async function clearHistory() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log(error);
  }
}

/*
Excluir apenas uma conversão
*/
export async function deleteHistory(id) {

    try{

        const history = await getHistory()

        const updatedHistory = history.filter(item => item.id !== id)

        await saveHistory(updatedHistory)

        return updatedHistory

    }catch(error){

        console.log(error)

        return []

    }

}

/*
Atualizar uma conversão existente
*/
export async function updateHistory(updatedItem) {

  try {

    const history = await getHistory();

    // Remove o item antigo
    const filteredHistory = history.filter(
      item => item.id !== updatedItem.id
    );

    // Coloca o item atualizado no início
    const updatedHistory = [
      updatedItem,
      ...filteredHistory
    ];

    await saveHistory(updatedHistory);

    return updatedHistory;

  } catch (error) {

    console.log(error);

    return [];

  }

}
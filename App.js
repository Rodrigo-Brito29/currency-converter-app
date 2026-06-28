import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, Alert } from 'react-native';
import { Button } from './src/components/Button';
import { styles } from './App.styles';
import { currencies } from './src/constants/currencies';
import { Input } from './src/components/input'
import { ResultCard } from './src/components/ResultCard';
import { HistoryCard } from './src/components/HistoryCard';
import { exchangeRateApi } from './src/services/api'
import { convertCurrency } from './src/utils/convertCurrency';
import { saveHistory, getHistory, deleteHistory, updateHistory } from './src/storage/history';
import { useEffect, useState } from 'react';

export default function App() {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('BRL')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [exchangeRate, setExchangeRate] = useState(null)
  const [history, setHistory] = useState([])

  async function loadHistory() {
    const data = await getHistory();
    setHistory(data);
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function fetchExchangeRate() {
    try {
      setLoading(true)
      if (!amount) return

      const data = await exchangeRateApi(fromCurrency)
      const rate = data.rates[toCurrency]
      setExchangeRate(rate)
      const convertedAmount = convertCurrency(amount, rate)
      setResult(convertedAmount)

      const newConversion = {
        id: Date.now().toString(),
        amount,
        from: fromCurrency,
        to: toCurrency,
        result: convertedAmount,
        exchangeRate: rate,
        date: new Date().toISOString(),
      };

      const updatedHistory = [newConversion, ...history];

      setHistory(updatedHistory);

      await saveHistory(updatedHistory);
    } catch (err) {
      alert("Erro, tente novamente")
    } finally {
      setLoading(false)
    }
  }

  function swapCurrency() {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setResult('')
  }

  async function handleReuse(item) {

    try {

      setLoading(true);

      // Atualiza os campos da tela
      setAmount(item.amount);
      setFromCurrency(item.from);
      setToCurrency(item.to);

      // Busca a cotação mais recente
      const data = await exchangeRateApi(item.from);

      const rate = data.rates[item.to];

      const converted = convertCurrency(item.amount, rate);

      // Atualiza o resultado exibido
      setExchangeRate(rate);
      setResult(converted);

      // Cria o objeto atualizado
      const updatedItem = {
        ...item,
        result: converted,
        exchangeRate: rate,
        date: new Date().toISOString(),
      };

      // Atualiza o AsyncStorage
      const updatedHistory = await updateHistory(updatedItem);

      // Atualiza a lista na tela
      setHistory(updatedHistory);

      Alert.alert(
        "Conversão atualizada",
        "A cotação foi atualizada com sucesso."
      );

    } catch (error) {

      Alert.alert(
        "Erro",
        "Não foi possível atualizar a conversão."
      );

    } finally {

      setLoading(false);

    }

  }

  function handleEdit(item) {

    setAmount(item.amount);

    setFromCurrency(item.from);

    setToCurrency(item.to);

    setResult(item.result);

    setExchangeRate(item.exchangeRate);

  }

  function handleDelete(item) {

    Alert.alert(
      "🗑 Excluir Conversão",

      `Deseja excluir esta conversão?\n\n${item.amount} ${item.from} → ${item.to}\n\nResultado: ${item.result}\n\nEsta ação não poderá ser desfeita.`,

      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {

            const updatedHistory = await deleteHistory(item.id);

            setHistory(updatedHistory);

          }
        }
      ]
    );

  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <StatusBar style="light" />

          <View style={styles.header}>
            <Text style={styles.title}>Currency Convert</Text>
            <Text style={styles.subTitle}>
              Converta valores entre moedas
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>De:</Text>
            <View style={styles.currencyGrid}>

              {currencies.map(currency => (
                <Button variant='primary'
                  key={currency.code}
                  currency={currency}
                  onPress={() => setFromCurrency(currency.code)}
                  isSelected={fromCurrency === currency.code}
                >
                </Button>

              ))}


            </View>
            <Input label="Valor: " value={amount} onChangeText={setAmount} />

            <TouchableOpacity style={styles.swapButton} onPress={swapCurrency}>
              <Text style={styles.swapButtonText}>
                ↑↓
              </Text>
            </TouchableOpacity>

            <Text style={styles.label}>Para: </Text>
            <View style={styles.currencyGrid}>
              {currencies.map(currency => (
                <Button variant='secundary'
                  key={currency.code}
                  currency={currency}
                  onPress={() => setToCurrency(currency.code)}
                  isSelected={toCurrency === currency.code}
                >
                </Button>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.convertButton, (!amount || loading) && styles.convertButtonDesabled]}
            onPress={fetchExchangeRate}
            disabled={!amount || loading}
          >
            {loading ? (
              <ActivityIndicator color="with" />
            ) : (
              <Text style={styles.swapButtonText}>
                Converter
              </Text>
            )}
          </TouchableOpacity>


          <ResultCard
            exchangeRate={exchangeRate}
            result={result}
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            currencies={currencies}
          />

          <Text
            style={{
              color: "white",
              fontSize: 22,
              fontWeight: "bold",
              marginTop: 30,
              marginBottom: 10,
            }}
          >
            Histórico
          </Text>

          {
            history.map(item => (

              <HistoryCard

                key={item.id}

                item={item}

                onDelete={handleDelete}

                onReuse={handleReuse}

              />

            ))
          }
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}









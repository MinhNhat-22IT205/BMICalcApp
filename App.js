import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from "react-native";

export default function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [result, setResult] = useState("");

  const validateInputs = (heightValue, weightValue) => {
    const h = parseFloat(heightValue);
    const w = parseFloat(weightValue);

    if (isNaN(h) || isNaN(w)) {
      Alert.alert("Invalid Input", "Please enter valid numbers for height and weight.");
      return null;
    }

    if (h <= 0 || h > 300) {
      Alert.alert("Invalid Height", "Please enter a height between 1 and 300 cm.");
      return null;
    }

    if (w <= 0 || w > 1000) {
      Alert.alert("Invalid Weight", "Please enter a weight between 1 and 1000 kg.");
      return null;
    }

    return { height: h, weight: w };
  };

  const getBMICategory = (bmiValue) => {
    if (bmiValue < 18.5) return { category: "UNDERWEIGHT", color: "#3498db" };
    else if (bmiValue < 25) return { category: "NORMAL", color: "#2ecc71" };
    else if (bmiValue < 30) return { category: "OVERWEIGHT", color: "#f39c12" };
    else return { category: "OBESE", color: "#e74c3c" };
  };

  const calculateBMI = () => {
    const validated = validateInputs(height, weight);
    if (!validated) return;

    const { height: h, weight: w } = validated;
    const heightInMeters = h / 100; // convert cm to m
    const bmiValue = w / (heightInMeters * heightInMeters);
    
    setBmi(bmiValue.toFixed(1));
    
    const categoryInfo = getBMICategory(bmiValue);
    setResult(categoryInfo);
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setResult("");
  };

  const handleHeightChange = (text) => {
    // Only allow numbers and decimal point
    const filteredText = text.replace(/[^0-9.]/g, '');
    setHeight(filteredText);
  };

  const handleWeightChange = (text) => {
    // Only allow numbers and decimal point
    const filteredText = text.replace(/[^0-9.]/g, '');
    setWeight(filteredText);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI Calculator</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter height in centimeters"
          keyboardType="decimal-pad"
          value={height}
          onChangeText={handleHeightChange}
          maxLength={6}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter weight in kilograms"
          keyboardType="decimal-pad"
          value={weight}
          onChangeText={handleWeightChange}
          maxLength={6}
        />
      </View>

      <TouchableOpacity 
        style={[styles.button, (!height || !weight) && styles.buttonDisabled]} 
        onPress={calculateBMI}
        disabled={!height || !weight}
      >
        <Text style={styles.buttonText}>CALCULATE BMI</Text>
      </TouchableOpacity>

      {bmi && (
        <View style={styles.resultContainer}>
          <Text style={styles.bmiValue}>Your BMI: {bmi}</Text>
          <View style={[styles.categoryContainer, { backgroundColor: result.color }]}>
            <Text style={styles.categoryText}>{result.category}</Text>
          </View>
          <Text style={styles.bmiInfo}>
            {getBMIInfo(result.category)}
          </Text>
        </View>
      )}

      {bmi && (
        <TouchableOpacity style={styles.resetButton} onPress={reset}>
          <Text style={styles.buttonText}>RECALCULATE</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const getBMIInfo = (category) => {
  switch (category) {
    case "UNDERWEIGHT":
      return "BMI below 18.5 - Consider consulting a healthcare professional";
    case "NORMAL":
      return "BMI 18.5-24.9 - Healthy weight range";
    case "OVERWEIGHT":
      return "BMI 25-29.9 - Consider lifestyle changes";
    case "OBESE":
      return "BMI 30+ - Consult a healthcare professional";
    default:
      return "";
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 32,
    marginBottom: 30,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#34495e",
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    width: "100%",
    padding: 15,
    borderWidth: 2,
    borderColor: "#bdc3c7",
    borderRadius: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
    color: "#2c3e50",
  },
  button: {
    backgroundColor: "#3498db",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
    minWidth: 200,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonDisabled: {
    backgroundColor: "#bdc3c7",
    elevation: 0,
    shadowOpacity: 0,
  },
  resetButton: {
    backgroundColor: "#95a5a6",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 15,
    minWidth: 150,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  resultContainer: {
    marginTop: 30,
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 15,
    width: "100%",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  bmiValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 10,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 15,
  },
  categoryText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 18,
  },
  bmiInfo: {
    fontSize: 14,
    color: "#7f8c8d",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 5,
  },
});

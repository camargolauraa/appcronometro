import React, { Component } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      timer: 0,
      botao: "INICIAR",
      ultimo: null,
    };

    this.timer = null;

    this.iniciar = this.iniciar.bind(this);
    this.limpar = this.limpar.bind(this);
  }

  iniciar() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
      this.setState({ botao: "INICIAR" });
    } else {
      this.timer = setInterval(() => {
        this.setState({ timer: this.state.timer + 0.1 });
      }, 100);

      this.setState({ botao: "PARAR" });
    }
  }

  limpar() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.setState({ ultimo: this.state.timer, timer: 0, botao: "INICIAR" });
  }

  render() {
    return (
      <View style={styles.container}>
        <Image style={styles.img} source={require("./src/cronometro.png")} />
        <Text style={styles.timer}>{this.state.timer.toFixed(2)}</Text>

        <View style={styles.btnArea}>
          <TouchableOpacity style={styles.botao} onPress={this.iniciar}>
            <Text style={styles.btnText}>{this.state.botao}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botao} onPress={this.limpar}>
            <Text style={styles.btnText}>LIMPAR</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.ultimoArea}>
          <Text style={styles.ultimo}>
            {this.state.ultimo > 0
              ? "Último tempo: " + this.state.ultimo.toFixed(2) + "s"
              : ""}
          </Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#69d1f7ff",
    alignItems: "center",
    justifyContent: "center",
  },
  img: {
    width: 200,
    height: 225,
    marginBottom: 20,
  },
  botao: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 9,
    height: 50,
    margin: 17,
    justifyContent: "center",
    alignItems: "center",
  },
  btnArea: {
    flexDirection: "row",
    marginTop: "30%",
    height: 40,
  },
  timer: {
    marginTop: -140,
    color: "#fff",
    fontSize: 45,
    fontWeight: "bold",
  },
  btnText: {
    color: "#69d1f7ff",
    fontSize: 20,
    fontWeight: "bold",
  },
  ultimo: {
    marginTop: 40,
    color: "#fff",
    fontSize: 25,
    fontStyle: "italic",
  },
  ultimoArea: {
    marginTop: 40,
    alignContent: "center",
  },
});

export default App;

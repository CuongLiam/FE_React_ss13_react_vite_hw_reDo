import React, { Component } from "react";

interface StateTypes {
  theme: string;
  language: string;
}

export default class App extends Component<object, StateTypes> {
  constructor(props: object) {
    super(props);

    this.state = {
      theme: "light",
      language: "english",
    };
  }
  render() {
    const handleChangeTheme = () => {
      this.setState((prevState) => ({
        theme: prevState.theme === "light" ? "dark" : "light",
      }));
    };
    const handleChangeLanguage = () => {
      this.setState((prevState) => ({
        language: prevState.language === "english" ? "vietnamese" : "english",
      }));
    };

    const { theme, language } = this.state;

    const containerClass = `app ${theme}`;
    console.log(this.state.language);
    console.log(this.state.theme);
    
    return (
      <div className={containerClass}>
        {/* <h2>Nền: {this.state.theme}</h2> */}
        <h2>
          {language === "english" ? "Theme: " : "Nền: "}{" "}
          {theme === "light"
            ? language === "english"
              ? "Light"
              : "Sáng"
            : language === "english"
            ? "Dark"
            : "Tối"}
        </h2>
        {/* <h2>ngôn ngữ: {this.state.language}</h2> */}
        <h2>
          {language === "english" ? `Language: ` : `Ngôn ngữ: `}{" "}
          {language === "english" ? "English" : "Tiếng Việt"}
        </h2>
        <button onClick={handleChangeTheme}>change theme</button>
        <button onClick={handleChangeLanguage}>change language</button>

        <p>
          {language === "english"
            ? "This paragraph shows how text looks in current theme."
            : "Đoạn văn này mô phỏng giao diện với theme hiện tại."}
        </p>
      </div>
    );
  }
}

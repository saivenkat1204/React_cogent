import { createContext, useState } from "react";
import axios from "axios";
export const Context = createContext();

const ContextProvider = (props) => {
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  function decodeUnicode(str) {
    return str
      .replace(/\\u([0-9A-Fa-f]{4})/g, (_, code) =>
        String.fromCharCode(parseInt(code, 16))
      )
      .replace(/\\(["\\])/g, "$1"); 
  }

  function sanitizeContent(content) {
    return content
      .replace(/\\([\"\\])/g, "$1") 
      .replace(/\\"/g, '"'); 
  }

  function delayPara(index, nextWord) {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  }

  const onSent = async () => {
    if (!input) return;

    setResultData("");
    setLoading(true);
    setShowResult(true);
    setPrevPrompts((prev) => [...prev, input]);

    try {
      const url = `https://z8p1q4ox31.execute-api.eu-west-2.amazonaws.com/dev/content-gen`;
      const inputData = { sentence: input, theme: "knowledge" };

      const token = localStorage.getItem("congent-token");

      if (!token) {
        setResultData("User is not authenticated. Please log in.");
        setLoading(false);
        return;
      }

      const response = await axios.post(url, inputData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      let responseText = response.data.content;

      if (responseText) {
        responseText = decodeUnicode(responseText);

        let formattedResponse = responseText
          .replace(/^"(.*)"$/, "$1")
          .replace(/\\n/g, "\n") // Handle newlines
          .replace(/##### (.*?)\n/g, "<h5 class='heading'>$1</h5>")
          .replace(/#### (.*?)\n/g, "<h4 class='heading'>$1</h4>")
          .replace(/### (.*?)\n/g, "<h3 class='heading'>$1</h3>")
          .replace(/## (.*?)\n/g, "<h2 class='heading'>$1</h2>")
          .replace(/# (.*?)\n/g, "<h1 class='heading'>$1</h1>")
          .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
          .replace(/\*(.*?)\*/g, "<i>$1</i>")
          .replace(/_(.*?)_/g, "<i>$1</i>")
          .replace(/^\s*-\s+(.*?)(\n|$)/gm, "<li>$1</li>")
          .replace(/^\s*\*\s+(.*?)(\n|$)/gm, "<li>$1</li>")
          .replace(/^\s*\d+\.\s+(.*?)(\n|$)/gm, "<li>$1</li>")
          .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
          .replace(/`(.*?)`/g, "<code>$1</code>")
          .replace(/^\s*(---|\*\*\*)\s*$/gm, "<hr />")
          .replace(/~~(.*?)~~/g, "<s>$1</s>")
          .replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2" />')
          .replace(/^"(.*)"$/, "$1") // Remove surrounding quotes
          .replace(/\\"/g, '"') // Replace escaped quotes
          .replace(/\\t/g, "\t") // Replace escaped tabs
          
          .replace(/\^(\d+)\^?/g, "<sup style='font-size: 0.8em; vertical-align: super;'>$1</sup>")
          .replace(/\n\n/g, "<br /><br />") 

          .replace(/\\n/g, "\n")
          .replace(/\n/g, "<br />")     


    formattedResponse = formattedResponse.replace(
      /<ol>(<li>.*?<\/li>)+<\/ol>/g,
      (match) => `<ol>${match.replace(/<\/?ol>/g, "")}</ol>`
    );

        const responseArray = formattedResponse.split(" ");
        for (let i = 0; i < responseArray.length; i++) {
          const nextWord = responseArray[i];
          delayPara(i, nextWord + " ");
        }
      } else {
        setResultData("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error fetching API:", error);
      setResultData("Something went wrong. Please try again.");
    }

    setLoading(false);
    setRecentPrompt(input);
    setInput("");
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;

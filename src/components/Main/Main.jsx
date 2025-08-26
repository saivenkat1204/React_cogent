import React, { useContext, useState } from 'react';
import './Main.css';
import { assets } from '../../assets/assets'; 
import { Context } from '../../context/Context'; 
import { FiLogOut, FiCopy } from 'react-icons/fi';  

const Main = ({ setIsLoggedIn }) => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  const [menuOpen, setMenuOpen] = useState(false);
  const [showCopyButton, setShowCopyButton] = useState(false);
  const [copyPosition, setCopyPosition] = useState({ top: 0, left: 0 });

  const handleLogout = () => {
    localStorage.removeItem('convatecAuth');  
    setIsLoggedIn(false);  
    setMenuOpen(false);  
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && input) {
      onSent();  
    }
  };

  const handleTextSelect = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) {
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      setCopyPosition({
        top: rect.top + window.scrollY - 30, 
        left: rect.left + window.scrollX + rect.width / 2 - 20, 
      });
      setShowCopyButton(true);
    } else {
      setShowCopyButton(false);
    }
  };

  const copyToClipboard = () => {
    const selectedText = window.getSelection().toString();
    navigator.clipboard.writeText(selectedText)
      .then(() => {
        // alert("Selected text copied to clipboard!");
        setShowCopyButton(false); 
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  return (
    <div className="main" onMouseUp={handleTextSelect}> {/* Detect text selection */}
      <div className="nav">
        <img width="150px" height="50px" src={assets.siteLogo} alt="Logo" />

        <div className="user-menu">
          <img
            src={assets.userIcon}
            className="userIcon"
            alt="User Icon"
            onClick={() => setMenuOpen(!menuOpen)}  
          />
          {menuOpen && (
            <div className="dropdown-menu">
              <button onClick={handleLogout} className="logout-button">
                <FiLogOut className="logout-icon" />  
                Log out
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="main-container">
        {showResult ? (
          <div className="result">
            <div className="result-title">
              <img src={assets.question_icon} alt="User Icon" />
              <p>{recentPrompt}</p>
              {/* Show Copy button if text is selected */}
              {showCopyButton && (
                <button
                  style={{
                    position: "absolute",
                    top: `${copyPosition.top}px`,
                    left: `${copyPosition.left}px`,
                    zIndex: 10,
                  }}
                  onClick={copyToClipboard}
                  className="copy-button"
                >
                  <FiCopy /> Copy
                </button>
              )}
            </div>
            <div className="result-data">
              <img src={assets.code_icon} alt="Convatec Icon" />
              {loading ? (
                <div className="loader">
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                </div>
              ) : (
                <div className="custom-response">
                  <p dangerouslySetInnerHTML={{ __html: resultData.replace(/\n/g, "<br/>") }} style={{ lineHeight: "1.7", padding: "10px" }}></p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="greet">
            <p><span>Hello,</span></p>
            <p>How can I help you today?</p>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}  
              value={input}  
              type="text"
              placeholder="Enter a Topic here"
              onKeyPress={handleKeyPress}  
            />
            <div>
              {input && (
                <img
                  onClick={() => onSent()}  
                  src={assets.send_icon}
                  width={30}
                  alt="Send Icon"
                />
              )}
            </div>
          </div>
          <p className="bottom-info">Please enter a topic and press Enter.</p>
        </div>
      </div>
    </div>
  );
};

export default Main;

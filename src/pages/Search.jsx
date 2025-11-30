import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import socketService from "../services/socketService";

function Search() {
  const navigate = useNavigate();
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isStopping, setIsStopping] = useState(false);

  useEffect(() => {
    const handleMatched = (data) => {
      setIsSearching(false);
      if (data?.dmId) {
        navigate(`/chat/${data.dmId}`, {
          state: { name: data.name, partnerUserId: data.partnerUserId },
        });
      }
    };

    socketService.on("matched", handleMatched);

    return () => {
      socketService.off("matched", handleMatched);
      if (isSearching) {
        socketService.emit("stop-search");
      }
    };
  }, [isSearching, navigate]);

  // Stop search when page is closed/unloaded
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (isSearching) {
        socketService.emit("stop-search");
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isSearching]);

  const quotes = [
    "Connect with people who share your interests",
    "Find meaningful conversations anonymously",
    "Discover new perspectives and ideas",
    "Start a conversation that matters",
  ];

  const handleStartSearch = () => {
    setIsLoading(true);
    socketService.emit("start-search");
    setIsSearching(true);
    setIsLoading(false);
  };

  const handleStopSearch = () => {
    setIsStopping(true);
    socketService.emit("stop-search");
    setIsSearching(false);
    setIsStopping(false);
  };

  return (
    <div className="page">
      <h2>Search</h2>
      {!isSearching ? (
        <div className="search-intro">
          {isLoading ? (
            <div className="search-loader-container">
              <div className="loader"></div>
              <p className="loader-text">Starting your search...</p>
            </div>
          ) : (
            <>
              <div className="quotes-container">
                {quotes.map((quote, index) => (
                  <div key={index} className="quote-card">
                    <p className="quote-text">{quote}</p>
                  </div>
                ))}
              </div>
              <button
                className="search-button"
                onClick={handleStartSearch}
                disabled={isLoading}
              >
                Start Searching
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="search-active">
          <div className="search-loader-container">
            <div className="loader"></div>
            <p className="loader-text">Searching for matches...</p>
            <p className="loader-subtext">
              We&apos;re finding the perfect conversation partner for you
            </p>
          </div>
          <button
            className="stop-search-button"
            onClick={handleStopSearch}
            disabled={isStopping}
          >
            {isStopping ? "Stopping..." : "Stop Search"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Search;

// Vivaldi Tab Hibernation Extension
(function () {
  const HIBERNATE_TIMEOUT = 15 * 60 * 1000; // 15 minutes
  const CHECK_INTERVAL = 5 * 60 * 1000; // Check every 5 minutes
  
  // Store tab access times
  const tabAccessTimes = new Map();
  
  // Update tab access time when tab is activated
  chrome.tabs.onActivated.addListener((activeInfo) => {
    tabAccessTimes.set(activeInfo.tabId, Date.now());
  });
  
  // Update tab access time when tab is updated
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete') {
      tabAccessTimes.set(tabId, Date.now());
    }
  });
  
  // Remove tab from tracking when closed
  chrome.tabs.onRemoved.addListener((tabId) => {
    tabAccessTimes.delete(tabId);
  });
  
  function hibernateInactiveTabs() {
    const currentTime = Date.now();
    
    chrome.tabs.query({ 
      currentWindow: true, 
      active: false,
      discarded: false 
    }, (tabs) => {
      tabs.forEach((tab) => {
        const lastAccessed = tabAccessTimes.get(tab.id) || tab.lastAccessed || currentTime;
        const elapsedTime = currentTime - lastAccessed;
        
        if (elapsedTime >= HIBERNATE_TIMEOUT) {
          // Only hibernate tabs that are not pinned and not in the active window
          if (!tab.pinned && !tab.active) {
            chrome.tabs.discard(tab.id, (discardedTab) => {
              if (chrome.runtime.lastError) {
                console.log('Failed to hibernate tab:', tab.id, chrome.runtime.lastError);
              } else {
                console.log('Hibernated tab:', tab.id, tab.title);
              }
            });
          }
        }
      });
    });
  }
  
  // Start the hibernation check interval
  setInterval(hibernateInactiveTabs, CHECK_INTERVAL);
  
  // Initial check after extension loads
  setTimeout(hibernateInactiveTabs, 1000);
  
  console.log('Vivaldi Tab Hibernation Extension loaded');
})();

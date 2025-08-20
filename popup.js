// ID of the ruleset defined in manifest.json → declarative_net_request → rule_resources
const RULESET_ID = "remove-headers";

// Get references to the toggle switch and reload button from popup.html
const toggle = document.getElementById("toggle");
const reloadBtn = document.getElementById("reload");

// Function to refresh the toggle state based on whether the ruleset is enabled
async function refreshToggle() {
  // Get currently enabled rulesets
  const { enabledRulesets } = await chrome.declarativeNetRequest.getEnabledRulesets();
  // Set toggle.checked = true if RULESET_ID is active
  toggle.checked = enabledRulesets.includes(RULESET_ID);
}

// Event listener: When the toggle switch changes
toggle.addEventListener("change", async () => {
  if (toggle.checked) {
    // Enable the ruleset (removes headers)
    await chrome.declarativeNetRequest.updateEnabledRulesets({
      enableRulesetIds: [RULESET_ID],
      disableRulesetIds: [] // nothing to disable
    });
  } else {
    // Disable the ruleset (restores normal browser behavior)
    await chrome.declarativeNetRequest.updateEnabledRulesets({
      enableRulesetIds: [], // nothing to enable
      disableRulesetIds: [RULESET_ID]
    });
  }
});

// Event listener: When reload button is clicked
reloadBtn.addEventListener("click", async () => {
  // Get the currently active tab in the current window
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  // Reload that tab (if exists)
  if (tab?.id) chrome.tabs.reload(tab.id);
});

// Initialize toggle state when popup loads
refreshToggle();

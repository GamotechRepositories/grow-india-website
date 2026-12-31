import { useEffect, useRef, useState } from 'react';

export const ZOHO_CHATKIT_SDK_URL =
  'https://agents.zoho.in/resources/addon-chat/assets/js/agents-chat-sdk.js';

export const ZOHO_ZIA_AGENT_ID =
  'BechUsrPlH_wLCCFl2G07QGQx_pmxlC4LQG-F_RbIiOMJG0wsJvpjc_X1X5zdp2yDyEqU_P7Wmo';

const ZIA_AGENTS_ATTRIBUTE = `{\nid:"${ZOHO_ZIA_AGENT_ID}"\n}`;
const SDK_SCRIPT_SELECTOR = 'script[data-zoho-chatkit-sdk="true"], script[src*="agents-chat-sdk.js"]';
const CUSTOM_ELEMENT_TIMEOUT_MS = 15000;

let sdkLoadPromise = null;

function ensureZohoSdkLoaded() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve();
  }

  if (window.customElements?.get('agents-chatkit') && window.customElements?.get('agents-chat-bot-comp')) {
    return Promise.resolve();
  }

  if (sdkLoadPromise) {
    return sdkLoadPromise;
  }

  sdkLoadPromise = new Promise((resolve, reject) => {
    const waitForCustomElements = () => {
      if (!window.customElements?.whenDefined) {
        resolve();
        return;
      }

      let timeoutId;
      const timeoutPromise = new Promise((_, timeoutReject) => {
        timeoutId = window.setTimeout(() => {
          timeoutReject(new Error('Timed out waiting for Zoho ChatKit custom elements to register.'));
        }, CUSTOM_ELEMENT_TIMEOUT_MS);
      });

      Promise.race([
        Promise.all([
          window.customElements.whenDefined('agents-chatkit'),
          window.customElements.whenDefined('agents-chat-bot-comp'),
        ]),
        timeoutPromise,
      ])
        .then(() => {
          window.clearTimeout(timeoutId);
          resolve();
        })
        .catch((err) => {
          window.clearTimeout(timeoutId);
          reject(err);
        });
    };

    const existingScript = document.querySelector(SDK_SCRIPT_SELECTOR);
    if (existingScript) {
      if (existingScript.dataset.loaded === 'true' || window.ziaagents) {
        waitForCustomElements();
        return;
      }

      const handleExistingLoad = () => {
        existingScript.dataset.loaded = 'true';
        cleanupExistingListeners();
        waitForCustomElements();
      };

      const handleExistingError = () => {
        cleanupExistingListeners();
        sdkLoadPromise = null;
        reject(new Error('Failed to load Zoho ChatKit SDK script.'));
      };

      const cleanupExistingListeners = () => {
        existingScript.removeEventListener('load', handleExistingLoad);
        existingScript.removeEventListener('error', handleExistingError);
      };

      existingScript.addEventListener('load', handleExistingLoad);
      existingScript.addEventListener('error', handleExistingError);
      return;
    }

    const script = document.createElement('script');
    script.src = ZOHO_CHATKIT_SDK_URL;
    script.async = true;
    script.dataset.zohoChatkitSdk = 'true';

    const handleLoad = () => {
      script.dataset.loaded = 'true';
      cleanupListeners();
      waitForCustomElements();
    };

    const handleError = () => {
      cleanupListeners();
      script.remove();
      sdkLoadPromise = null;
      reject(new Error('Failed to load Zoho ChatKit SDK script.'));
    };

    const cleanupListeners = () => {
      script.removeEventListener('load', handleLoad);
      script.removeEventListener('error', handleError);
    };

    script.addEventListener('load', handleLoad);
    script.addEventListener('error', handleError);
    document.head.appendChild(script);
  }).catch((err) => {
    sdkLoadPromise = null;
    throw err;
  });

  return sdkLoadPromise;
}

export default function ZohoChatbot() {
  const containerRef = useRef(null);
  const [initError, setInitError] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof document === 'undefined') {
      return undefined;
    }

    let isCancelled = false;
    let observer = null;
    let hasHandledInitialOpenState = false;

    container.setAttribute('data-initializing-minimized', 'true');

    const finishInitialHide = () => {
      if (!isCancelled) {
        container.removeAttribute('data-initializing-minimized');
      }
    };

    const tryMinimizeOnInitialReady = () => {
      if (isCancelled || hasHandledInitialOpenState) {
        return true;
      }

      const chatBot = container.querySelector('.agents-chat-bot');
      if (!chatBot || chatBot.classList.contains('agents-chatkit-pending')) {
        return false;
      }

      hasHandledInitialOpenState = true;

      if (!chatBot.classList.contains('minimized')) {
        const closeBtn = container.querySelector('.agents-chat-close');
        if (closeBtn) {
          closeBtn.click();
        }
      }

      window.requestAnimationFrame(finishInitialHide);
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      return true;
    };

    const handleLauncherInteraction = (event) => {
      if (event.target?.closest?.('.agents-chat-launcher')) {
        hasHandledInitialOpenState = true;
        finishInitialHide();
        if (observer) {
          observer.disconnect();
          observer = null;
        }
      }
    };

    container.addEventListener('click', handleLauncherInteraction, true);

    // Create or reuse a single <agents-chatkit> custom element before loading the SDK
    // so agents-chat-sdk.js discovers the ziaAgents configuration on initial execution.
    let chatkitEl = container.querySelector('agents-chatkit');
    if (!chatkitEl) {
      chatkitEl = document.createElement('agents-chatkit');
      chatkitEl.setAttribute('ziaAgents', ZIA_AGENTS_ATTRIBUTE);
      container.appendChild(chatkitEl);
    } else if (chatkitEl.getAttribute('ziaAgents') !== ZIA_AGENTS_ATTRIBUTE) {
      chatkitEl.setAttribute('ziaAgents', ZIA_AGENTS_ATTRIBUTE);
    }

    if (!tryMinimizeOnInitialReady() && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        tryMinimizeOnInitialReady();
      });
      observer.observe(container, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class'],
      });
    }

    ensureZohoSdkLoaded()
      .then(() => {
        if (!isCancelled) {
          tryMinimizeOnInitialReady();
        }
      })
      .catch((error) => {
        finishInitialHide();
        if (!isCancelled) {
          setInitError(error);
          console.error('[ZohoChatbot] Initialization error:', error);
        }
      });

    return () => {
      isCancelled = true;
      container.removeEventListener('click', handleLauncherInteraction, true);
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      container.removeAttribute('data-initializing-minimized');
      if (container) {
        container.replaceChildren();
      }
    };
  }, []);

  if (initError) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="zoho-chatkit-root"
      data-testid="zoho-chatkit-root"
    />
  );
}

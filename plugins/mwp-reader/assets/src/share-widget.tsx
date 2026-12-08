import React, { useEffect, useRef, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import {
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  XIcon,
} from 'react-share';

export interface ShareWidgetProps {
  url: string;
  title: string;
  description?: string;
}

const roots = new WeakMap<HTMLElement, Root>();

function copyText(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

function ShareButtons({ url, title, description = '' }: ShareWidgetProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyText(url);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (_e) {
      // Ignore clipboard failures
    }
  };

  const twitterTitle = description ? `${title} - ${description}` : title;

  return (
    <div className="mwp-reader-share-buttons" role="group" aria-label="Share options">
      <FacebookShareButton url={url} title={title} className="mwp-reader-share-btn" resetButtonStyle={false}>
        <FacebookIcon size={22} round />
        <span>Facebook</span>
      </FacebookShareButton>

      <TwitterShareButton url={url} title={twitterTitle} className="mwp-reader-share-btn" resetButtonStyle={false}>
        <XIcon size={22} round />
        <span>Twitter</span>
      </TwitterShareButton>

      <LinkedinShareButton url={url} title={title} summary={description} className="mwp-reader-share-btn" resetButtonStyle={false}>
        <LinkedinIcon size={22} round />
        <span>LinkedIn</span>
      </LinkedinShareButton>

      <WhatsappShareButton url={url} title={title} separator=" - " className="mwp-reader-share-btn" resetButtonStyle={false}>
        <WhatsappIcon size={22} round />
        <span>WhatsApp</span>
      </WhatsappShareButton>

      <button
        type="button"
        className={`mwp-reader-share-btn mwp-reader-share-btn--copy${copied ? ' is-copied' : ''}`}
        onClick={handleCopy}
        aria-label={copied ? 'Link copied' : 'Copy link'}
      >
        <span className="mwp-reader-share-copy-icon" aria-hidden="true">
          {copied ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          )}
        </span>
        <span>{copied ? 'Copied!' : 'Copy Link'}</span>
      </button>
    </div>
  );
}

declare global {
  interface Window {
    MwpReaderShare?: {
      mount: (container: HTMLElement, props: ShareWidgetProps) => void;
      unmount: (container: HTMLElement) => void;
    };
  }
}

window.MwpReaderShare = {
  mount(container: HTMLElement, props: ShareWidgetProps) {
    let root = roots.get(container);
    if (!root) {
      root = createRoot(container);
      roots.set(container, root);
    }
    root.render(<ShareButtons {...props} />);
  },
  unmount(container: HTMLElement) {
    const root = roots.get(container);
    if (root) {
      root.unmount();
      roots.delete(container);
    }
  },
};

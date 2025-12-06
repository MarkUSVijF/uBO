'use strict';

/// image-server.js
/// alias s0X.js
/// world ISOLATED
/// dependency run-at.fn
// example.com##+js(s0X)
function image_server(
) {
	let observer;
  const onDomChanged = mutations => {
  };
  const start = ( ) => {
    observer = new MutationObserver(onDomChanged);
    observer.observe(document.body, {
        subtree: true,
        childList: true,
    });
  };
  runAt(( ) => { start(); }, 'interactive');
}

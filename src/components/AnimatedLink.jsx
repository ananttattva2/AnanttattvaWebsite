import React from 'react';
// Link000 from Skiper UI /r/skiper40.json, adapted from Next Link/Tailwind to React/CSS.
// Author: @gurvinder-singh02 — https://gxuri.me
// Free-version attribution: https://skiper-ui.com
export function AnimatedLink({children,href,className='',...props}){return <a href={href} className={'skiper-link '+className} {...props}>{children}</a>}

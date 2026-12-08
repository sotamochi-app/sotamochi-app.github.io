const apps=[];export function initializeApp(cfg,name){const a={name:name||'[DEFAULT]',options:cfg||{}};apps.push(a);return a}
export function getApps(){return apps}export function getApp(){return apps[0]||initializeApp({})}export function deleteApp(){return Promise.resolve()}

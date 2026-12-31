import {fileURLToPath} from 'node:url';
import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'.',testMatch:/^(?:.*[/\\])?(maintenance|cp05-browser)\.spec\.mjs$/,
 timeout:150000,expect:{timeout:22000},workers:1,retries:0,
 projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}})),
 use:{baseURL:'http://127.0.0.1:8766',trace:'retain-on-failure',screenshot:'only-on-failure'},
 webServer:{command:'node "'+fileURLToPath(new URL('./serve.mjs',import.meta.url))+'"',cwd:process.cwd(),url:'http://127.0.0.1:8766/index.html',reuseExistingServer:false,stderr:'ignore'}
});

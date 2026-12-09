# FM-DX Webserver Weather Plugin
Plugin that shows weather, suitable for **FM-DX Webserver 1.2.0** or newer.

![0B1jek4](https://github.com/NoobishSVK/fm-dx-webserver-plugin-weather/assets/17816750/87740cf5-c7ec-4aa8-b7c8-e0fa23668ec5)


## Version 1.1 (RadioDataCenter)

- The tuner fetches the weather from [Open-Meteo](https://open-meteo.com/) once per quarter hour (weather/frontend_server.js) and the page reads it from the tuner; listeners' browsers no longer contact Open-Meteo.
- Icons from Font Awesome (shipped with the tuner) instead of OpenWeatherMap images.
- Interface texts in weather/locales/en.json and tr.json.

## Installation:
1. Copy the **weather.js** file and the **weather** folder to your FM-DX Webserver's **plugins** folder
2. Restart your FM-DX Webserver
3. Enable the plugin in the administration panel
4. Enjoy!

## Community
Join our **Discord community** to get the latest development update info, share feedback and receive support.
[<img alt="Join the OpenRadio Discord community!" src="https://i.imgur.com/lI9Tuxf.png" height="120">](https://discord.gg/ZAVNdS74mC)  

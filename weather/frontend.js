/**
 * WEATHER PLUGIN FOR FM-DX WEBSERVER
 * Author: NoobishSVK
 * Used API: https://open-meteo.com/
 * Icons: Font Awesome (shipped with the tuner, no external request; was OpenWeatherMap images over http)
 */

const LAT = localStorage.getItem('qthLatitude');
const LON = localStorage.getItem('qthLongitude');
const REQUEST_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m${localStorage.getItem('imperialUnits') === 'true' ? '&temperature_unit=fahrenheit&wind_speed_unit=mph' : ''}`;
const weatherData = {
	"0": {
		"day": {
			"description": t('plugin.weatherPlugin.sunny'),
			"icon": "fa-sun"
		},
		"night": {
			"description": t('plugin.weatherPlugin.clear'),
			"icon": "fa-moon"
		}
	},
	"1": {
		"day": {
			"description": t('plugin.weatherPlugin.mainlySunny'),
			"icon": "fa-sun"
		},
		"night": {
			"description": t('plugin.weatherPlugin.mainlyClear'),
			"icon": "fa-moon"
		}
	},
	"2": {
		"day": {
			"description": t('plugin.weatherPlugin.partlyCloudy'),
			"icon": "fa-cloud-sun"
		},
		"night": {
			"description": t('plugin.weatherPlugin.partlyCloudy'),
			"icon": "fa-cloud-moon"
		}
	},
	"3": {
		"day": {
			"description": t('plugin.weatherPlugin.cloudy'),
			"icon": "fa-cloud"
		},
		"night": {
			"description": t('plugin.weatherPlugin.cloudy'),
			"icon": "fa-cloud"
		}
	},
	"45": {
		"day": {
			"description": t('plugin.weatherPlugin.foggy'),
			"icon": "fa-smog"
		},
		"night": {
			"description": t('plugin.weatherPlugin.foggy'),
			"icon": "fa-smog"
		}
	},
	"48": {
		"day": {
			"description": t('plugin.weatherPlugin.rimeFog'),
			"icon": "fa-smog"
		},
		"night": {
			"description": t('plugin.weatherPlugin.rimeFog'),
			"icon": "fa-smog"
		}
	},
	"51": {
		"day": {
			"description": t('plugin.weatherPlugin.lightDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"53": {
		"day": {
			"description": t('plugin.weatherPlugin.drizzle'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.drizzle'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"55": {
		"day": {
			"description": t('plugin.weatherPlugin.heavyDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavyDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"56": {
		"day": {
			"description": t('plugin.weatherPlugin.lightFreezingDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightFreezingDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"57": {
		"day": {
			"description": t('plugin.weatherPlugin.freezingDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.freezingDrizzle'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"61": {
		"day": {
			"description": t('plugin.weatherPlugin.lightRain'),
			"icon": "fa-cloud-sun-rain"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightRain'),
			"icon": "fa-cloud-moon-rain"
		}
	},
	"63": {
		"day": {
			"description": t('plugin.weatherPlugin.rain'),
			"icon": "fa-cloud-sun-rain"
		},
		"night": {
			"description": t('plugin.weatherPlugin.rain'),
			"icon": "fa-cloud-moon-rain"
		}
	},
	"65": {
		"day": {
			"description": t('plugin.weatherPlugin.heavyRain'),
			"icon": "fa-cloud-sun-rain"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavyRain'),
			"icon": "fa-cloud-moon-rain"
		}
	},
	"66": {
		"day": {
			"description": t('plugin.weatherPlugin.lightFreezingRain'),
			"icon": "fa-cloud-sun-rain"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightFreezingRain'),
			"icon": "fa-cloud-moon-rain"
		}
	},
	"67": {
		"day": {
			"description": t('plugin.weatherPlugin.freezingRain'),
			"icon": "fa-cloud-sun-rain"
		},
		"night": {
			"description": t('plugin.weatherPlugin.freezingRain'),
			"icon": "fa-cloud-moon-rain"
		}
	},
	"71": {
		"day": {
			"description": t('plugin.weatherPlugin.lightSnow'),
			"icon": "fa-snowflake"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightSnow'),
			"icon": "fa-snowflake"
		}
	},
	"73": {
		"day": {
			"description": t('plugin.weatherPlugin.snow'),
			"icon": "fa-snowflake"
			},
		"night": {
			"description": t('plugin.weatherPlugin.snow'),
			"icon": "fa-snowflake"
		}
	},
	"75": {
		"day": {
			"description": t('plugin.weatherPlugin.heavySnow'),
			"icon": "fa-snowflake"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavySnow'),
			"icon": "fa-snowflake"
		}
	},
	"77": {
		"day": {
			"description": t('plugin.weatherPlugin.snowGrains'),
			"icon": "fa-snowflake"
		},
		"night": {
			"description":t('plugin.weatherPlugin.snowGrains'),
			"icon": "fa-snowflake"
		}
	},
	"80": {
		"day": {
			"description": t('plugin.weatherPlugin.lightShowers'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightShowers'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"81": {
		"day": {
			"description": t('plugin.weatherPlugin.showers'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.showers'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"82": {
		"day": {
			"description": t('plugin.weatherPlugin.heavyShowers'),
			"icon": "fa-cloud-showers-heavy"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavyShowers'),
			"icon": "fa-cloud-showers-heavy"
		}
	},
	"85": {
		"day": {
			"description": t('plugin.weatherPlugin.lightSnowShowers'),
			"icon": "fa-snowflake"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightSnowShowers'),
			"icon": "fa-snowflake"
		}
	},
	"86": {
		"day": {
			"description": t('plugin.weatherPlugin.snowShowers'),
			"icon": "fa-snowflake"
		},
		"night": {
			"description": t('plugin.weatherPlugin.snowShowers'),
			"icon": "fa-snowflake"
		}
	},
	"95": {
		"day": {
			"description": t('plugin.weatherPlugin.thunderstorms'),
			"icon": "fa-cloud-bolt"
		},
		"night": {
			"description": t('plugin.weatherPlugin.thunderstorms'),
			"icon": "fa-cloud-bolt"
		}
	},
	"96": {
		"day": {
			"description": t('plugin.weatherPlugin.lightThunderstormsWithHail'),
			"icon": "fa-cloud-bolt"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightThunderstormsWithHail'),
			"icon": "fa-cloud-bolt"
		}
	},
	"99": {
		"day": {
			"description":t('plugin.weatherPlugin.thunderstormsWithHail'),
			"icon": "fa-cloud-bolt"
		},
		"night": {
			"description": t('plugin.weatherPlugin.thunderstormsWithHail'),
			"icon": "fa-cloud-bolt"
		}
	}
};

$( document ).ready(function() {
    getWeatherData();
});

function getWeatherData() {
    $.ajax({
        url: REQUEST_URL,
        method: 'GET',
        dataType: 'json',
        success: function(data) {
            //console.log(data); // For demonstration purposes, logging the data to console
            initializeWeatherData(data);
        },
        error: function(xhr, status, error) {
            console.error('Error fetching data:', error);
        }
    });
}

function initializeWeatherData(data) {
    document.getElementById('weather-plugin')?.remove();

    const windDirection = degreesToDirection(data.current.wind_direction_10m);

	let tooltipContent = `<table class='text-left'>
                <tr>
                    <td class='text-bold' style='padding-right: 20px;'>${t('plugin.weatherPlugin.pressure')}:</td>
                    <td>${data.current.pressure_msl} ${data.current_units.pressure_msl} <span class='text-gray text-small'>(${data.current.relative_humidity_2m}% ${t('plugin.weatherPlugin.humidity')})</span></td>
                </tr>
                <tr>
                    <td class='text-bold'>${t('plugin.weatherPlugin.wind')}:</td>
                    <td>${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m} <span class='text-gray text-small'>(${windDirection})</span></td>
                </tr>
            </table>`;
    let $serverInfoContainer = $('.dashboard-panel .panel-100-real .dashboard-panel-plugin-content');
    let weatherPanel = $(`
        <div id="weather-plugin" class="flex-container flex-center tooltip hide-phone hover-brighten br-15" style="height: 48px;padding-right: 10px;" data-tooltip="${tooltipContent}" data-tooltip-placement="bottom">
            <i id="weatherImage" class="fa-solid color-4" role="img" aria-label="${t('plugin.weatherPlugin.weatherImage')}" style="font-size: 30px; width: 48px; text-align: center;"></i>
            <span class="color-4 m-0" style="font-size: 32px;padding-bottom:2px;font-weight: 100;">${data.current.temperature_2m}${data.current_units.temperature_2m}</span><br>
        </div>
    `);

    $serverInfoContainer.prepend(weatherPanel);
	setTimeout(function() {
		initTooltips(weatherPanel);
	}, 1000);

	if ($(window).width() < 768) {
		$serverInfoContainer.attr('style', 'text-align: center !important; padding: 0 !important; width: 100% !important;margin-bottom: 0 !important');
    }

    // Determine if it's day or night
    function getIconClass(weatherCode) {
        // Convert isDay to a number for comparison
        const isDayNumeric = parseInt(data.current.is_day); 
    
        if (weatherCode in weatherData) {
            const timeOfDay = isDayNumeric === 1 ? 'day' : 'night'; // Determine the time of day
            if (timeOfDay in weatherData[weatherCode]) {
                return weatherData[weatherCode][timeOfDay].icon;
            }
        }
    }
    

    // Font Awesome icon for the weather code (unknown code: no icon)
    const iconClass = getIconClass(data.current.weather_code);
    if (iconClass) $('#weatherImage').addClass(iconClass);
}


function degreesToDirection(degrees) {
    // const directions = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West', 'North'];
		const directions = [
				t('plugin.weatherPlugin.north'),
				t('plugin.weatherPlugin.northEast'),
				t('plugin.weatherPlugin.east'),
				t('plugin.weatherPlugin.southEast'),
				t('plugin.weatherPlugin.south'),
				t('plugin.weatherPlugin.southWest'),
				t('plugin.weatherPlugin.west'),
				t('plugin.weatherPlugin.northWest'),
				t('plugin.weatherPlugin.north')
			];
    const index = Math.round((degrees % 360) / 45);
    return directions[index];
}

function scheduleNextUpdate() {
    const now = new Date();
    const minutes = now.getMinutes();
    const initialDelay = (15 - (minutes % 15)) * 60 * 1000;

    setTimeout(() => {
        getWeatherData();
        setInterval(getWeatherData, 15 * 60 * 1000);
    }, initialDelay);
}

scheduleNextUpdate();

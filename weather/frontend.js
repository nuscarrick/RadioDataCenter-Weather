/**
 * WEATHER PLUGIN FOR FM-DX WEBSERVER
 * Author: NoobishSVK
 * Used API: https://open-meteo.com/
 * Icons: OpenWeatherMap
 */

const LAT = localStorage.getItem('qthLatitude');
const LON = localStorage.getItem('qthLongitude');
const REQUEST_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m${localStorage.getItem('imperialUnits') === 'true' ? '&temperature_unit=fahrenheit&wind_speed_unit=mph' : ''}`;
const weatherData = {
	"0": {
		"day": {
			"description": t('plugin.weatherPlugin.sunny'),
			"image": "http://openweathermap.org/img/wn/01d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.clear'),
			"image": "http://openweathermap.org/img/wn/01n@2x.png"
		}
	},
	"1": {
		"day": {
			"description": t('plugin.weatherPlugin.mainlySunny'),
			"image": "http://openweathermap.org/img/wn/01d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.mainlyClear'),
			"image": "http://openweathermap.org/img/wn/01n@2x.png"
		}
	},
	"2": {
		"day": {
			"description": t('plugin.weatherPlugin.partlyCloudy'),
			"image": "http://openweathermap.org/img/wn/02d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.partlyCloudy'),
			"image": "http://openweathermap.org/img/wn/02n@2x.png"
		}
	},
	"3": {
		"day": {
			"description": t('plugin.weatherPlugin.cloudy'),
			"image": "http://openweathermap.org/img/wn/03d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.cloudy'),
			"image": "http://openweathermap.org/img/wn/03n@2x.png"
		}
	},
	"45": {
		"day": {
			"description": t('plugin.weatherPlugin.foggy'),
			"image": "http://openweathermap.org/img/wn/50d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.foggy'),
			"image": "http://openweathermap.org/img/wn/50n@2x.png"
		}
	},
	"48": {
		"day": {
			"description": t('plugin.weatherPlugin.rimeFog'),
			"image": "http://openweathermap.org/img/wn/50d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.rimeFog'),
			"image": "http://openweathermap.org/img/wn/50n@2x.png"
		}
	},
	"51": {
		"day": {
			"description": t('plugin.weatherPlugin.lightDrizzle'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightDrizzle'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"53": {
		"day": {
			"description": t('plugin.weatherPlugin.drizzle'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.drizzle'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"55": {
		"day": {
			"description": t('plugin.weatherPlugin.heavyDrizzle'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavyDrizzle'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"56": {
		"day": {
			"description": t('plugin.weatherPlugin.lightFreezingDrizzle'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightFreezingDrizzle'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"57": {
		"day": {
			"description": t('plugin.weatherPlugin.freezingDrizzle'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.freezingDrizzle'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"61": {
		"day": {
			"description": t('plugin.weatherPlugin.lightRain'),
			"image": "http://openweathermap.org/img/wn/10d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightRain'),
			"image": "http://openweathermap.org/img/wn/10n@2x.png"
		}
	},
	"63": {
		"day": {
			"description": t('plugin.weatherPlugin.rain'),
			"image": "http://openweathermap.org/img/wn/10d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.rain'),
			"image": "http://openweathermap.org/img/wn/10n@2x.png"
		}
	},
	"65": {
		"day": {
			"description": t('plugin.weatherPlugin.heavyRain'),
			"image": "http://openweathermap.org/img/wn/10d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavyRain'),
			"image": "http://openweathermap.org/img/wn/10n@2x.png"
		}
	},
	"66": {
		"day": {
			"description": t('plugin.weatherPlugin.lightFreezingRain'),
			"image": "http://openweathermap.org/img/wn/10d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightFreezingRain'),
			"image": "http://openweathermap.org/img/wn/10n@2x.png"
		}
	},
	"67": {
		"day": {
			"description": t('plugin.weatherPlugin.freezingRain'),
			"image": "http://openweathermap.org/img/wn/10d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.freezingRain'),
			"image": "http://openweathermap.org/img/wn/10n@2x.png"
		}
	},
	"71": {
		"day": {
			"description": t('plugin.weatherPlugin.lightSnow'),
			"image": "http://openweathermap.org/img/wn/13d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightSnow'),
			"image": "http://openweathermap.org/img/wn/13n@2x.png"
		}
	},
	"73": {
		"day": {
			"description": t('plugin.weatherPlugin.snow'),
			"image": "http://openweathermap.org/img/wn/13d@2x.png"
			},
		"night": {
			"description": t('plugin.weatherPlugin.snow'),
			"image": "http://openweathermap.org/img/wn/13n@2x.png"
		}
	},
	"75": {
		"day": {
			"description": t('plugin.weatherPlugin.heavySnow'),
			"image": "http://openweathermap.org/img/wn/13d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavySnow'),
			"image": "http://openweathermap.org/img/wn/13n@2x.png"
		}
	},
	"77": {
		"day": {
			"description": t('plugin.weatherPlugin.snowGrains'),
			"image": "http://openweathermap.org/img/wn/13d@2x.png"
		},
		"night": {
			"description":t('plugin.weatherPlugin.snowGrains'),
			"image": "http://openweathermap.org/img/wn/13n@2x.png"
		}
	},
	"80": {
		"day": {
			"description": t('plugin.weatherPlugin.lightShowers'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightShowers'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"81": {
		"day": {
			"description": t('plugin.weatherPlugin.showers'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.showers'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"82": {
		"day": {
			"description": t('plugin.weatherPlugin.heavyShowers'),
			"image": "http://openweathermap.org/img/wn/09d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.heavyShowers'),
			"image": "http://openweathermap.org/img/wn/09n@2x.png"
		}
	},
	"85": {
		"day": {
			"description": t('plugin.weatherPlugin.lightSnowShowers'),
			"image": "http://openweathermap.org/img/wn/13d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightSnowShowers'),
			"image": "http://openweathermap.org/img/wn/13n@2x.png"
		}
	},
	"86": {
		"day": {
			"description": t('plugin.weatherPlugin.snowShowers'),
			"image": "http://openweathermap.org/img/wn/13d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.snowShowers'),
			"image": "http://openweathermap.org/img/wn/13n@2x.png"
		}
	},
	"95": {
		"day": {
			"description": t('plugin.weatherPlugin.thunderstorms'),
			"image": "http://openweathermap.org/img/wn/11d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.thunderstorms'),
			"image": "http://openweathermap.org/img/wn/11n@2x.png"
		}
	},
	"96": {
		"day": {
			"description": t('plugin.weatherPlugin.lightThunderstormsWithHail'),
			"image": "http://openweathermap.org/img/wn/11d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.lightThunderstormsWithHail'),
			"image": "http://openweathermap.org/img/wn/11n@2x.png"
		}
	},
	"99": {
		"day": {
			"description":t('plugin.weatherPlugin.thunderstormsWithHail'),
			"image": "http://openweathermap.org/img/wn/11d@2x.png"
		},
		"night": {
			"description": t('plugin.weatherPlugin.thunderstormsWithHail'),
			"image": "http://openweathermap.org/img/wn/11n@2x.png"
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
            <img id="weatherImage" src="" alt="${t('plugin.weatherPlugin.weatherImage')}" width="48px" height="48px">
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
    function getImageUrl(weatherCode) {
        // Convert isDay to a number for comparison
        const isDayNumeric = parseInt(data.current.is_day); 
    
        if (weatherCode in weatherData) {
            const timeOfDay = isDayNumeric === 1 ? 'day' : 'night'; // Determine the time of day
            if (timeOfDay in weatherData[weatherCode]) {
                return weatherData[weatherCode][timeOfDay].image;
            }
        }
    }
    

    // Get the image URL
    const imageUrl = getImageUrl(data.current.weather_code);

    // Set the image source
    $('#weatherImage').attr('src', imageUrl);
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

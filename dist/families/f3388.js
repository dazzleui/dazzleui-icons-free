import {createElement} from "react";
import {LinearWeatherCloudRainAlt1} from "../icons/LinearWeatherCloudRainAlt1.js";
const styles={linear:LinearWeatherCloudRainAlt1};
function CloudRainAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudRainAlt1};

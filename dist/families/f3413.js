import {createElement} from "react";
import {LinearWeatherMoonStars} from "../icons/LinearWeatherMoonStars.js";
const styles={linear:LinearWeatherMoonStars};
function MoonStars({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoonStars};

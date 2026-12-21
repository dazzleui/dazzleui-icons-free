import {createElement} from "react";
import {LinearWeatherSnowAlt1} from "../icons/LinearWeatherSnowAlt1.js";
const styles={linear:LinearWeatherSnowAlt1};
function SnowAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SnowAlt1};

import {createElement} from "react";
import {LinearWeatherHurricaneAlt1} from "../icons/LinearWeatherHurricaneAlt1.js";
const styles={linear:LinearWeatherHurricaneAlt1};
function HurricaneAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HurricaneAlt1};

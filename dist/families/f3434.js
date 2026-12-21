import {createElement} from "react";
import {LinearWeatherUmbrella} from "../icons/LinearWeatherUmbrella.js";
const styles={linear:LinearWeatherUmbrella};
function Umbrella({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Umbrella};

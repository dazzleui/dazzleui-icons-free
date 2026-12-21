import {createElement} from "react";
import {LinearWeatherRainbow} from "../icons/LinearWeatherRainbow.js";
const styles={linear:LinearWeatherRainbow};
function Rainbow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Rainbow};

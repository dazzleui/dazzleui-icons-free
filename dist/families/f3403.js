import {createElement} from "react";
import {LinearWeatherDropletSlash} from "../icons/LinearWeatherDropletSlash.js";
const styles={linear:LinearWeatherDropletSlash};
function DropletSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DropletSlash};

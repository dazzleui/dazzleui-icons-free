import {createElement} from "react";
import {LinearEnergySun} from "../icons/LinearEnergySun.js";
const styles={linear:LinearEnergySun};
function Sun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sun};

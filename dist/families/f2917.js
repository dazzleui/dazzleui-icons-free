import {createElement} from "react";
import {LinearMapsLocationMinus} from "../icons/LinearMapsLocationMinus.js";
const styles={linear:LinearMapsLocationMinus};
function LocationMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationMinus};

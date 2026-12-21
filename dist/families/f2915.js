import {createElement} from "react";
import {LinearMapsLocationCrosshairs} from "../icons/LinearMapsLocationCrosshairs.js";
const styles={linear:LinearMapsLocationCrosshairs};
function LocationCrosshairs({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationCrosshairs};

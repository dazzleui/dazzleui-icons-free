import {createElement} from "react";
import {LinearMapsMapLocationPin} from "../icons/LinearMapsMapLocationPin.js";
const styles={linear:LinearMapsMapLocationPin};
function MapLocationPin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MapLocationPin};
